import { LitElement, html, svg, css, PropertyValues, TemplateResult, SVGTemplateResult, nothing } from "lit";
import { customElement, property, state, query } from "lit/decorators.js";
import {
  HomeAssistant,
  HassEntity,
  VacuumCardConfig,
  VacuumBrand,
  DreameRoom,
  RoomGeometry,
  RoomGeometryRoom,
  RoomPolygon,
  RoomPreset,
  TapoMapGeometry,
} from "./types";
import {
  cacheBustedPicture,
  detectVacuumBrand,
  discoverDreameRooms,
  discoverEntities,
  getDeviceEntityIds,
  DiscoveredEntities,
} from "./utils/hass-entities";
import { currentMapKey, displayToNatural, resolveRoomAtPoint, resolveRoomGeometry, scopedRoomPolygons } from "./utils/geometry";
import { furnitureGlyph, getFurniturePalette } from "./utils/furniture";
import { renderSelectField } from "./utils/ha-form";
import {
  CARD_VERSION,
  CLEANING_STATES,
  DEFAULT_MAP_ROTATION,
  TRACE_MAX_POINTS,
  VACUUM_FEATURE_CLEAN_SPOT,
  VACUUM_FEATURE_PAUSE,
  VACUUM_FEATURE_RETURN_HOME,
  VACUUM_FEATURE_STOP,
} from "./const";

import "./vacuum-card-adv-editor";

// eslint-disable-next-line no-console
console.info(
  `%c VACUUM-CARD-ADV %c v${CARD_VERSION} `,
  "color: #0b0f14; background: #34e0d6; font-weight: 700;",
  "color: #34e0d6; background: #0b0f14; font-weight: 700;"
);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "vacuum-card-adv",
  name: "TapoVac ADV Vacuum Card",
  description: "A card for the TapoVac-ADV integration (Tapo RV30/RV50 series).",
  preview: true,
});

interface RowOptions {
  icon: string;
  title: string;
  value: string;
  percent?: number;
  gaugeColor?: string;
  overdue?: boolean;
  entityId?: string;
}

@customElement("vacuum-card-adv")
export class VacuumCardAdv extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: VacuumCardConfig;
  @state() private _discovered: DiscoveredEntities = { dockActions: [], sensors: [], maintenanceSensors: [] };
  @state() private _selectedRoomIds: Set<number> = new Set();
  // Selected rooms for the Dreame chip-list selector (see
  // _renderDreameRooms()) — kept separate from _selectedRoomIds above
  // since the two brands identify rooms differently (TapoVac-ADV room ids
  // come from room_geometry; Dreame segment ids come from the vacuum
  // entity's own "rooms" attribute) and are never both in play at once.
  @state() private _selectedDreameSegmentIds: Set<number> = new Set();
  @state() private _maintenanceOpen = false;
  @state() private _schedulesOpen = false;
  @state() private _busy = false;
  // Experimental trace trail (see VacuumCardConfig.show_trace) — kept as
  // in-memory-only render state, never persisted into config: it's a live
  // view of the current/last cleaning run, not something to save/restore.
  @state() private _trace: [number, number][] = [];
  @state() private _remoteDriving = false;
  @state() private _showLastCleanMap = false;
  @state() private _mapMode: "rooms" | "goto" = "rooms";
  @state() private _newScheduleTime = "08:00";
  @state() private _newScheduleDays = new Set(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
  @state() private _editingScheduleId?: string | number;

  @query("img.map-image") private _mapImg?: HTMLImageElement;

  private _lastDiscoveredFor?: string;
  private _freshnessTimer?: ReturnType<typeof setInterval>;
  private _lastDiscoveredEntityIds?: string;
  private _lastVacuumStateForTrace?: string;
  // Tracks which Dreame map _selectedDreameSegmentIds was picked on (see
  // willUpdate()) — a plain string, not a boolean, so the very first
  // update (no prior map to compare against) never wrongly clears a
  // selection that was just set.
  private _lastDreameSelectedMapFor?: string;
  // Same idea for _selectedRoomIds (the room_geometry-based selector used
  // by TapoVac-ADV-style integrations): tracks which floor/map (see
  // currentMapKey() in geometry.ts) the selection was made on, undefined
  // until room_geometry is first seen so the initial update never clears a
  // selection that was just set.
  private _lastRoomMapKeyFor?: string;

  connectedCallback(): void {
    super.connectedCallback();
    this._freshnessTimer = setInterval(() => this.requestUpdate(), 30_000);
  }

  disconnectedCallback(): void {
    if (this._freshnessTimer !== undefined) clearInterval(this._freshnessTimer);
    this._freshnessTimer = undefined;
    // Best effort: if the card is navigated away from or the dashboard
    // closed mid-drive, tell the robot to leave remote-drive mode rather
    // than leaving it stuck there with nothing left to send `exit`. Fire
    // and forget — there's no UI left by the time this could resolve or
    // fail, and the card itself is about to be torn down either way.
    if (this._remoteDriving && this.hass && this._config?.vacuum) {
      this.hass
        .callService("tapo_rv30", "remote_drive", { entity_id: this._config.vacuum, command: "exit" })
        .catch(() => undefined);
    }
    super.disconnectedCallback();
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement("vacuum-card-adv-editor");
  }

  public static getStubConfig(hass: HomeAssistant): Partial<VacuumCardConfig> {
    const firstVacuum = Object.keys(hass.states).find((id) => id.startsWith("vacuum."));
    return {
      type: "custom:vacuum-card-adv",
      vacuum: firstVacuum ?? "",
      show_map: true,
      show_remote_drive: true,
      show_last_clean_map: true,
      show_schedules: true,
      show_controls: true,
      show_dock_actions: true,
      show_fan_speed: true,
      show_water_level: true,
      show_battery: true,
      show_sensors: true,
      show_mop_status: true,
      show_room_names: true,
      show_last_updated: true,
      show_furniture: true,
      furniture_opacity: 100,
      furniture_color: "brown",
    };
  }

  public setConfig(config: VacuumCardConfig): void {
    if (!config.vacuum) {
      throw new Error("vacuum entity is required");
    }
    this._config = {
      show_map: true,
      show_remote_drive: true,
      show_last_clean_map: true,
      show_schedules: true,
      show_controls: true,
      show_dock_actions: true,
      show_fan_speed: true,
      show_water_level: true,
      show_battery: true,
      show_sensors: true,
      show_mop_status: true,
      show_room_names: true,
      show_last_updated: true,
      show_furniture: true,
      furniture_opacity: 100,
      furniture_color: "brown",
      map_rotation: DEFAULT_MAP_ROTATION,
      ...config,
    };
    // Collapsed unless the user explicitly opted out — this was inverted
    // before (open by default for everyone, contributing to a card that
    // needed scrolling to see everything on it).
    this._maintenanceOpen = config.maintenance_collapsed_default === false;
  }

  public getCardSize(): number {
    let size = 2;
    if (this._config?.show_map ?? true) size += 6;
    if (this._config?.show_sensors ?? true) size += 2;
    return size;
  }

  protected willUpdate(changed: PropertyValues): void {
    // Only re-run entity discovery when the configured vacuum actually
    // changes — hass updates on *any* state change system-wide, often
    // several times a second, and recomputing (and reassigning a brand
    // new _discovered object reference, forcing an extra render) on every
    // single one of those was pure waste.
    if (changed.has("hass") && this.hass && this._config?.vacuum) {
      // Keyed by vacuum *and* brand (not just vacuum) — switching
      // vacuum_brand in the editor without changing the vacuum entity
      // must still re-run discovery, or dock actions/water-level naming
      // from the previous brand would linger in _discovered.
      const brand = this._brand;
      const discoveryKey = `${this._config.vacuum}|${brand}`;
      // The entity registry may be populated after the card's first hass
      // update, or change after an integration reload or entity rename. Track
      // this vacuum's actual registry IDs so same-size replacements are seen.
      const discoveryEntityIds = getDeviceEntityIds(this.hass, this._config.vacuum).sort().join("|");
      if (
        this._lastDiscoveredFor !== discoveryKey ||
        this._lastDiscoveredEntityIds !== discoveryEntityIds
      ) {
        this._discovered = discoverEntities(this.hass, this._config.vacuum, brand);
        this._lastDiscoveredFor = discoveryKey;
        this._lastDiscoveredEntityIds = discoveryEntityIds;
        // A stale "driving" flag from a previous vacuum/brand would
        // otherwise linger onto this one, which never asked to enter
        // remote-drive mode.
        this._remoteDriving = false;
      }

      // _remoteDriving is local UI state (set on a successful enter/exit
      // call) with nothing else to reconcile it against the entity: a page
      // reload, a second dashboard tab, or the robot leaving remote mode on
      // its own (timeout, docked, error) never update it. The one signal we
      // do get for free is the gate this section already renders behind —
      // once the entity stops reporting remote_control support, drop the
      // flag too, so the drive pad doesn't come back stale if support
      // returns later, and so disconnectedCallback below doesn't send a
      // pointless `exit` for a robot that already left the mode on its own.
      if (this._remoteDriving && this.hass.states[this._config.vacuum]?.attributes["remote_control"] !== true) {
        this._remoteDriving = false;
      }

      // Same idea for Dreame's room-chip selection: a stale segment id
      // from a map the vacuum has since switched away from (or a
      // different vacuum entity picked in the editor) would otherwise
      // still be sent to dreame_vacuum.vacuum_clean_segment, which can
      // fail instead of cleaning the rooms actually shown as selected.
      const selectedMap = this.hass.states[this._config.vacuum]?.attributes?.map_id ?? null;
      const mapKey = selectedMap !== null ? String(selectedMap) : null;
      if (mapKey !== null && this._lastDreameSelectedMapFor !== undefined && this._lastDreameSelectedMapFor !== mapKey) {
        this._selectedDreameSegmentIds.clear();
      }
      this._lastDreameSelectedMapFor = mapKey ?? undefined;

      // Same for Tapo-style room_geometry selections: if the floor/map
      // changes, clear selected room IDs so we don't send room IDs from floor
      // A onto floor B.
      const roomGeo = resolveRoomGeometry(this.hass, this._config.vacuum);
      const currentRoomMap = roomGeo ? currentMapKey(roomGeo) : undefined;
      if (currentRoomMap !== undefined && this._lastRoomMapKeyFor !== undefined && this._lastRoomMapKeyFor !== currentRoomMap) {
        this._selectedRoomIds.clear();
      }
      if (currentRoomMap !== undefined) {
        this._lastRoomMapKeyFor = currentRoomMap;
      }

      // If last clean map view is active, or go-to capabilities/geometry are no longer present,
      // ensure _mapMode is reset to "rooms" so go-to mode doesn't stay armed silently.
      if (this._showLastCleanMap || !this._supportsGoto || !roomGeo) {
        if (this._mapMode !== "rooms") {
          this._mapMode = "rooms";
        }
      }
    }

    // Trace trail management (only when show_trace is enabled): record
    // vacuum (x, y) coordinates whenever the robot is actively cleaning and
    // its position updates. Kept bounded to TRACE_MAX_POINTS so long jobs
    // don't bloat memory.
    if (this._config?.show_trace) {
      const vacState = this.hass?.states[this._config?.vacuum];
      const stateStr = vacState?.state;
      const isCleaning = stateStr && CLEANING_STATES.has(stateStr);
      // Reset trace when a new cleaning run starts (transition from
      // docked/idle/paused to cleaning).
      if (isCleaning && this._lastVacuumStateForTrace && !CLEANING_STATES.has(this._lastVacuumStateForTrace)) {
        this._trace = [];
      }
      this._lastVacuumStateForTrace = stateStr;

      if (isCleaning && vacState) {
        const attrs = vacState.attributes;
        const x = attrs["x"] ?? attrs["room_x"] ?? attrs["vacuum_x"];
        const y = attrs["y"] ?? attrs["room_y"] ?? attrs["vacuum_y"];
        if (typeof x === "number" && typeof y === "number") {
          const last = this._trace[this._trace.length - 1];
          // Only append if the position actually changed, avoiding
          // duplicate points when stationary.
          if (!last || last[0] !== x || last[1] !== y) {
            const nextTrace = [...this._trace, [x, y] as [number, number]];
            if (nextTrace.length > TRACE_MAX_POINTS) {
              nextTrace.shift();
            }
            this._trace = nextTrace;
          }
        }
      }
    }
  }

  private get _brand(): VacuumBrand {
    return detectVacuumBrand(this.hass, this._config?.vacuum, this._config?.vacuum_brand);
  }

  private get _supportsGoto(): boolean {
    const vac = this.hass?.states[this._config?.vacuum];
    if (!vac) return false;
    // Explicit entity feature flag or integration attribute
    if (vac.attributes["goto_point"] === true || vac.attributes["supported_features"] & 4) {
      return true;
    }
    // Also check discovered dock actions / services if relevant
    return false;
  }

  private _handleLastCleanToggle(): void {
    this._showLastCleanMap = !this._showLastCleanMap;
    if (this._showLastCleanMap) {
      this._mapMode = "rooms";
    }
  }

  private _onMapClick(e: MouseEvent): void {
    if (this._showLastCleanMap) {
      return;
    }
    if (this._mapMode === "goto") {
      if (!this._supportsGoto) {
        this._mapMode = "rooms";
        return;
      }
      const roomGeo = resolveRoomGeometry(this.hass, this._config?.vacuum);
      if (!roomGeo) {
        this._mapMode = "rooms";
        return;
      }
      const img = this._mapImg;
      if (!img) return;
      const rect = img.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      const [natX, natY] = displayToNatural(clickX, clickY, img);
      
      const naturalWidth = img.naturalWidth || roomGeo.width || 1000;
      const naturalHeight = img.naturalHeight || roomGeo.height || 1000;

      // Convert to map coordinates and call go_to service
      const scaleX = (roomGeo.width || naturalWidth) / naturalWidth;
      const scaleY = (roomGeo.height || naturalHeight) / naturalHeight;
      const mapX = Math.round(natX * scaleX);
      const mapY = Math.round(natY * scaleY);

      this.hass.callService("tapo_rv30", "go_to", {
        entity_id: this._config.vacuum,
        x: mapX,
        y: mapY,
      });
      this._mapMode = "rooms";
      return;
    }
  }

  // ... rest of the file ...
