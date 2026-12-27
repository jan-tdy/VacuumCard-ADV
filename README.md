# VacuumCard-ADV

**If you found this useful, please give this repo a star! Also check out my other repos!**

You can take a look at my issue and pr queue if you are wondering why is something stale for days [here](https://github.com/issues/assigned?q=is%3Aissue+or+is%3Apr+state%3Aopen+archived%3Afalse+user%3Ajan-tdy+sort%3Acreated-asc)

A Home Assistant Lovelace card built for the
[TapoVac-ADV](https://github.com/jan-tdy/TapoVac-ADV) integration (Tapo
RV30 / RV50 series), with additional support for the
[Dreame Vacuum](https://github.com/Tasshack/dreame-vacuum) integration —
see [Dreame Vacuum support](#dreame-vacuum-support) below for what that
covers. UI-editable through Home Assistant's own card editor — not
YAML-only, though YAML is always available too via the editor's own "Show
code editor" toggle.

## Screenshot

<img width="375" height="803" alt="image" src="https://github.com/user-attachments/assets/44029738-e177-4345-814c-694a8aa0d3fd" />


## Features

- Header with name and status
- Live map (from the integration's map camera entity) with **configurable
  rotation** — no card-mod needed. Refreshes on its own as the integration
  re-renders it, no dashboard reload required
- **Click rooms directly on the map** to select them, then clean just
  those rooms — selected rooms are clearly highlighted against unselected
  ones, each with a numbered badge showing the order they were picked in
- **Furniture on the map** — place beds, sofas, tables, chairs, desks,
  toilets, and more directly on the map from the card's own editor: drag
  to move, a top handle to rotate, a corner handle to resize (see
  [Furniture placement](#furniture-placement) below); robot-reported
  furniture is drawn directly into the TapoVac-ADV map image
- A **room calibration tool** in the visual editor: click points on the
  map to trace a room's actual outline when the automatic rectangle
  doesn't fit an irregular/L-shaped room
- **Multi-map/multi-floor aware** — furniture and calibrated room outlines
  are scoped to the floor they were placed/traced on, so a two-floor house
  doesn't mix a room's calibration or a piece of furniture onto the wrong
  floor's map
- **Experimental: a live trace** of the vacuum's path while it's cleaning
  (`show_trace`, off by default — see [Configuration](#configuration))
- TapoVac-ADV v2.6 map controls: tap **Go to point**, then tap a map location
  to send the robot there; the card converts the image position into the
  millimetre coordinate frame expected by tapo_rv30.go_to
- **Remote drive** controls for robots that report remote-control support:
  enter control mode, send directional steps, stop, and release control
- Robot schedule controls: view schedules, add one, change its time/repeat
  days, enable/disable it, run it now, or remove it; the integration warns
  when a schedule falls inside the robot's Do Not Disturb window
- Switch between the live map and the image entity for the **most recent
  completed clean**; per-room map overlays expose last-clean time and
  coverage in their hover tooltips
- Start / pause / stop / return-to-dock controls
- Dock action buttons (Empty Dust Bin / Wash Mop / Dry Mop / Remove
  Hair) — shown only for the actions your specific dock actually has
- Fan speed and water level selectors
- Battery
- Maintenance section (v3.2) in the style of the Tapo app: consumables
  (brushes, filter, mop pad) as colour-coded ring tiles, device settings
  (Volume, Child Lock, Area Unit, …) with inline switches / sliders /
  dropdowns, and the lifetime stats as a plain list
- Sensors, with a collapsible maintenance section — since v3.0.2 it also
  holds the lifetime stats (Total Cleans, Total Cleaning Time, Total Area
  Cleaned, Clean Time Remaining, …), which no longer duplicate the main
  sensor list
- "Last updated" time in the header — the freshest of the battery,
  mop-status and sensor entities' own update times, so you can spot a
  vacuum whose data has gone stale (e.g. Wi-Fi dropped)
- Auto-detects every entity above from just the vacuum entity you pick —
  works right away, every section can still be toggled off, and key
  entities can be overridden individually

Planned for a future version: a custom vacuum icon/picture. See
[TapoVac-ADV's README](https://github.com/jan-tdy/TapoVac-ADV#-map-limitations--tips)
for why furniture placed in the Tapo app itself can't be read into Home
Assistant — this card's own furniture placement (below) is what picks that
up.

## Requirements

- One of:
  - The [TapoVac-ADV](https://github.com/jan-tdy/TapoVac-ADV) integration
    (Tapo RV30/RV50) — the full feature set: map click-to-select rooms
    (its map camera's `room_geometry` attribute), room calibration,
    furniture placement, the live trace, and its own dock action buttons.
  - The [Dreame Vacuum](https://github.com/Tasshack/dreame-vacuum)
    integration — core controls, fan speed/water level, battery, sensors,
    dock actions, and room selection from a list (see
    [Dreame Vacuum support](#dreame-vacuum-support) for what's different).
  - Any other vacuum entity works for the generic parts (start/pause/stop/
    dock — gated on what the entity actually supports, fan speed, battery,
    sensors), just without room selection or a map.
- [HACS](https://hacs.xyz) installed

## Installation via HACS

1. In HACS → **Frontend** → ⋮ menu → **Custom repositories**
2. Add `https://github.com/jan-tdy/VacuumCard-ADV` as category **Dashboard**
3. Install **VacuumCard ADV**
4. Add the card to a dashboard: **Edit Dashboard → Add Card → search
   "TapoVac ADV Vacuum Card"**

## Configuration

Most settings are editable through the card's own UI editor (entity picker,
toggles, rotation field, calibration tool). Room presets are configured in YAML
with the current map key, as shown here:

```yaml
type: custom:vacuum-card-adv
vacuum: vacuum.jedalen_rv30_max
# Everything else is optional — auto-detected from the vacuum entity's
# device when omitted.
vacuum_brand: tapo       # "tapo" or "dreame" — auto-detected when omitted
camera: camera.jedalen_rv30_max_map
water_level_entity: select.jedalen_rv30_max_water_level
clean_passes_entity: select.jedalen_rv30_max_clean_passes
battery_entity: sensor.jedalen_rv30_max_battery
mop_attached_entity: binary_sensor.jedalen_rv30_max_mop_attached
map_rotation: 180
map_position: top        # "top" (default) or "bottom"
show_map: true
show_remote_drive: true
show_last_clean_map: true
show_schedules: true
show_room_names: true
show_controls: true
show_dock_actions: true
show_fan_speed: true
show_water_level: true
show_clean_passes: true
show_battery: true
show_mop_status: true
show_sensors: true
show_last_updated: true
show_furniture: true
furniture_opacity: 100   # 0-100, how solid furniture looks on the live card's map
furniture_color: brown   # "brown" (default) or "white"
show_trace: false        # experimental: live trail behind the vacuum while cleaning
sensors: []              # override the auto-detected sensor list
maintenance_sensors: []  # override which sensors show under "Maintenance"
room_polygons: {}        # written by the editor's calibration tool
room_presets:
  - name: Kitchen + Hall
    map: "map:123"        # currentMapKey(room_geometry); use your map's map_id
    rooms: [1, 3]          # order becomes the numbered clean order
furniture: []            # written by the editor's furniture placement tool
```

## Furniture placement

Furniture placed in the official Tapo app is stored in TP-Link's cloud and
isn't readable from Home Assistant (see
[TapoVac-ADV's README](https://github.com/jan-tdy/TapoVac-ADV#-map-limitations--tips)
for why) — so this card places it independently, on top of the same map.

Open the card's editor and use **Furniture**: pick a type (bed, sofa,
table, desk, chair, wardrobe, toilet, sink, bathtub, fridge, washing
machine, TV, stairs, plant, or a generic custom shape) and click **Add** to
drop it in the middle of the map, then:

- **Drag the shape itself** to move it
- **Drag the top handle** to rotate it
- **Drag the corner handle** to resize it
- Use the rotate-left/rotate-right buttons under the map for precise
  15°-step rotation, or the list below it to reselect or delete a piece

Furniture is stored in the same pixel space as calibrated room polygons, so
it holds its position and size across map refreshes. Toggle `show_furniture`
off to hide card-placed pieces without deleting them, or use the **Furniture
opacity** slider in the editor (`furniture_opacity`, 0-100) to make it more
or less prominent against the map instead of hiding it outright. **Furniture
color** (`furniture_color`) picks between a brown/wood-toned palette
(default) and a white/light-gray one.

On a multi-map/multi-floor vacuum, each piece of furniture is tied to the
floor it was placed on and only shows up there — placing furniture while
viewing floor 1's map won't show it on floor 2. Furniture placed before this
was added keeps showing on every floor until you delete and re-place it.

## Room calibration

Rooms work immediately using an automatically-computed rectangle (from
the integration's `room_geometry` camera attribute) — no setup needed.
If a room is L-shaped or otherwise irregular and the rectangle catches
clicks meant for a different room, open the card's editor and use **Room
calibration**: pick the room, click points on the map to trace its real
outline (each click adds a point, points connect with a line as you go),
then **Finish polygon**. That room's clicks now use your traced outline
instead of the rectangle. **Delete saved calibration** reverts to the
automatic rectangle.

**Snap corners to 90°** (on by default) constrains each new point to a
straight horizontal or vertical line from the last one, so the traced
outline comes out as clean right-angle walls instead of a rough hand-drawn
shape — matching how most rooms are actually built. Turn it off for a
genuinely angled/non-rectilinear room.

On a multi-map/multi-floor vacuum, a saved calibration is tied to the floor
it was traced on: calibrating "Bedroom" on floor 1 doesn't affect whatever
room has the same id on floor 2. Calibration saved before this was added
keeps applying on whichever floor currently has that room id until you
recalibrate (or delete it) on each floor.

## Cleaning trace (experimental)

Turn on `show_trace` (in the editor: **Map rotation** section → "Show
cleaning trace") to draw a trail behind the vacuum while it's actively
cleaning, using the map camera's `vacuum_point`. It resets at the start of
each new cleaning run.

This is intentionally simple, not a precise path: it only samples as often
as the integration re-renders the map (currently every 60s while cleaning),
so straight lines between samples can cut corners a real path wouldn't.
Off by default.

## TapoVac-ADV v2.6 map controls

When the selected robot exposes goto_point and a map camera exposes
map_geometry, toggle **Go to point** and tap the desired position on the
live map. The card converts the displayed map pixel back to the vacuum's
millimetre coordinate frame and calls tapo_rv30.go_to. Remote drive appears
only when the robot reports remote_control; **Take control** enters the
robot's drive mode, directional buttons send one-step commands, **Stop**
halts movement, and **Release control** exits the mode. A "Driving" badge
appears next to the section title while drive mode is active, and leaving
the card (navigating away, closing the dashboard) sends a best-effort exit
so the robot isn't left stuck in remote-control mode.

If the integration exposes its **Last Clean Map** image entity, **Last clean**
switches from the live camera image to the most recent completed run. Hover a
room shape to see when it was last cleaned and the reported coverage. The
live map image already includes the robot-reported cleaning path; the card's
optional show_trace remains a separate, coarse trail sampled from position
updates.

The collapsed **Schedules** control uses the integration's schedules sensor
and schedule services. Expand it to add and edit the time and repeat days,
enabling or disabling schedules, running a schedule immediately, and
removing it. The integration enforces the robot's Do Not Disturb window and
returns an error if an enabled schedule would be ignored by the robot.

## Dreame Vacuum support

This card also works with the
[Dreame Vacuum](https://github.com/Tasshack/dreame-vacuum) integration.
`vacuum_brand` is auto-detected from the vacuum entity's own integration
(the entity registry's platform) — you only need to set it explicitly if
that detection is unavailable or wrong, e.g.:

```yaml
type: custom:vacuum-card-adv
vacuum: vacuum.living_room_l10s_ultra
vacuum_brand: dreame
```

What works the same as TapoVac-ADV: start/pause/stop/dock controls (each
button only shown if the entity actually supports it — Dreame's `vacuum`
entity has no spot-clean support, for example, so that button doesn't show
up), fan speed, water level, battery, sensors (including maintenance
items), and dock action buttons (auto-empty, self-clean, drying — whichever
your dock actually has).

What's different, because the Dreame Vacuum integration doesn't expose the
same map data as TapoVac-ADV:

- **No click-to-select rooms on the map.** TapoVac-ADV's map camera exposes
  a `room_geometry` attribute with each room's pixel outline; Dreame's
  integration only exposes a flat room list (name + id) on the vacuum
  entity itself, with no coordinates. Rooms are instead picked from a chip
  list shown under the map (or on its own, if there's no map camera
  available) and cleaned via `dreame_vacuum.vacuum_clean_segment`.
- **No room calibration or furniture placement tool**, and no cleaning
  trace — all three are built on `room_geometry`, so they only apply to
  TapoVac-ADV.

The map image itself (if Dreame's cloud-connected camera entity is
available) still displays and rotates the same way as for TapoVac-ADV.

## Development

```bash
npm install
npm run build      # → vacuum-card-adv.js (bundled, minified)
npm run watch       # rebuild on change
npm run typecheck
```

Built with [Lit](https://lit.dev) + [Rollup](https://rollupjs.org),
TypeScript throughout.

## Credits

Companion card for
[jan-tdy/TapoVac-ADV](https://github.com/jan-tdy/TapoVac-ADV), which
implements the local TPAP protocol client and exposes the entities and
services (`room_geometry`, `tapo_rv30.clean_rooms`, dock action buttons)
this card is built against.
