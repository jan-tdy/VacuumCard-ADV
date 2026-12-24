function e(e,t,i,s){var o,r=arguments.length,n=r<3?t:null===s?s=Object.getOwnPropertyDescriptor(t,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,i,s);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(n=(r<3?o(n):r>3?o(t,i,n):o(t,i))||n);return r>3&&n&&Object.defineProperty(t,i,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;let r=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=o.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(t,e))}return e}toString(){return this.cssText}};const n=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new r(i,e,s)},a=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new r("string"==typeof e?e:e+"",void 0,s))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:h,getOwnPropertyNames:d,getOwnPropertySymbols:u,getPrototypeOf:p}=Object,m=globalThis,_=m.trustedTypes,f=_?_.emptyScript:"",g=m.reactiveElementPolyfillSupport,v=(e,t)=>e,$={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},y=(e,t)=>!c(e,t),b={attribute:!0,type:String,converter:$,reflect:!1,useDefault:!1,hasChanged:y};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=b){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&l(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:o}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const r=s?.call(this);o?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??b}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...d(e),...u(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(a(e))}else void 0!==e&&t.push(a(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,s)=>{if(i)e.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=i.cssText,e.appendChild(s)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:$).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:$;this._$Em=s;const r=o.fromAttribute(t,e.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(e,t,i,s=!1,o){if(void 0!==e){const r=this.constructor;if(!1===s&&(o=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??y)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:o},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==o||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[v("elementProperties")]=new Map,w[v("finalized")]=new Map,g?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x=globalThis,S=e=>e,k=x.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+M,R=`<${E}>`,D=document,P=()=>D.createComment(""),I=e=>null===e||"object"!=typeof e&&"function"!=typeof e,F=Array.isArray,T="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,L=/>/g,U=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),z=/'/g,j=/"/g,H=/^(?:script|style|textarea|title)$/i,V=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),B=V(1),W=V(2),q=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),Y=new WeakMap,X=D.createTreeWalker(D,129);function K(e,t){if(!F(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,s=[];let o,r=2===t?"<svg>":3===t?"<math>":"",n=O;for(let t=0;t<i;t++){const i=e[t];let a,c,l=-1,h=0;for(;h<i.length&&(n.lastIndex=h,c=n.exec(i),null!==c);)h=n.lastIndex,n===O?"!--"===c[1]?n=N:void 0!==c[1]?n=L:void 0!==c[2]?(H.test(c[2])&&(o=RegExp("</"+c[2],"g")),n=U):void 0!==c[3]&&(n=U):n===U?">"===c[0]?(n=o??O,l=-1):void 0===c[1]?l=-2:(l=n.lastIndex-c[2].length,a=c[1],n=void 0===c[3]?U:'"'===c[3]?j:z):n===j||n===z?n=U:n===N||n===L?n=O:(n=U,o=void 0);const d=n===U&&e[t+1].startsWith("/>")?" ":"";r+=n===O?i+R:l>=0?(s.push(a),i.slice(0,l)+C+i.slice(l)+M+d):i+M+(-2===l?t:d)}return[K(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class Z{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let o=0,r=0;const n=e.length-1,a=this.parts,[c,l]=J(e,t);if(this.el=Z.createElement(c,i),X.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=X.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(C)){const t=l[r++],i=s.getAttribute(e).split(M),n=/([.?@])?(.*)/.exec(t);a.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?se:"?"===n[1]?oe:"@"===n[1]?re:ie}),s.removeAttribute(e)}else e.startsWith(M)&&(a.push({type:6,index:o}),s.removeAttribute(e));if(H.test(s.tagName)){const e=s.textContent.split(M),t=e.length-1;if(t>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],P()),X.nextNode(),a.push({type:2,index:++o});s.append(e[t],P())}}}else if(8===s.nodeType)if(s.data===E)a.push({type:2,index:o});else{let e=-1;for(;-1!==(e=s.data.indexOf(M,e+1));)a.push({type:7,index:o}),e+=M.length-1}o++}}static createElement(e,t){const i=D.createElement("template");return i.innerHTML=e,i}}function Q(e,t,i=e,s){if(t===q)return t;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const r=I(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(e),o._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(t=Q(e,o._$AS(e,t.values),o,s)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??D).importNode(t,!0);X.currentNode=s;let o=X.nextNode(),r=0,n=0,a=i[0];for(;void 0!==a;){if(r===a.index){let t;2===a.type?t=new te(o,o.nextSibling,this,e):1===a.type?t=new a.ctor(o,a.name,a.strings,this,e):6===a.type&&(t=new ne(o,this,e)),this._$AV.push(t),a=i[++n]}r!==a?.index&&(o=X.nextNode(),r++)}return X.currentNode=D,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),I(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>F(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&I(this._$AH)?this._$AA.nextSibling.data=e:this.T(D.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new ee(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=Y.get(e.strings);return void 0===t&&Y.set(e.strings,t=new Z(e)),t}k(e){F(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const o of e)s===t.length?t.push(i=new te(this.O(P()),this.O(P()),this,this.options)):i=t[s],i._$AI(o),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=S(e).nextSibling;S(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,o){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(e,t=this,i,s){const o=this.strings;let r=!1;if(void 0===o)e=Q(this,e,t,0),r=!I(e)||e!==this._$AH&&e!==q,r&&(this._$AH=e);else{const s=e;let n,a;for(e=o[0],n=0;n<o.length-1;n++)a=Q(this,s[i+n],t,n),a===q&&(a=this._$AH[n]),r||=!I(a)||a!==this._$AH[n],a===G?e=G:e!==G&&(e+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!s&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class se extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class oe extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class re extends ie{constructor(e,t,i,s,o){super(e,t,i,s,o),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??G)===q)return;const i=this._$AH,s=e===G&&i!==G||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==G&&(i===G||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const ae=x.litHtmlPolyfillSupport;ae?.(Z,te),(x.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class le extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const s=i?.renderBefore??t;let o=s._$litPart$;if(void 0===o){const e=i?.renderBefore??null;s._$litPart$=o=new te(t.insertBefore(P(),e),e,void 0,i??{})}return o._$AI(e),o})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}le._$litElement$=!0,le.finalized=!0,ce.litElementHydrateSupport?.({LitElement:le});const he=ce.litElementPolyfillSupport;he?.({LitElement:le}),(ce.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const de=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},ue={attribute:!0,type:String,converter:$,reflect:!1,hasChanged:y},pe=(e=ue,t,i)=>{const{kind:s,metadata:o}=i;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===s&&((e=Object.create(e)).wrapped=!0),r.set(i.name,e),"accessor"===s){const{name:s}=i;return{set(i){const o=t.get.call(this);t.set.call(this,i),this.requestUpdate(s,o,e,!0,i)},init(t){return void 0!==t&&this.C(s,void 0,e,t),t}}}if("setter"===s){const{name:s}=i;return function(i){const o=this[s];t.call(this,i),this.requestUpdate(s,o,e,!0,i)}}throw Error("Unsupported decorator location: "+s)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function me(e){return(t,i)=>"object"==typeof i?pe(e,t,i):((e,t,i)=>{const s=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),s?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function _e(e){return me({...e,state:!0,attribute:!1})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function fe(e,t){return(t,i,s)=>((e,t,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,i),i))(t,i,{get(){return(t=>t.renderRoot?.querySelector(e)??null)(this)}})}const ge=[{name:"Empty Dust Bin",icon:"mdi:delete-empty"},{name:"Wash Mop",icon:"mdi:water-sync"},{name:"Dry Mop",icon:"mdi:tumble-dryer"},{name:"Remove Hair",icon:"mdi:content-cut"}],ve=[{name:"Start Auto Empty",icon:"mdi:delete-empty"},{name:"Self-Clean",icon:"mdi:water-sync"},{name:"Start Drying",icon:"mdi:tumble-dryer"}],$e=["Water Level","Water Volume"],ye=["cleaning"],be={tapo_rv30:"tapo",dreame_vacuum:"dreame"};function we(e,t){const i=Se(e)?.[t]?.platform;return i?be[i]:void 0}const xe=["schedules","status"];function Se(e){return e.entities}function ke(e,t){const i=e.states[t],s=i?.attributes?.entity_picture;if(!s)return;if(!i.last_updated)return s;const o=s.includes("?")?"&":"?";return`${s}${o}_hactl=${encodeURIComponent(i.last_updated)}`}function Ae(e,t){const i=Se(e)?.[t];if(i?.name)return i.name;if(i?.original_name)return i.original_name;const s=e.states[t],o=s?.attributes?.friendly_name;return"string"==typeof o?o:t}function Ce(e,t){const i=Se(e);if(!i)return[];const s=i[t]?.device_id;return s?Object.keys(i).filter(e=>i[e]?.device_id===s):[]}function Me(e,t){return e.filter(e=>e.startsWith(`${t}.`))}function Ee(e,t,i="tapo"){const s=Ce(e,t),o={dockActions:[],sensors:[],maintenanceSensors:[]};if(0===s.length)return o;o.camera=Me(s,"camera")[0],o.lastClean=Me(s,"image").find(t=>Ae(e,t).toLowerCase().includes("last clean")||t.toLowerCase().includes("last_clean")),o.schedules=Me(s,"sensor").find(t=>Ae(e,t).toLowerCase().includes("schedules"));for(const t of Me(s,"select")){const i=Ae(e,t);$e.some(e=>i.includes(e))?o.waterLevel=t:i.includes("Clean Passes")?o.cleanPasses=t:o.maintenanceSensors.push(t)}for(const t of Me(s,"sensor")){const i=e.states[t];if("battery"===i?.attributes?.device_class){o.battery=t;continue}const s=Ae(e,t).toLowerCase();if(s.includes("remaining")||s.includes("used")||s.includes("consumable")||s.includes("carpet")||s.includes("total")||s.includes("area cleaned")||s.includes("clean time"))o.maintenanceSensors.push(t);else{if(xe.some(e=>s.endsWith(e)))continue;o.sensors.push(t)}}for(const t of Me(s,"binary_sensor"))Ae(e,t).toLowerCase().includes("mop")?o.mopAttached=t:o.maintenanceSensors.push(t);for(const e of Me(s,"number"))o.maintenanceSensors.push(e);for(const e of Me(s,"switch"))o.maintenanceSensors.push(e);const r="dreame"===i?ve:ge;for(const t of Me(s,"button")){const i=Ae(e,t).toLowerCase(),s=r.find(e=>i.includes(e.name.toLowerCase()));s&&o.dockActions.push({entityId:t,name:s.name,icon:s.icon})}return o}function Re(e,t){if(!t)return;const i=e.states[t],s=i?.attributes?.room_geometry;if(s&&!Array.isArray(s)&&s.rooms)return s;if(!Array.isArray(s)||0===s.length)return;const o=i?.attributes?.map_geometry,[r,n]=o?.image_size??[0,0];if(!r||!n||!o)return;const a=s.map(e=>{const t=e,[i,s,o,r]=t.bbox;return{id:t.id,name:t.name,color:t.color??[74,144,226],cx:t.cx??t.centre?.[0]??(i+o)/2,cy:t.cy??t.centre?.[1]??(s+r)/2,bbox:t.bbox,last_cleaned:t.last_cleaned,coverage:t.coverage}}),c=(o.furniture??[]).map(e=>{const t=e.px.map(([e])=>e),i=e.px.map(([,e])=>e);return{id:e.id,type:e.type,angle:e.angle,points:e.px,bbox:[Math.min(...t),Math.min(...i),Math.max(...t),Math.max(...i)]}});return{image_width:r,image_height:n,rooms:a,charge_point:o.dock_px??null,vacuum_point:null,map_id:o.map_id??void 0,map_name:o.map_name,furniture:c}}function De(e,t,i,s){const o=i.getBoundingClientRect(),r=o.left+o.width/2,n=o.top+o.height/2,a=i.offsetWidth||o.width,c=i.offsetHeight||o.height;let l=e-r,h=t-n;if(s%360!=0){const e=-s*Math.PI/180,t=Math.cos(e),i=Math.sin(e),o=l*i+h*t;l=l*t-h*i,h=o}const d=h+c/2;return{x:(l+a/2)*(i.naturalWidth/a),y:d*(i.naturalHeight/c)}}function Pe(e){return void 0!==e.map_id&&null!==e.map_id?`map:${e.map_id}`:e.rooms.map(e=>`${e.id}:${e.name}`).sort().join("|")}function Ie(e,t){if(!e)return{};const i=Pe(t),s={};for(const o of t.rooms){const t=e[`${i}:${o.id}`]??e[String(o.id)];t&&(s[String(o.id)]=t)}return s}function Fe(e,t){return e.x>=t[0]&&e.x<=t[2]&&e.y>=t[1]&&e.y<=t[3]}function Te(e,t){let i=!1;for(let s=0,o=t.length-1;s<t.length;o=s++){const[r,n]=t[s],[a,c]=t[o];n>e.y!=c>e.y&&e.x<(a-r)*(e.y-n)/(c-n)+r&&(i=!i)}return i}function Oe(e,t,i){const s=e.x-t,o=e.y-i;return s*s+o*o}const Ne={brown:{fill:"#bcaaa4",stroke:"#6d4c41",detail:"#8d6e63",line:"#4e342e"},white:{fill:"#fafafa",stroke:"#9e9e9e",detail:"#e0e0e0",line:"#757575"}};function Le(e){return Ne[e??"brown"]??Ne.brown}const Ue=[{type:"bed",label:"Bed",icon:"mdi:bed",widthPct:.16,heightPct:.24},{type:"sofa",label:"Sofa",icon:"mdi:sofa",widthPct:.28,heightPct:.11},{type:"table",label:"Table",icon:"mdi:table-furniture",widthPct:.16,heightPct:.1},{type:"desk",label:"Desk",icon:"mdi:desk",widthPct:.16,heightPct:.08},{type:"chair",label:"Chair",icon:"mdi:chair-rolling",widthPct:.07,heightPct:.07},{type:"wardrobe",label:"Wardrobe",icon:"mdi:wardrobe",widthPct:.14,heightPct:.06},{type:"toilet",label:"Toilet",icon:"mdi:toilet",widthPct:.07,heightPct:.09},{type:"sink",label:"Sink",icon:"mdi:sink",widthPct:.07,heightPct:.055},{type:"bathtub",label:"Bathtub",icon:"mdi:bathtub",widthPct:.11,heightPct:.2},{type:"fridge",label:"Fridge",icon:"mdi:fridge-outline",widthPct:.065,heightPct:.065},{type:"washing_machine",label:"Washing Machine",icon:"mdi:washing-machine",widthPct:.065,heightPct:.065},{type:"tv",label:"TV",icon:"mdi:television",widthPct:.14,heightPct:.025},{type:"stairs",label:"Stairs",icon:"mdi:stairs",widthPct:.12,heightPct:.16},{type:"plant",label:"Plant",icon:"mdi:flower",widthPct:.04,heightPct:.04},{type:"custom",label:"Custom",icon:"mdi:shape-outline",widthPct:.09,heightPct:.09}];function ze(e){return Ue.find(t=>t.type===e)??Ue[Ue.length-1]}function je(e){return(e%360+360)%360}function He(e,t,i){const s=-t/2,o=-i/2,r=Math.min(t,i);switch(e){case"bed":{const e=.22*i;return W`
        <rect x=${s} y=${o} width=${t} height=${i} rx=${.08*r} class="furn-body"></rect>
        <rect x=${s+.08*t} y=${o+.06*i} width=${.84*t} height=${e} rx=${.3*e} class="furn-detail"></rect>
        <line x1=${s} y1=${o+.42*i} x2=${s+t} y2=${o+.42*i} class="furn-line"></line>
      `}case"sofa":{const e=.14*t;return W`
        <rect x=${s} y=${o} width=${t} height=${i} rx=${.25*i} class="furn-body"></rect>
        <rect x=${s} y=${o} width=${e} height=${i} rx=${.25*i} class="furn-detail"></rect>
        <rect x=${s+t-e} y=${o} width=${e} height=${i} rx=${.25*i} class="furn-detail"></rect>
        <rect x=${s+.6*e} y=${o} width=${t-1.2*e} height=${.3*i} rx=${.1*i} class="furn-detail"></rect>
      `}case"table":return W`<rect x=${s} y=${o} width=${t} height=${i} rx=${.06*r} class="furn-body"></rect>`;case"desk":return W`
        <rect x=${s} y=${o} width=${t} height=${i} rx=${.06*r} class="furn-body"></rect>
        <rect x=${s} y=${o} width=${t} height=${.22*i} class="furn-detail"></rect>
      `;case"chair":return W`
        <rect x=${s} y=${o+.18*i} width=${t} height=${.82*i} rx=${.15*t} class="furn-body"></rect>
        <rect x=${s} y=${o} width=${t} height=${.28*i} rx=${.15*t} class="furn-detail"></rect>
      `;case"wardrobe":return W`
        <rect x=${s} y=${o} width=${t} height=${i} class="furn-body"></rect>
        <line x1="0" y1=${o} x2="0" y2=${o+i} class="furn-line"></line>
      `;case"toilet":{const e=.28*i;return W`
        <rect x=${s} y=${o} width=${t} height=${e} rx=${.1*t} class="furn-detail"></rect>
        <ellipse cx="0" cy=${o+e+(i-e)/2} rx=${t/2} ry=${(i-e)/2} class="furn-body"></ellipse>
      `}case"sink":return W`
        <rect x=${s} y=${o} width=${t} height=${i} rx=${.2*r} class="furn-body"></rect>
        <ellipse cx="0" cy="0" rx=${.32*t} ry=${.32*i} class="furn-detail"></ellipse>
      `;case"bathtub":return W`
        <rect x=${s} y=${o} width=${t} height=${i} rx=${.4*r} class="furn-body"></rect>
        <rect x=${s+.12*t} y=${o+.12*i} width=${.76*t} height=${.76*i} rx=${.3*r} class="furn-detail"></rect>
      `;case"fridge":return W`
        <rect x=${s} y=${o} width=${t} height=${i} rx=${.1*r} class="furn-body"></rect>
        <line x1=${s} y1=${o+.35*i} x2=${s+t} y2=${o+.35*i} class="furn-line"></line>
      `;case"washing_machine":return W`
        <rect x=${s} y=${o} width=${t} height=${i} rx=${.12*r} class="furn-body"></rect>
        <circle cx="0" cy=${.08*i} r=${.3*r} class="furn-detail"></circle>
      `;case"tv":return W`<rect x=${s} y=${o} width=${t} height=${i} rx=${.15*i} class="furn-body"></rect>`;case"stairs":{const e=5,r=i/e,n=[];for(let i=1;i<e;i++){const e=o+r*i;n.push(W`<line x1=${s} y1=${e} x2=${s+t} y2=${e} class="furn-line"></line>`)}return W`
        <rect x=${s} y=${o} width=${t} height=${i} class="furn-body"></rect>
        ${n}
      `}case"plant":return W`<circle cx="0" cy="0" r=${r/2} class="furn-body furn-plant"></circle>`;default:return W`<rect x=${s} y=${o} width=${t} height=${i} rx=${.08*r} class="furn-body"></rect>`}}function Ve(e,t,i,s,o){return B`
    <ha-form
      .hass=${e}
      .data=${{value:i}}
      .schema=${[{name:"value",selector:{select:{mode:"dropdown",options:s}}}]}
      .computeLabel=${()=>t}
      @value-changed=${e=>{e.stopPropagation(),o(e.detail.value.value)}}
    ></ha-form>
  `}const Be={tapo:"TapoVac-ADV (Tapo RV30/RV50)",dreame:"Dreame Vacuum"};let We=class extends le{constructor(){super(...arguments),this._calibrationPoints=[],this._calibrationSnap90=!0,this._furniture=[],this._furnitureAddType="bed",this._usedDetectedFurnitureIds=new Set}setConfig(e){this._config=e,this._furniture=e.furniture??[]}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_valueChanged(e,t){this._config[e]!==t&&this._fireConfigChanged({...this._config,[e]:t})}get _cameraId(){if(this._config?.vacuum)return this._config.camera??Ee(this.hass,this._config.vacuum).camera}get _roomGeometry(){return Re(this.hass,this._cameraId)}render(){return this.hass&&this._config?B`
      <div class="section">
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.vacuum??""}
          .includeDomains=${["vacuum"]}
          label="Vacuum entity (required)"
          @value-changed=${e=>this._valueChanged("vacuum",e.detail.value)}
        ></ha-entity-picker>
      </div>

      ${this._config.vacuum?this._renderBrand():G}
      ${this._config.vacuum?this._renderToggles():G}
      ${this._config.vacuum&&(this._config.show_map??!0)?this._renderRotation():G}
      ${this._config.vacuum?this._renderAdvancedEntities():G}
      ${this._config.vacuum&&"tapo"===this._brand&&(this._config.show_map??!0)?this._renderCalibration():G}
      ${this._config.vacuum&&"tapo"===this._brand&&(this._config.show_map??!0)?this._renderFurniture():G}
    `:G}get _brand(){return this._config.vacuum_brand??we(this.hass,this._config.vacuum)??"tapo"}_renderBrand(){const e=we(this.hass,this._config.vacuum),t=e?`Auto (detected: ${Be[e]})`:"Auto (auto-detect failed)";return B`
      <div class="section">
        ${Ve(this.hass,"Vacuum brand",this._config.vacuum_brand??"",[{value:"",label:t},{value:"tapo",label:Be.tapo},{value:"dreame",label:Be.dreame}],e=>this._valueChanged("vacuum_brand",e||void 0))}
        <div class="hint">
          Controls which service is called to clean selected rooms, and how dock-action buttons
          are recognized by name. Only override this if auto-detection above picked the wrong
          integration.
        </div>
      </div>
    `}_renderToggles(){return B`
      <div class="section toggles">
        ${[["show_map","Show map"],["show_remote_drive","Show Tapo remote drive controls"],["show_last_clean_map","Allow switching to the last clean map"],["show_schedules","Show Tapo schedule controls"],["show_room_names","Show room names when selecting"],["show_controls","Show start/pause/stop/dock controls"],["show_dock_actions","Show dock action buttons (empty bin / wash / dry / hair)"],["show_fan_speed","Show fan speed selector"],["show_water_level","Show water level selector"],["show_clean_passes","Show clean passes selector"],["show_battery","Show battery"],["show_mop_status","Show mop attached status"],["show_sensors","Show sensors"],["show_last_updated","Show last updated time"],["show_furniture","Show furniture on map"]].map(([e,t])=>B`
            <ha-formfield .label=${t}>
              <ha-switch
                .checked=${this._config[e]??!0}
                @change=${t=>this._valueChanged(e,t.target.checked)}
              ></ha-switch>
            </ha-formfield>
          `)}
      </div>
    `}_renderRotation(){return B`
      <div class="section map-layout">
        <ha-textfield
          label="Map rotation (degrees)"
          type="number"
          .value=${String(this._config.map_rotation??0)}
          @change=${e=>this._valueChanged("map_rotation",Number(e.target.value)||0)}
        ></ha-textfield>
        ${Ve(this.hass,"Map position",this._config.map_position??"top",[{value:"top",label:"Top (after controls)"},{value:"bottom",label:"Bottom (after battery/sensors)"}],e=>this._valueChanged("map_position",e))}
        <ha-formfield label="Show cleaning trace (experimental)">
          <ha-switch
            .checked=${this._config.show_trace??!1}
            @change=${e=>this._valueChanged("show_trace",e.target.checked)}
          ></ha-switch>
        </ha-formfield>
        <div class="hint">
          Draws a trail behind the vacuum while it's actively cleaning, resetting at the start of
          each new run. Experimental: it only samples as often as the map image itself refreshes
          (currently every 60s while cleaning), so the trail is a coarse approximation of the
          actual path, not a precise one.
        </div>
      </div>
    `}_renderAdvancedEntities(){return B`
      <div class="section advanced">
        <div class="section-title">Entity overrides (optional — auto-detected otherwise)</div>
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.camera??""}
          .includeDomains=${["camera"]}
          label="Map camera"
          @value-changed=${e=>this._valueChanged("camera",e.detail.value||void 0)}
        ></ha-entity-picker>
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.last_clean_image??""}
          .includeDomains=${["image"]}
          label="Last clean map image (auto-detected otherwise)"
          @value-changed=${e=>this._valueChanged("last_clean_image",e.detail.value||void 0)}
        ></ha-entity-picker>
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.water_level_entity??""}
          .includeDomains=${["select"]}
          label="Water level select"
          @value-changed=${e=>this._valueChanged("water_level_entity",e.detail.value||void 0)}
        ></ha-entity-picker>
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.clean_passes_entity??""}
          .includeDomains=${["select"]}
          label="Clean passes select"
          @value-changed=${e=>this._valueChanged("clean_passes_entity",e.detail.value||void 0)}
        ></ha-entity-picker>
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.battery_entity??""}
          .includeDomains=${["sensor"]}
          label="Battery sensor"
          @value-changed=${e=>this._valueChanged("battery_entity",e.detail.value||void 0)}
        ></ha-entity-picker>
        <ha-entity-picker
          .hass=${this.hass}
          .value=${this._config.mop_attached_entity??""}
          .includeDomains=${["binary_sensor"]}
          label="Mop attached sensor"
          @value-changed=${e=>this._valueChanged("mop_attached_entity",e.detail.value||void 0)}
        ></ha-entity-picker>
        <div class="hint">
          The full list of sensors shown, and which sensors count as "maintenance", can be
          overridden via <code>sensors</code> / <code>maintenance_sensors</code> in the YAML
          editor (switch using the ⋮ menu above) — every sensor on the device is included
          automatically otherwise.
        </div>
      </div>
    `}_renderCalibration(){const e=this._roomGeometry,t=this._cameraId,i=t?ke(this.hass,t):void 0;return B`
      <div class="section">
        <div class="section-title">Room calibration</div>
        <div class="hint">
          Rooms already work out of the box using an automatically-detected rectangle. Use this
          only if a room's shape is irregular and the automatic click area feels wrong: pick a
          room, click points on the map below to trace its actual outline (points connect live),
          then finish to save it.
        </div>
        ${e&&i?B`
              ${Ve(this.hass,"Room to calibrate",void 0!==this._calibrationRoomId?String(this._calibrationRoomId):"",e.rooms.map(e=>({value:String(e.id),label:e.name})),e=>{const t=Number(e),i=Number.isNaN(t)?void 0:t;i!==this._calibrationRoomId&&(this._calibrationRoomId=i,this._calibrationPoints=[])})}

              ${void 0!==this._calibrationRoomId?B`
                    <ha-formfield label="Snap corners to 90°">
                      <ha-switch
                        .checked=${this._calibrationSnap90}
                        @change=${e=>this._calibrationSnap90=e.target.checked}
                      ></ha-switch>
                    </ha-formfield>
                    <div class="hint">
                      Each new point snaps to a straight horizontal/vertical line from the last one,
                      so the outline comes out as clean right-angle walls instead of a hand-drawn
                      shape. Turn off for a genuinely angled/non-rectilinear room.
                    </div>
                    <div class="map-wrap">
                      <img
                        class="calib-image"
                        src=${i}
                        @click=${this._onCalibrationClick}
                      />
                      <svg
                        class="map-overlay"
                        viewBox="0 0 ${e.image_width} ${e.image_height}"
                        preserveAspectRatio="none"
                      >
                        ${this._renderCalibrationOverlay(e)}
                      </svg>
                    </div>
                    <div class="calib-actions">
                      <mwc-button
                        @click=${this._finishCalibration}
                        ?disabled=${this._calibrationPoints.length<3}
                        >Finish polygon</mwc-button
                      >
                      <mwc-button @click=${()=>this._calibrationPoints=[]}
                        >Clear points</mwc-button
                      >
                      <mwc-button @click=${this._deleteCalibration}>Delete saved calibration</mwc-button>
                    </div>
                  `:G}
            `:B`<div class="hint">Map not available yet — open a dashboard with this vacuum first.</div>`}
      </div>
    `}_renderCalibrationOverlay(e){const t=this._calibrationRoomId,i=e.rooms.find(e=>e.id===t),s=void 0!==t?Ie(this._config.room_polygons,e)[String(t)]:void 0,o=s&&s.length>=3?W`<polygon
            points=${s.map(([e,t])=>`${e},${t}`).join(" ")}
            fill="rgba(3,169,244,0.25)"
            stroke="rgb(3,169,244)"
            stroke-width="3"
          ></polygon>`:G,r=i?W`<rect
          x=${i.bbox[0]}
          y=${i.bbox[1]}
          width=${i.bbox[2]-i.bbox[0]}
          height=${i.bbox[3]-i.bbox[1]}
          fill="none"
          stroke="rgba(255,255,255,0.6)"
          stroke-dasharray="6,4"
          stroke-width="2"
        ></rect>`:G,n=this._calibrationPoints.length>0?W`
            <polyline
              points=${this._calibrationPoints.map(([e,t])=>`${e},${t}`).join(" ")}
              fill="none"
              stroke="rgb(255,152,0)"
              stroke-width="3"
            ></polyline>
            ${this._calibrationPoints.map(([e,t])=>W`<circle cx=${e} cy=${t} r="5" fill="rgb(255,152,0)"></circle>`)}
          `:G;return W`${r}${o}${n}`}_onCalibrationClick(e){const t=e.currentTarget,i=De(e.clientX,e.clientY,t,0);let s=Math.round(i.x),o=Math.round(i.y);if(this._calibrationSnap90&&this._calibrationPoints.length>0){const[e,t]=this._calibrationPoints[this._calibrationPoints.length-1];Math.abs(s-e)>Math.abs(o-t)?o=t:s=e}this._calibrationPoints=[...this._calibrationPoints,[s,o]]}_finishCalibration(){const e=this._roomGeometry;if(void 0===this._calibrationRoomId||this._calibrationPoints.length<3||!e)return;const t={...this._config.room_polygons??{}};t[`${Pe(e)}:${this._calibrationRoomId}`]=this._calibrationPoints,this._calibrationPoints=[],this._valueChanged("room_polygons",t)}_deleteCalibration(){const e=this._roomGeometry;if(void 0===this._calibrationRoomId||!this._config.room_polygons||!e)return;const t={...this._config.room_polygons};delete t[`${Pe(e)}:${this._calibrationRoomId}`],delete t[String(this._calibrationRoomId)],this._calibrationPoints=[],this._valueChanged("room_polygons",t)}_visibleFurniture(e){if(!e)return this._furniture;const t=Pe(e);return this._furniture.filter(e=>!e.map||e.map===t)}_renderFurniture(){const e=this._roomGeometry,t=this._cameraId,i=t?ke(this.hass,t):void 0,s=this._visibleFurniture(e),o=s.find(e=>e.id===this._selectedFurnitureId);return B`
      <div class="section">
        <div class="section-title">Furniture</div>
        <div class="hint">
          Pick a type, click "Add", then drag its body to move it, the top handle to rotate, and
          the corner handle to resize. ${e?.furniture?.length?"The vacuum detected furniture outlines on this map (dashed, below) — click one to place a piece there instead of dragging it into position by hand; you still pick its type since the device doesn't say what it is.":"Furniture placed in the official Tapo app itself isn't readable here yet — this vacuum hasn't reported any detected outlines on this map (see the TapoVac-ADV README's Furniture section)."}
        </div>
        <div class="furniture-add-row">
          ${Ve(this.hass,"Furniture type",this._furnitureAddType,Ue.map(e=>({value:e.type,label:e.label})),e=>this._furnitureAddType=e)}
          <mwc-button raised @click=${this._addFurniture} ?disabled=${!e}>
            <ha-icon icon="mdi:plus"></ha-icon>
            Add
          </mwc-button>
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${{furniture_opacity:this._config.furniture_opacity??100}}
          .schema=${[{name:"furniture_opacity",selector:{number:{min:0,max:100,step:5,mode:"slider",unit_of_measurement:"%"}}}]}
          .computeLabel=${()=>"Furniture opacity"}
          @value-changed=${e=>{e.stopPropagation(),this._valueChanged("furniture_opacity",e.detail.value.furniture_opacity)}}
        ></ha-form>
        ${Ve(this.hass,"Furniture color",this._config.furniture_color??"brown",[{value:"brown",label:"Brown (wood-toned)"},{value:"white",label:"White (light gray)"}],e=>this._valueChanged("furniture_color",e))}

        ${e&&i?B`
              <div class="map-wrap">
                <img class="furniture-image" src=${i} />
                ${this._renderFurnitureOverlay(e,s)}
              </div>
            `:B`<div class="hint">Map not available yet — open a dashboard with this vacuum first.</div>`}
        ${o?this._renderFurnitureToolbar(o):G}
        ${s.length>0?this._renderFurnitureList(s):G}
      </div>
    `}_renderFurnitureOverlay(e,t){const i=Le(this._config.furniture_color),s=`--furn-fill:${i.fill};--furn-stroke:${i.stroke};--furn-detail:${i.detail};--furn-line:${i.line};`;return B`
      <svg
        class="map-overlay furniture-overlay"
        viewBox="0 0 ${e.image_width} ${e.image_height}"
        preserveAspectRatio="none"
      >
        <rect
          x="0"
          y="0"
          width=${e.image_width}
          height=${e.image_height}
          class="furniture-bg-catcher"
          @pointerdown=${()=>this._selectedFurnitureId=void 0}
        ></rect>
        <g class="detected-furniture-layer">
          ${(e.furniture??[]).filter(t=>!this._usedDetectedFurnitureIds.has(`${Pe(e)}:${t.id}`)).map(e=>this._renderDetectedFurnitureOutline(e))}
        </g>
        <g class="furniture-layer" style=${s}>
          ${t.map(e=>this._renderEditableFurnitureItem(e))}
        </g>
      </svg>
    `}_renderDetectedFurnitureOutline(e){const[t,i,s,o]=e.bbox;return W`
      <g
        class="detected-furniture-outline"
        @pointerdown=${t=>{t.stopPropagation(),this._addDetectedFurniture(e)}}
      >
        <rect
          x=${t}
          y=${i}
          width=${s-t}
          height=${o-i}
          transform="rotate(${e.angle} ${(t+s)/2} ${(i+o)/2})"
        ></rect>
      </g>
    `}_renderEditableFurnitureItem(e){const t=this._selectedFurnitureId===e.id,i=Math.max(8,.12*Math.min(e.width,e.height));return W`
      <g
        class="furniture-item ${t?"selected":""}"
        transform="translate(${e.x} ${e.y}) rotate(${e.rotation})"
        @pointerdown=${t=>this._startFurnitureDrag(t,e.id,"move")}
      >
        ${He(e.type,e.width,e.height)}
        ${t?W`
              <line
                x1="0"
                y1=${-e.height/2}
                x2="0"
                y2=${-e.height/2-22}
                class="handle-line"
              ></line>
              <circle
                cx="0"
                cy=${-e.height/2-22}
                r=${i}
                class="handle rotate-handle"
                @pointerdown=${t=>this._startFurnitureDrag(t,e.id,"rotate")}
              ></circle>
              <circle
                cx=${e.width/2}
                cy=${e.height/2}
                r=${i}
                class="handle resize-handle"
                @pointerdown=${t=>this._startFurnitureDrag(t,e.id,"resize")}
              ></circle>
            `:G}
      </g>
    `}_renderFurnitureToolbar(e){return B`
      <div class="furniture-toolbar">
        <ha-icon icon=${ze(e.type).icon}></ha-icon>
        <span>${ze(e.type).label}</span>
        <mwc-icon-button @click=${()=>this._rotateFurniture(e.id,-15)} title="Rotate left 15°">
          <ha-icon icon="mdi:rotate-left"></ha-icon>
        </mwc-icon-button>
        <span class="rotation-value">${Math.round(e.rotation)}°</span>
        <mwc-icon-button @click=${()=>this._rotateFurniture(e.id,15)} title="Rotate right 15°">
          <ha-icon icon="mdi:rotate-right"></ha-icon>
        </mwc-icon-button>
        <mwc-icon-button @click=${()=>this._removeFurniture(e.id)} title="Delete">
          <ha-icon icon="mdi:delete"></ha-icon>
        </mwc-icon-button>
      </div>
      <div class="furniture-fields">
        <ha-textfield
          label="X position"
          type="number"
          .value=${String(e.x)}
          @change=${t=>this._setFurnitureField(e.id,"x",t.target.value)}
        ></ha-textfield>
        <ha-textfield
          label="Y position"
          type="number"
          .value=${String(e.y)}
          @change=${t=>this._setFurnitureField(e.id,"y",t.target.value)}
        ></ha-textfield>
        <ha-textfield
          label="Width"
          type="number"
          .value=${String(e.width)}
          @change=${t=>this._setFurnitureField(e.id,"width",t.target.value)}
        ></ha-textfield>
        <ha-textfield
          label="Height"
          type="number"
          .value=${String(e.height)}
          @change=${t=>this._setFurnitureField(e.id,"height",t.target.value)}
        ></ha-textfield>
      </div>
    `}_renderFurnitureList(e){return B`
      <div class="furniture-list">
        ${e.map(e=>{const t=ze(e.type);return B`
            <div
              class="furniture-list-row ${this._selectedFurnitureId===e.id?"selected":""}"
              @click=${()=>this._selectedFurnitureId=e.id}
            >
              <ha-icon icon=${t.icon}></ha-icon>
              <span>${t.label}</span>
              <mwc-icon-button
                @click=${t=>{t.stopPropagation(),this._removeFurniture(e.id)}}
                title="Delete"
              >
                <ha-icon icon="mdi:delete"></ha-icon>
              </mwc-icon-button>
            </div>
          `})}
      </div>
    `}_addFurniture(){const e=this._roomGeometry;if(!e)return;const t=function(e,t,i){const s=ze(e),o=Math.min(t.image_width,t.image_height),r=Math.max(12,Math.round(s.widthPct*o)),n=Math.max(12,Math.round(s.heightPct*o)),a=i.length%6*o*.03;return{id:`furn_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`,type:e,x:Math.round(t.image_width/2+a),y:Math.round(t.image_height/2+a),width:r,height:n,rotation:0,map:Pe(t)}}(this._furnitureAddType,e,this._furniture);this._furniture=[...this._furniture,t],this._selectedFurnitureId=t.id,this._commitFurniture()}_addDetectedFurniture(e){const t=this._roomGeometry;if(!t)return;const i=function(e,t,i){const[s,o,r,n]=t.bbox;return{id:`furn_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`,type:e,x:Math.round((s+r)/2),y:Math.round((o+n)/2),width:Math.max(12,Math.round(r-s)),height:Math.max(12,Math.round(n-o)),rotation:je(t.angle),map:Pe(i)}}(this._furnitureAddType,e,t);this._furniture=[...this._furniture,i],this._selectedFurnitureId=i.id,this._usedDetectedFurnitureIds=new Set(this._usedDetectedFurnitureIds).add(`${Pe(t)}:${e.id}`),this._commitFurniture()}_removeFurniture(e){this._furniture=this._furniture.filter(t=>t.id!==e),this._selectedFurnitureId===e&&(this._selectedFurnitureId=void 0),this._commitFurniture()}_rotateFurniture(e,t){this._furniture=this._furniture.map(i=>i.id===e?{...i,rotation:je(i.rotation+t)}:i),this._commitFurniture()}_setFurnitureField(e,t,i){const s=Number(i);if(Number.isNaN(s))return;const o="width"===t||"height"===t?Math.max(12,Math.round(s)):Math.round(s);this._furniture=this._furniture.map(i=>i.id===e?{...i,[t]:o}:i),this._commitFurniture()}_commitFurniture(){this._valueChanged("furniture",this._furniture)}_startFurnitureDrag(e,t,i){e.stopPropagation(),e.preventDefault();const s=this._furnitureImg,o=this._furniture.find(e=>e.id===t);if(!s||!o)return;this._selectedFurnitureId=t;const r=e.currentTarget;r.setPointerCapture(e.pointerId);const n=De(e.clientX,e.clientY,s,0),a=e=>{const r=De(e.clientX,e.clientY,s,0);this._applyFurnitureDrag(t,i,o,n,r)},c=()=>{r.removeEventListener("pointermove",a),r.removeEventListener("pointerup",c),r.removeEventListener("pointercancel",c),this._commitFurniture()};r.addEventListener("pointermove",a),r.addEventListener("pointerup",c),r.addEventListener("pointercancel",c)}_applyFurnitureDrag(e,t,i,s,o){this._furniture=this._furniture.map(r=>{if(r.id!==e)return r;if("move"===t)return{...r,x:i.x+(o.x-s.x),y:i.y+(o.y-s.y)};if("rotate"===t){const e=180*Math.atan2(o.y-i.y,o.x-i.x)/Math.PI+90;return{...r,rotation:Math.round(je(e))}}const n=-i.rotation*Math.PI/180,a=o.x-i.x,c=o.y-i.y,l=a*Math.cos(n)-c*Math.sin(n),h=a*Math.sin(n)+c*Math.cos(n);return{...r,width:Math.max(12,Math.round(2*Math.abs(l))),height:Math.max(12,Math.round(2*Math.abs(h)))}})}};We.styles=n`
    .section {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 12px 0;
      border-top: 1px solid var(--divider-color);
    }
    .section:first-child {
      border-top: none;
    }
    .section-title {
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .toggles {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px;
    }
    .map-layout {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .map-layout ha-textfield,
    .map-layout ha-form {
      flex: 1;
      min-width: 160px;
    }
    .hint {
      font-size: 0.85em;
      color: var(--secondary-text-color);
    }
    .map-wrap {
      position: relative;
      width: 100%;
    }
    .calib-image {
      display: block;
      width: 100%;
      height: auto;
      cursor: crosshair;
    }
    .map-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    .calib-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    /* Furniture */
    .furniture-add-row {
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .furniture-add-row ha-form {
      flex: 1;
      min-width: 160px;
    }
    .furniture-image {
      display: block;
      width: 100%;
      height: auto;
    }
    .furniture-overlay {
      pointer-events: auto;
    }
    .furniture-bg-catcher {
      fill: transparent;
      pointer-events: all;
    }
    .furniture-item {
      cursor: move;
      touch-action: none;
    }
    .detected-furniture-outline {
      cursor: pointer;
    }
    .detected-furniture-outline rect {
      fill: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      stroke: var(--primary-color);
      stroke-width: 1.5;
      stroke-dasharray: 5 4;
    }
    .detected-furniture-outline:hover rect {
      fill: rgba(var(--rgb-primary-color, 3, 169, 244), 0.22);
    }
    .furniture-item .furn-body {
      fill: var(--furn-fill, #bcaaa4);
      stroke: var(--furn-stroke, #6d4c41);
      stroke-width: 2;
    }
    .furniture-item .furn-detail {
      fill: var(--furn-detail, #8d6e63);
      stroke: none;
    }
    .furniture-item .furn-line {
      stroke: var(--furn-line, #4e342e);
      stroke-width: 1.5;
    }
    .furniture-item .furn-plant {
      fill: #81c784;
      stroke: #2e7d32;
    }
    .furniture-item.selected .furn-body {
      stroke: var(--primary-color);
      stroke-width: 3;
    }
    .handle-line {
      stroke: var(--primary-color);
      stroke-width: 1.5;
      stroke-dasharray: 3, 3;
    }
    .handle {
      fill: var(--primary-color);
      stroke: var(--card-background-color, #fff);
      stroke-width: 2;
      touch-action: none;
    }
    .rotate-handle {
      cursor: grab;
    }
    .resize-handle {
      cursor: nwse-resize;
    }
    .furniture-toolbar {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 0.9em;
      color: var(--primary-text-color);
    }
    .furniture-toolbar span {
      margin-right: 4px;
    }
    .furniture-toolbar .rotation-value {
      min-width: 2.5em;
      text-align: center;
      font-family: "Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .furniture-fields {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .furniture-fields ha-textfield {
      flex: 1;
      min-width: 70px;
    }
    .furniture-list {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .furniture-list-row {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 8px;
      border-radius: 8px;
      cursor: pointer;
    }
    .furniture-list-row span {
      flex: 1;
    }
    .furniture-list-row.selected {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
    }
  `,e([me({attribute:!1})],We.prototype,"hass",void 0),e([_e()],We.prototype,"_config",void 0),e([_e()],We.prototype,"_calibrationRoomId",void 0),e([_e()],We.prototype,"_calibrationPoints",void 0),e([_e()],We.prototype,"_calibrationSnap90",void 0),e([_e()],We.prototype,"_furniture",void 0),e([_e()],We.prototype,"_selectedFurnitureId",void 0),e([_e()],We.prototype,"_furnitureAddType",void 0),e([fe("img.furniture-image")],We.prototype,"_furnitureImg",void 0),e([_e()],We.prototype,"_usedDetectedFurnitureIds",void 0),We=e([de("vacuum-card-adv-editor")],We),console.info("%c VACUUM-CARD-ADV %c v3.1.0 ","color: #0b0f14; background: #34e0d6; font-weight: 700;","color: #34e0d6; background: #0b0f14; font-weight: 700;"),window.customCards=window.customCards||[],window.customCards.push({type:"vacuum-card-adv",name:"TapoVac ADV Vacuum Card",description:"A card for the TapoVac-ADV integration (Tapo RV30/RV50 series).",preview:!0});let qe=class extends le{constructor(){super(...arguments),this._discovered={dockActions:[],sensors:[],maintenanceSensors:[]},this._selectedRoomIds=new Set,this._selectedDreameSegmentIds=new Set,this._maintenanceOpen=!1,this._schedulesOpen=!1,this._busy=!1,this._trace=[],this._remoteDriving=!1,this._showLastCleanMap=!1,this._mapMode="rooms",this._newScheduleTime="08:00",this._newScheduleDays=new Set(["Mon","Tue","Wed","Thu","Fri","Sat","Sun"])}connectedCallback(){super.connectedCallback(),this._freshnessTimer=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){void 0!==this._freshnessTimer&&clearInterval(this._freshnessTimer),this._freshnessTimer=void 0,this._remoteDriving&&this.hass&&this._config?.vacuum&&this.hass.callService("tapo_rv30","remote_drive",{entity_id:this._config.vacuum,command:"exit"}).catch(()=>{}),super.disconnectedCallback()}static getConfigElement(){return document.createElement("vacuum-card-adv-editor")}static getStubConfig(e){return{type:"custom:vacuum-card-adv",vacuum:Object.keys(e.states).find(e=>e.startsWith("vacuum."))??"",show_map:!0,show_remote_drive:!0,show_last_clean_map:!0,show_schedules:!0,show_controls:!0,show_dock_actions:!0,show_fan_speed:!0,show_water_level:!0,show_battery:!0,show_sensors:!0,show_mop_status:!0,show_room_names:!0,show_last_updated:!0,show_furniture:!0,furniture_opacity:100,furniture_color:"brown"}}setConfig(e){if(!e.vacuum)throw new Error("vacuum entity is required");this._config={show_map:!0,show_remote_drive:!0,show_last_clean_map:!0,show_schedules:!0,show_controls:!0,show_dock_actions:!0,show_fan_speed:!0,show_water_level:!0,show_battery:!0,show_sensors:!0,show_mop_status:!0,show_room_names:!0,show_last_updated:!0,show_furniture:!0,furniture_opacity:100,furniture_color:"brown",map_rotation:0,...e},this._maintenanceOpen=!1===e.maintenance_collapsed_default}getCardSize(){let e=2;return(this._config?.show_map??!0)&&(e+=6),(this._config?.show_sensors??!0)&&(e+=2),e}willUpdate(e){if(e.has("hass")&&void 0!==this._editingScheduleId){const e=this._discovered?.schedules,t=e?this.hass?.states[e]:void 0;t&&!(t.attributes.schedules??[]).some(e=>e.id===this._editingScheduleId)&&(this._editingScheduleId=void 0,this._newScheduleTime="08:00",this._newScheduleDays=new Set(["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]))}if("goto"===this._mapMode&&this.hass&&this._config?.vacuum){const e=this._config.camera??this._discovered?.camera,t=!(!e||!this.hass.states[e]?.attributes?.map_geometry),i=!0===this.hass.states[this._config.vacuum]?.attributes?.goto_point;!this._showLastCleanMap&&i&&t||(this._mapMode="rooms")}if(e.has("hass")&&this.hass&&this._config?.vacuum){const e=this._brand,t=`${this._config.vacuum}|${e}`,i=Ce(this.hass,this._config.vacuum).sort().join("|");this._lastDiscoveredFor===t&&this._lastDiscoveredEntityIds===i||(this._discovered=Ee(this.hass,this._config.vacuum,e),this._lastDiscoveredFor=t,this._lastDiscoveredEntityIds=i,this._remoteDriving=!1),this._remoteDriving&&!0!==this.hass.states[this._config.vacuum]?.attributes.remote_control&&(this._remoteDriving=!1);const s=this.hass.states[this._config.vacuum]?.attributes?.selected_map,o=`${this._config.vacuum}|${s??""}`;void 0!==this._lastDreameSelectedMapFor&&this._lastDreameSelectedMapFor!==o&&(this._selectedDreameSegmentIds=new Set),this._lastDreameSelectedMapFor=o;const r=this._roomGeometry;if(r){const e=`${this._config.vacuum}|${Pe(r)}`;void 0!==this._lastRoomMapKeyFor&&this._lastRoomMapKeyFor!==e&&(this._selectedRoomIds=new Set),this._lastRoomMapKeyFor=e}this._updateTrace()}}get _brand(){return this._config.vacuum_brand??we(this.hass,this._config.vacuum)??"tapo"}get _mapRotation(){const e=this._config.map_rotation;return"number"==typeof e&&Number.isFinite(e)?e:0}_updateTrace(){const e=this.hass.states[this._config.vacuum]?.state,t=e=>void 0!==e&&ye.includes(e),i=t(e);if(e!==this._lastVacuumStateForTrace&&(i&&!t(this._lastVacuumStateForTrace)&&(this._trace=[]),this._lastVacuumStateForTrace=e),!this._config.show_trace||!i)return;const s=this._roomGeometry?.vacuum_point;if(!s)return;const o=this._trace[this._trace.length-1];if(o&&o[0]===s[0]&&o[1]===s[1])return;const r=[...this._trace,s];this._trace=r.length>400?r.slice(r.length-400):r}get _roomGeometry(){return Re(this.hass,this._config.camera??this._discovered.camera)}_shortTitle(e){const t=this.hass.states[this._config.vacuum],i=t?.attributes.friendly_name;return i&&e.startsWith(`${i} `)?e.slice(i.length+1):e}_lastUpdated(){const e=[this._config.vacuum,this._config.battery_entity??this._discovered.battery,this._config.mop_attached_entity??this._discovered.mopAttached,this._config.camera??this._discovered.camera,this._config.water_level_entity??this._discovered.waterLevel,this._config.clean_passes_entity??this._discovered.cleanPasses,...this._config.sensors??this._discovered.sensors].filter(e=>!!e);let t;for(const i of e){const e=this.hass.states[i]?.last_changed;if(!e)continue;const s=new Date(e);(!t||s>t)&&(t=s)}return t}_relativeTime(e){const t=Math.round((Date.now()-e.getTime())/1e3);if(t<5)return"just now";if(t<60)return`${t}s ago`;const i=Math.round(t/60);if(i<60)return`${i}m ago`;const s=Math.round(i/60);if(s<24)return`${s}h ago`;return`${Math.round(s/24)}d ago`}render(){if(!this._config||!this.hass)return G;const e=this.hass.states[this._config.vacuum];if(!e)return B`<ha-card><div class="warning">Entity not found: ${this._config.vacuum}</div></ha-card>`;const t=this._config.name??e.attributes.friendly_name??"Vacuum",i=this.hass.formatEntityState?.(e)??e.state,s="bottom"===this._config.map_position?"bottom":"top",o=this._config.show_last_updated??!0?this._lastUpdated():void 0;return B`
      <ha-card>
        <div class="header" @click=${()=>this._fireMoreInfo(this._config.vacuum)}>
          <ha-icon class="header-icon" icon="mdi:robot-vacuum"></ha-icon>
          <div class="header-text">
            <div class="name">${t}</div>
            <div class="status">${i}</div>
            ${o?B`<div class="last-updated">Updated ${this._relativeTime(o)}</div>`:G}
          </div>
        </div>
        ${this._config.show_controls??!0?this._renderControls(e):G}
        ${this._renderRemoteDrive(e)}
        ${"tapo"===this._brand&&!1!==this._config.show_schedules?this._renderSchedules():G}
        ${"top"===s&&(this._config.show_map??!0)?this._renderMap():G}
        ${this._config.show_dock_actions??!0?this._renderDockActions():G}
        ${this._renderSelects()}
        ${this._config.show_battery??!0?this._renderBattery():G}
        ${this._config.show_mop_status??!0?this._renderMopStatus():G}
        ${this._config.show_sensors??!0?this._renderSensors():G}
        ${"bottom"===s&&(this._config.show_map??!0)?this._renderMap():G}
        ${this._renderMaintenance()}
      </ha-card>
    `}_renderControls(e){const t="cleaning"===e.state,i=Number(e.attributes.supported_features),s=e=>Number.isNaN(i)||0!==(i&e),o=s(4)?"pause":"stop";return B`
      <div class="section controls">
        <button class="pill" @click=${()=>this._callVacuumService(t?o:"start")}>
          <ha-icon icon=${t?"mdi:pause":"mdi:play"}></ha-icon>
          <span>${t?"Pause":"Start"}</span>
        </button>
        ${s(8)?B`<button class="pill" @click=${()=>this._callVacuumService("stop")}>
              <ha-icon icon="mdi:stop"></ha-icon>
              <span>Stop</span>
            </button>`:G}
        ${s(1024)?B`<button class="pill" @click=${()=>this._callVacuumService("clean_spot")}>
              <ha-icon icon="mdi:target-variant"></ha-icon>
              <span>Spot</span>
            </button>`:G}
        ${s(16)?B`<button class="pill accent" @click=${()=>this._callVacuumService("return_to_base")}>
              <ha-icon icon="mdi:home-import-outline"></ha-icon>
              <span>Dock</span>
            </button>`:G}
      </div>
    `}_renderRemoteDrive(e){if("tapo"!==this._brand||!1===this._config.show_remote_drive||!0!==e.attributes.remote_control)return G;const t=async e=>{try{await this.hass.callService("tapo_rv30","remote_drive",{entity_id:this._config.vacuum,command:e}),this._remoteDriving="enter"===e||"exit"!==e&&this._remoteDriving}catch(e){this._notifyServiceError("remote drive",e)}};return B`
      <div class="section remote-drive">
        <div class="section-title">Remote drive${this._remoteDriving?B`<span class="remote-driving-badge">Driving</span>`:G}</div>
        ${this._remoteDriving?B`<div class="drive-pad">
              <button class="pill drive-up" aria-label="Forward" @click=${()=>t("forward")}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
              <button class="pill drive-left" aria-label="Turn left" @click=${()=>t("left")}><ha-icon icon="mdi:arrow-left"></ha-icon></button>
              <button class="pill drive-stop" aria-label="Stop" @click=${()=>t("stop")}><ha-icon icon="mdi:stop"></ha-icon></button>
              <button class="pill drive-right" aria-label="Turn right" @click=${()=>t("right")}><ha-icon icon="mdi:arrow-right"></ha-icon></button>
              <button class="pill drive-down" aria-label="Backward" @click=${()=>t("backward")}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
            </div>
            <button class="pill" @click=${()=>t("exit")}><ha-icon icon="mdi:close"></ha-icon><span>Release control</span></button>`:B`<button class="pill" @click=${()=>t("enter")}>
              <ha-icon icon="mdi:steering"></ha-icon><span>Take control</span>
            </button>`}
      </div>
    `}_renderSchedules(){const e=this._discovered.schedules,t=e?this.hass.states[e]:void 0;if(!t)return G;const i=t.attributes.schedules??[],s=t.attributes.dnd;return B`
      <div class="section schedule-section">
        <button class="maintenance-toggle schedule-toggle" aria-expanded=${this._schedulesOpen?"true":"false"}
          @click=${()=>this._schedulesOpen=!this._schedulesOpen}>
          <ha-icon icon="mdi:calendar-clock"></ha-icon>
          <span>Schedules${i.length?` · ${i.length}`:""}</span>
          ${s?.enabled?B`<span class="schedule-dnd">DND</span>`:G}
          <ha-icon icon=${this._schedulesOpen?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${this._schedulesOpen?B`<div class="schedule-content">
          ${s?.enabled?B`<div class="map-hint">Do Not Disturb: ${s.start}–${s.end}. Schedules during this window are blocked.</div>`:G}
          ${i.map(e=>B`
            <div class="schedule-row">
              <div class="schedule-info">
                <strong>${e.time}</strong>
                <span>${(e.days??[]).join(", ")||"No repeat days"}${e.rooms?.length?` · ${e.rooms.join(", ")}`:""}</span>
                ${e.blocked_by_dnd?B`<span class="schedule-warning">Blocked by Do Not Disturb</span>`:G}
              </div>
              <button class="pill small" title="Edit time and repeat days" @click=${()=>{this._editingScheduleId=e.id,this._newScheduleTime=e.time,this._newScheduleDays=new Set(e.days??[])}}><ha-icon icon="mdi:pencil"></ha-icon></button>
              <button class="pill small" title="Run now" @click=${()=>this._scheduleAction("run_schedule",{schedule_id:e.id})}><ha-icon icon="mdi:play"></ha-icon></button>
              <button class="pill small" title=${e.enabled?"Disable":"Enable"} @click=${()=>this._scheduleAction("set_schedule",{schedule_id:e.id,enabled:!e.enabled})}><ha-icon icon=${e.enabled?"mdi:toggle-switch":"mdi:toggle-switch-off-outline"}></ha-icon></button>
              <button class="pill small" title="Remove schedule" @click=${()=>this._scheduleAction("remove_schedule",{schedule_id:e.id})}><ha-icon icon="mdi:delete-outline"></ha-icon></button>
            </div>
          `)}
          <div class="schedule-add">
            <input aria-label="Schedule time" type="time" .value=${this._newScheduleTime}
              @change=${e=>{this._newScheduleTime=e.target.value}} />
            <div class="schedule-days">
              ${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(e=>B`<button class="chip ${this._newScheduleDays.has(e)?"selected":""}"
                aria-pressed=${this._newScheduleDays.has(e)?"true":"false"}
                @click=${()=>{const t=new Set(this._newScheduleDays);t.has(e)?t.delete(e):t.add(e),this._newScheduleDays=t}}>${e}</button>`)}
            </div>
            <button class="pill accent small" ?disabled=${0===this._newScheduleDays.size||!/^\d{2}:\d{2}$/.test(this._newScheduleTime)} @click=${this._saveSchedule}>
              <ha-icon icon=${void 0===this._editingScheduleId?"mdi:calendar-plus":"mdi:content-save"}></ha-icon>
              <span>${void 0===this._editingScheduleId?"Add schedule":"Save schedule"}</span>
            </button>
            ${void 0!==this._editingScheduleId?B`<button class="pill small" @click=${()=>{this._editingScheduleId=void 0}}><span>Cancel edit</span></button>`:G}
          </div>
        </div>`:G}
      </div>
    `}async _scheduleAction(e,t){try{await this.hass.callService("tapo_rv30",e,{entity_id:this._config.vacuum,...t})}catch(e){this._notifyServiceError("schedule",e)}}async _saveSchedule(){if(/^\d{2}:\d{2}$/.test(this._newScheduleTime)&&0!==this._newScheduleDays.size)try{void 0!==this._editingScheduleId?(await this.hass.callService("tapo_rv30","set_schedule",{entity_id:this._config.vacuum,schedule_id:this._editingScheduleId,time:this._newScheduleTime,days:[...this._newScheduleDays]}),this._editingScheduleId=void 0):await this.hass.callService("tapo_rv30","add_schedule",{entity_id:this._config.vacuum,time:this._newScheduleTime,days:[...this._newScheduleDays],enabled:!0})}catch(e){this._notifyServiceError("add schedule",e)}}get _dreameRooms(){return"dreame"!==this._brand?[]:function(e,t){const i=e.states[t]?.attributes,s=i?.rooms;if(!s||"object"!=typeof s)return[];const o=i?.selected_map;return o?Object.prototype.hasOwnProperty.call(s,o)?s[o]??[]:[]:Object.values(s)[0]??[]}(this.hass,this._config.vacuum)}_renderMap(){const e=this._config.camera??this._discovered.camera,t=this._config.last_clean_image??this._discovered.lastClean,i="tapo"===this._brand&&!1!==this._config.show_last_clean_map&&!!t,s=this._showLastCleanMap&&i?ke(this.hass,t):e?ke(this.hass,e):void 0,o=this._dreameRooms;if(!s&&0===o.length)return G;const r=this._mapRotation,n=this._showLastCleanMap?void 0:this._roomGeometry,a=this.hass.states[this._config.vacuum],c=e?this.hass.states[e]?.attributes?.map_geometry:void 0,l=r%360!=0?`transform: rotate(${r}deg);`:"";return B`
      <div class="section map-section">
        ${i||!0===a?.attributes.goto_point?B`<div class="map-tools">
              ${i?B`<button class="pill small" @click=${()=>{this._showLastCleanMap=!this._showLastCleanMap,this._mapMode="rooms"}}>
                <ha-icon icon=${this._showLastCleanMap?"mdi:map-clock":"mdi:history"}></ha-icon>
                <span>${this._showLastCleanMap?"Live map":"Last clean"}</span>
              </button>`:G}
              ${!this._showLastCleanMap&&!0===a?.attributes.goto_point&&c?B`<button class="pill small" aria-pressed=${"goto"===this._mapMode?"true":"false"}
                    @click=${()=>{this._mapMode="goto"===this._mapMode?"rooms":"goto"}}>
                    <ha-icon icon="mdi:map-marker"></ha-icon><span>${"goto"===this._mapMode?"Cancel go to":"Go to point"}</span>
                  </button>`:G}
            </div>`:G}
        ${s?B`<div class="map-wrap">
              <img class="map-image" src=${s} style=${l} @click=${e=>this._onMapClick(e,c)} />
              ${n?this._renderMapOverlay(n,l):G}
            </div>`:G}
        ${!n&&s?B`<div class="map-hint">
              ${"dreame"===this._brand?B`The Dreame Vacuum integration doesn't expose per-room map coordinates, so
                    rooms can't be clicked on the map directly — pick them from the list below
                    instead.`:B`Room click-to-select needs TapoVac-ADV v2.6.0+ (the map camera's
                    <code>room_geometry</code> attribute) — update the integration via HACS,
                    restart Home Assistant, then hard-refresh this browser tab.`}
            </div>`:G}
        ${this._showLastCleanMap?B`<div class="map-hint">Map from the most recent completed cleaning run.</div>`:G}
        ${o.length>0&&!this._showLastCleanMap?this._renderDreameRoomChips(o):G}
        ${n&&!this._showLastCleanMap?this._renderRoomPresetChips(n):G}
        ${this._selectedRoomIds.size>0?this._renderSelectedRoomsBar(n):G}
        ${this._selectedDreameSegmentIds.size>0?this._renderSelectedDreameRoomsBar(o):G}
      </div>
    `}_renderDreameRoomChips(e){return B`
      <div class="dreame-rooms">
        ${e.map(e=>{const t=this._selectedDreameSegmentIds.has(e.id);return B`
            <button
              class="chip ${t?"selected":""}"
              aria-pressed=${t?"true":"false"}
              @click=${()=>this._toggleDreameRoom(e.id)}
            >
              ${e.icon?B`<ha-icon icon=${e.icon}></ha-icon>`:G}
              <span>${e.name}</span>
            </button>
          `})}
      </div>
    `}_toggleDreameRoom(e){const t=new Set(this._selectedDreameSegmentIds);t.has(e)?t.delete(e):t.add(e),this._selectedDreameSegmentIds=t}_renderSelectedDreameRoomsBar(e){const t=[...this._selectedDreameSegmentIds].map(t=>e.find(e=>e.id===t)?.name).filter(e=>!!e);return B`
      <div class="selected-rooms-bar">
        <span>${this._config.show_room_names??!0?t.join(", "):`${t.length} room(s)`}</span>
        <button class="pill accent small" @click=${this._cleanSelectedDreameRooms} ?disabled=${this._busy}>
          <ha-icon icon="mdi:broom"></ha-icon><span>Clean</span>
        </button>
        <button class="pill small" @click=${()=>this._selectedDreameSegmentIds=new Set}>
          <ha-icon icon="mdi:close"></ha-icon><span>Clear</span>
        </button>
      </div>
    `}async _cleanSelectedDreameRooms(){if(0!==this._selectedDreameSegmentIds.size){this._busy=!0;try{await this.hass.callService("dreame_vacuum","vacuum_clean_segment",{entity_id:this._config.vacuum,segments:[...this._selectedDreameSegmentIds]}),this._selectedDreameSegmentIds=new Set}catch(e){this._notifyServiceError("clean selected rooms",e)}finally{this._busy=!1}}}_renderMapOverlay(e,t){const i=Ie(this._config.room_polygons,e);return B`
      <svg
        class="map-overlay"
        style=${t}
        viewBox="0 0 ${e.image_width} ${e.image_height}"
        preserveAspectRatio="none"
      >
        ${e.rooms.map(e=>this._renderRoomOverlay(e,i))}
        ${e.rooms.filter(e=>this._selectedRoomIds.has(e.id)).map(e=>this._renderRoomOrderBadge(e))}
        ${this._config.show_trace?this._renderTrace():G}
        ${this._config.show_furniture??!0?this._renderFurniture(e):G}
      </svg>
    `}_renderTrace(){if(this._trace.length<2)return G;const e=this._trace.map(([e,t])=>`${e},${t}`).join(" ");return W`
      <polyline
        points=${e}
        fill="none"
        class="vacuum-trace"
      ></polyline>
    `}_renderRoomOverlay(e,t){const i=this._selectedRoomIds.has(e.id),s=t[String(e.id)],[o,r,n]=e.color,a=i?`rgba(${o},${r},${n},0.55)`:`rgba(${o},${r},${n},0.12)`,c=i?`rgb(${o},${r},${n})`:`rgba(${o},${r},${n},0.4)`,l=i?4:1.5,h=i?"room-shape selected":"room-shape",d=e.last_cleaned?`Last cleaned ${new Date(1e3*e.last_cleaned).toLocaleString()}${null==e.coverage?"":` · ${Math.round(e.coverage)}% covered`}`:"No recorded clean for this room";if(s&&s.length>=3){const t=s.map(([e,t])=>`${e},${t}`).join(" ");return W`<polygon
        points=${t}
        fill=${a}
        stroke=${c}
        stroke-width=${l}
        class=${h}
      ><title>${e.name}: ${d}</title></polygon>`}const[u,p,m,_]=e.bbox;return W`<rect
      x=${u}
      y=${p}
      width=${m-u}
      height=${_-p}
      fill=${a}
      stroke=${c}
      stroke-width=${l}
      class=${h}
    ><title>${e.name}: ${d}</title></rect>`}_renderRoomOrderBadge(e){const t=[...this._selectedRoomIds].indexOf(e.id);return W`
      <g class="room-order-badge">
        <circle cx=${e.cx} cy=${e.cy} r="15" class="badge-circle"></circle>
        <text x=${e.cx} y=${e.cy} dy="0.35em" text-anchor="middle" class="badge-text">${t+1}</text>
      </g>
    `}_renderFurniture(e){const t=this._config.furniture;if(!t||0===t.length)return G;const i=Pe(e),s=t.filter(e=>!e.map||e.map===i);if(0===s.length)return G;const o=Math.max(0,Math.min(100,this._config.furniture_opacity??100))/100,r=Le(this._config.furniture_color),n=`--furn-fill:${r.fill};--furn-stroke:${r.stroke};--furn-detail:${r.detail};--furn-line:${r.line};`;return W`
      <g class="furniture-layer" opacity=${o} style=${n}>
        ${s.map(e=>W`
            <g transform="translate(${e.x} ${e.y}) rotate(${e.rotation})" class="furniture-item">
              ${He(e.type,e.width,e.height)}
            </g>
          `)}
      </g>
    `}_renderRoomPresetChips(e){const t=Pe(e),i=(this._config.room_presets??[]).filter(e=>e.map===t);return 0===i.length?G:B`
      <div class="room-presets" aria-label="Saved room presets">
        ${i.map(t=>B`
          <button class="chip" @click=${()=>this._selectRoomPreset(t,e)}>
            <ha-icon icon="mdi:bookmark"></ha-icon><span>${t.name}</span>
          </button>
        `)}
      </div>
    `}_selectRoomPreset(e,t){const i=new Set(t.rooms.map(e=>e.id));this._selectedRoomIds=new Set(e.rooms.filter(e=>i.has(e)))}_renderSelectedRoomsBar(e){const t=[...this._selectedRoomIds].map((t,i)=>{const s=e?.rooms.find(e=>e.id===t)?.name;return s?`${i+1}. ${s}`:void 0}).filter(e=>!!e);return B`
      <div class="selected-rooms-bar">
        <span>${this._config.show_room_names??!0?t.join(", "):`${t.length} room(s)`}</span>
        <button class="pill accent small" @click=${this._cleanSelectedRooms} ?disabled=${this._busy}>
          <ha-icon icon="mdi:broom"></ha-icon><span>Clean</span>
        </button>
        <button class="pill small" @click=${()=>this._selectedRoomIds=new Set}>
          <ha-icon icon="mdi:close"></ha-icon><span>Clear</span>
        </button>
      </div>
    `}_onMapClick(e,t){if("goto"===this._mapMode&&!this._showLastCleanMap){if(!t)return void(this._mapMode="rooms");if(!this._mapImg)return;const i=De(e.clientX,e.clientY,this._mapImg,this._mapRotation),[,s]=t.grid_size,o=t.resolution_mm||50,[r,n]=t.real_origin_mm,a=Math.round(r+(i.x-t.scale_px_per_cell/2)/t.scale_px_per_cell*o),c=Math.round(n+(s-1-(i.y-t.scale_px_per_cell/2)/t.scale_px_per_cell)*o);return this.hass.callService("tapo_rv30","go_to",{entity_id:this._config.vacuum,x:a,y:c}).catch(e=>this._notifyServiceError("go to point",e)),void(this._mapMode="rooms")}if(this._showLastCleanMap)return;const i=this._roomGeometry;if(!i||!this._mapImg)return void console.debug("[vacuum-card-adv] map click ignored: room_geometry not available on the camera entity yet");const s=De(e.clientX,e.clientY,this._mapImg,this._mapRotation),o=function(e,t,i){for(const s of t.rooms){const t=i?.[String(s.id)];if(t&&t.length>=3&&Te(e,t))return s.id}for(const s of t.rooms)if(!i?.[String(s.id)]&&Fe(e,s.bbox))return s.id;if(0===t.rooms.length)return null;let s=t.rooms[0],o=Oe(e,s.cx,s.cy);for(const i of t.rooms.slice(1)){const t=Oe(e,i.cx,i.cy);t<o&&(s=i,o=t)}return o<=(.15*Math.max(t.image_width,t.image_height))**2?s.id:null}(s,i,Ie(this._config.room_polygons,i));if(null===o)return void console.debug("[vacuum-card-adv] map click did not land inside any known room",s);const r=new Set(this._selectedRoomIds);r.has(o)?r.delete(o):r.add(o),this._selectedRoomIds=r}async _cleanSelectedRooms(){const e=this._roomGeometry;if(!e||0===this._selectedRoomIds.size)return;const t=[...this._selectedRoomIds].filter(t=>e.rooms.some(e=>e.id===t));if(0===t.length)return;const i=null==e.map_id?void 0:Number(e.map_id);this._busy=!0;try{await this.hass.callService("tapo_rv30","clean_rooms",{entity_id:this._config.vacuum,room_ids:t,...void 0!==i&&Number.isInteger(i)?{map_id:i}:{}}),this._selectedRoomIds=new Set}catch(e){this._notifyServiceError("clean selected rooms",e)}finally{this._busy=!1}}_renderDockActions(){return 0===this._discovered.dockActions.length?G:B`
      <div class="section dock-actions">
        ${this._discovered.dockActions.map(e=>B`
            <button class="pill" @click=${()=>this._pressButton(e.entityId)}>
              <ha-icon icon=${e.icon}></ha-icon>
              <span>${e.name}</span>
            </button>
          `)}
      </div>
    `}_renderSelects(){const e=this.hass.states[this._config.vacuum],t=this._config.show_fan_speed??!0,i=this._config.show_water_level??!0,s=this._config.show_clean_passes??!0,o=e.attributes.fan_speed_list??[],r=e.attributes.fan_speed,n=this._config.water_level_entity??this._discovered.waterLevel,a=n?this.hass.states[n]:void 0,c=this._config.clean_passes_entity??this._discovered.cleanPasses,l=c?this.hass.states[c]:void 0;return t&&o.length>0||i&&a||s&&l?B`
      <div class="section selects">
        ${t&&o.length>0?Ve(this.hass,"Fan speed",r??"",o.map(e=>({value:e,label:e})),e=>{e!==(r??"")&&this._setFanSpeed(e)}):G}
        ${i&&a?Ve(this.hass,"Water level",a.state,(a.attributes.options??[]).map(e=>({value:e,label:e})),e=>{e!==a.state&&this._selectOption(n,e)}):G}
        ${s&&l?Ve(this.hass,"Clean passes",l.state,(l.attributes.options??[]).map(e=>({value:e,label:e})),e=>{e!==l.state&&this._selectOption(c,e)}):G}
      </div>
    `:G}_renderRow(e){const t=void 0!==e.percent&&!Number.isNaN(e.percent);return B`
      <div
        class="info-row ${e.overdue?"overdue":""} ${e.entityId?"clickable":""}"
        @click=${e.entityId?()=>this._fireMoreInfo(e.entityId):void 0}
      >
        <ha-icon icon=${e.icon}></ha-icon>
        <span class="info-label">${e.title}</span>
        ${t?B`<span
              class="info-bar"
              style="--pct:${Math.max(0,Math.min(100,e.percent))}%; --color:${e.gaugeColor??"var(--primary-color)"}"
            ></span>`:G}
        <span class="info-value">${e.value}</span>
      </div>
    `}_renderBattery(){const e=this._config.battery_entity??this._discovered.battery;if(!e)return G;const t=this.hass.states[e];if(!t)return G;const i=Number(t.state),s=""!==t.state.trim()&&Number.isFinite(i);return B`
      <div class="section sensors">
        ${this._renderRow({icon:this._batteryIcon(i),title:this._shortTitle(t.attributes.friendly_name??"Battery"),value:s?`${i}%`:t.state,percent:s?i:void 0,gaugeColor:this._batteryColor(i),entityId:e})}
      </div>
    `}_batteryIcon(e){if(!Number.isFinite(e))return"mdi:battery-unknown";const t=10*Math.round(e/10);return t>=100?"mdi:battery":t<=0?"mdi:battery-outline":`mdi:battery-${t}`}_batteryColor(e){return Number.isFinite(e)?e<=20?"var(--error-color)":e<=50?"var(--warning-color)":"var(--success-color)":"var(--disabled-text-color)"}_renderMopStatus(){const e=this._config.mop_attached_entity??this._discovered.mopAttached;if(!e)return G;const t=this.hass.states[e];if(!t)return G;const i="unavailable"===t.state||"unknown"===t.state;return B`
      <div class="section sensors">
        ${this._renderRow({icon:t.attributes.icon??(i?"mdi:help-circle-outline":"on"===t.state?"mdi:water":"mdi:water-off"),title:this._shortTitle(t.attributes.friendly_name??"Mop Attached"),value:i?t.state.charAt(0).toUpperCase()+t.state.slice(1):"on"===t.state?"Attached":"Not attached",entityId:e})}
      </div>
    `}_renderSensors(){const e=this._config.sensors??this._discovered.sensors;if(!e||0===e.length)return G;const t=new Set(this._config.maintenance_sensors??this._discovered.maintenanceSensors),i=e.filter(e=>!t.has(e));return 0===i.length?G:B`<div class="section sensors">${i.map(e=>this._renderSensorRow(e))}</div>`}_renderSensorRow(e){const t=this.hass.states[e];if(!t)return G;const i=this._shortTitle(t.attributes.friendly_name??t.entity_id);if("error"===i.toLowerCase()&&"ok"===t.state.toLowerCase())return G;const s=t.attributes.unit_of_measurement??"",o=t.attributes.icon??"mdi:information-outline",r="%"===s?Number(t.state):void 0;return this._renderRow({icon:o,title:i,value:`${t.state}${s}`,percent:void 0===r||Number.isNaN(r)?void 0:r,overdue:!!t.attributes.overdue,entityId:e})}_renderMaintenance(){const e=[...new Set(this._config.maintenance_sensors??this._discovered.maintenanceSensors)];return e&&0!==e.length?B`
      <div class="section">
        <button class="maintenance-toggle" @click=${()=>this._maintenanceOpen=!this._maintenanceOpen}>
          <ha-icon icon="mdi:wrench"></ha-icon>
          <span>Maintenance</span>
          <ha-icon icon=${this._maintenanceOpen?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
        </button>
        ${this._maintenanceOpen?B`<div class="sensors">${e.map(e=>this._renderSensorRow(e))}</div>`:G}
      </div>
    `:G}_callVacuumService(e){this.hass.callService("vacuum",e,{entity_id:this._config.vacuum}).catch(t=>this._notifyServiceError(e,t))}_setFanSpeed(e){e&&this.hass.callService("vacuum","set_fan_speed",{entity_id:this._config.vacuum,fan_speed:e}).catch(e=>this._notifyServiceError("set fan speed",e))}_selectOption(e,t){t&&this.hass.callService("select","select_option",{entity_id:e,option:t}).catch(e=>this._notifyServiceError("set option",e))}_pressButton(e){this.hass.callService("button","press",{entity_id:e}).catch(e=>this._notifyServiceError("press button",e))}_fireMoreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_notifyServiceError(e,t){const i=t instanceof Error?t.message:String(t);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`Failed to ${e}: ${i}`},bubbles:!0,composed:!0}))}};qe.styles=n`
    :host {
      display: block;
      --vc-accent: var(--primary-color);
    }
    ha-card {
      padding: 14px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .warning {
      color: var(--error-color);
      padding: 16px;
    }
    .section {
      padding: 10px 0;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    .section:first-of-type {
      border-top: none;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 8px;
      cursor: pointer;
    }
    .header-icon {
      color: var(--vc-accent);
      --mdc-icon-size: 26px;
    }
    .header-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .name {
      font-size: 1.05em;
      font-weight: 600;
      letter-spacing: 0.01em;
      color: var(--primary-text-color);
    }
    .status {
      font-size: 0.85em;
      color: var(--secondary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .last-updated {
      font-size: 0.75em;
      color: var(--secondary-text-color);
      opacity: 0.7;
    }

    /* Pill buttons — icon + visible label, so nobody has to guess what a
       bare icon does. */
    .controls,
    .dock-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .pill {
      display: flex;
      align-items: center;
      gap: 6px;
      flex: 1 1 auto;
      justify-content: center;
      padding: 8px 10px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.82em;
      cursor: pointer;
      transition: border-color 0.15s ease, color 0.15s ease;
    }
    .pill:hover {
      border-color: var(--vc-accent);
      color: var(--vc-accent);
    }
    .pill ha-icon {
      --mdc-icon-size: 18px;
    }
    .pill.accent {
      border-color: var(--vc-accent);
      color: var(--vc-accent);
    }
    .pill.small {
      padding: 4px 10px;
      flex: 0 0 auto;
    }

    /* Map */
    .map-wrap {
      position: relative;
      width: 100%;
      overflow: hidden;
      border-radius: 8px;
    }
    .map-tools { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
    .remote-drive { display: flex; flex-wrap: wrap; gap: 6px; }
    .section-title { width: 100%; font-size: 0.82em; color: var(--secondary-text-color); }
    .remote-driving-badge { margin-left: 6px; color: var(--vc-accent); }
    .drive-pad { display: grid; grid-template: repeat(3, 38px) / repeat(3, 1fr); gap: 4px; width: 100%; }
    .drive-pad .pill { min-width: 0; padding: 4px; }
    .drive-up { grid-area: 1 / 2; }
    .drive-left { grid-area: 2 / 1; }
    .drive-stop { grid-area: 2 / 2; }
    .drive-right { grid-area: 2 / 3; }
    .drive-down { grid-area: 3 / 2; }
    .schedule-section { display: flex; flex-direction: column; gap: 6px; }
    .schedule-section .schedule-toggle { padding: 0; }
    .schedule-content { display: flex; flex-direction: column; gap: 6px; }
    .schedule-dnd { margin-left: auto; color: var(--warning-color); font-size: 0.78em; }
    .schedule-row { display: flex; align-items: center; gap: 4px; }
    .schedule-info { display: flex; flex: 1; flex-direction: column; min-width: 0; font-size: 0.82em; }
    .schedule-info span { color: var(--secondary-text-color); overflow-wrap: anywhere; }
    .schedule-warning { color: var(--error-color, #db4437) !important; }
    .schedule-add { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .schedule-add input { color: var(--primary-text-color); background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 6px; padding: 6px; font: inherit; }
    .schedule-days { display: flex; flex-wrap: wrap; gap: 3px; }
    .map-image {
      display: block;
      width: 100%;
      height: auto;
      cursor: pointer;
    }
    .map-overlay {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    .map-hint {
      margin-top: 6px;
      font-size: 0.78em;
      color: var(--secondary-text-color);
      line-height: 1.4;
    }
    .map-hint code {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      border-radius: 4px;
      padding: 0 4px;
    }
    .room-shape {
      transition: fill 0.15s ease, stroke 0.15s ease, stroke-width 0.15s ease;
    }
    .room-shape.selected {
      filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.45));
    }
    .badge-circle {
      fill: var(--vc-accent);
      stroke: var(--card-background-color, #fff);
      stroke-width: 2;
    }
    .badge-text {
      fill: #fff;
      font-size: 15px;
      font-weight: 700;
      font-family: inherit;
    }
    /* Experimental (see VacuumCardConfig.show_trace). */
    .vacuum-trace {
      stroke: var(--vc-accent);
      stroke-opacity: 0.85;
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
      pointer-events: none;
    }
    /* Solid (fully opaque) fills — the furniture_opacity config option
       already controls transparency via the whole .furniture-layer group's
       own opacity attribute (see _renderFurniture()), so a baked-in alpha
       here as well would cap furniture out at that alpha even with
       furniture_opacity at 100 and make "fully opaque" unreachable. Colors
       come from CSS custom properties set on .furniture-layer itself (see
       _renderFurniture()) so furniture_color can pick a whole palette
       without touching these rules — the hex values here are just the
       brown-palette fallback for older configs with no style attribute. */
    .furniture-item .furn-body {
      fill: var(--furn-fill, #bcaaa4);
      stroke: var(--furn-stroke, #6d4c41);
      stroke-width: 2;
    }
    .furniture-item .furn-detail {
      fill: var(--furn-detail, #8d6e63);
      stroke: none;
    }
    .furniture-item .furn-line {
      stroke: var(--furn-line, #4e342e);
      stroke-width: 1.5;
    }
    .furniture-item .furn-plant {
      fill: #81c784;
      stroke: #2e7d32;
    }
    .selected-rooms-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      justify-content: space-between;
      font-size: 0.85em;
      color: var(--secondary-text-color);
      margin-top: 8px;
    }

    /* Dreame's room chip list — see _renderDreameRoomChips(). */
    .room-presets,
    .dreame-rooms {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .chip {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.82em;
      cursor: pointer;
      transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
    }
    .room-presets { margin-top: 8px; }
    .chip ha-icon {
      --mdc-icon-size: 16px;
    }
    .chip.selected {
      border-color: var(--vc-accent);
      background: var(--vc-accent);
      color: var(--text-primary-color, #fff);
    }

    /* Selects */
    .selects {
      display: flex;
      gap: 8px;
    }
    .selects ha-form {
      flex: 1;
      min-width: 100px;
    }

    /* Info rows: icon, label, thin glow gauge, monospace value — flat, not
       boxed, so a list of sensors reads as one compact panel. */
    .sensors {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .info-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85em;
    }
    .info-row.clickable {
      cursor: pointer;
    }
    .info-row ha-icon {
      --mdc-icon-size: 18px;
      color: var(--secondary-text-color);
      flex: 0 0 auto;
    }
    .info-label {
      color: var(--secondary-text-color);
      flex: 0 1 auto;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .info-bar {
      flex: 1 1 auto;
      height: 4px;
      min-width: 24px;
      border-radius: 2px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.2));
      position: relative;
      overflow: hidden;
    }
    .info-bar::after {
      content: "";
      position: absolute;
      inset: 0;
      width: var(--pct, 0%);
      background: var(--color, var(--vc-accent));
      border-radius: 2px;
      box-shadow: 0 0 6px 0 var(--color, var(--vc-accent));
    }
    .info-value {
      flex: 0 0 auto;
      font-family: "Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      color: var(--primary-text-color);
      min-width: 2.5em;
      text-align: right;
    }
    .info-row.overdue .info-value {
      color: var(--error-color);
      font-weight: 600;
    }

    .maintenance-toggle {
      display: flex;
      align-items: center;
      gap: 6px;
      background: none;
      border: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 0.85em;
      cursor: pointer;
      padding: 0 0 8px;
      width: 100%;
    }
    .maintenance-toggle ha-icon:last-child {
      margin-left: auto;
    }
  `,e([me({attribute:!1})],qe.prototype,"hass",void 0),e([_e()],qe.prototype,"_config",void 0),e([_e()],qe.prototype,"_discovered",void 0),e([_e()],qe.prototype,"_selectedRoomIds",void 0),e([_e()],qe.prototype,"_selectedDreameSegmentIds",void 0),e([_e()],qe.prototype,"_maintenanceOpen",void 0),e([_e()],qe.prototype,"_schedulesOpen",void 0),e([_e()],qe.prototype,"_busy",void 0),e([_e()],qe.prototype,"_trace",void 0),e([_e()],qe.prototype,"_remoteDriving",void 0),e([_e()],qe.prototype,"_showLastCleanMap",void 0),e([_e()],qe.prototype,"_mapMode",void 0),e([_e()],qe.prototype,"_newScheduleTime",void 0),e([_e()],qe.prototype,"_newScheduleDays",void 0),e([_e()],qe.prototype,"_editingScheduleId",void 0),e([fe("img.map-image")],qe.prototype,"_mapImg",void 0),qe=e([de("vacuum-card-adv")],qe);export{qe as VacuumCardAdv};
