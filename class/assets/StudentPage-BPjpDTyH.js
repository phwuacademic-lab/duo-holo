var ko=Object.defineProperty;var Ro=(n,e,t)=>e in n?ko(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Y=(n,e,t)=>Ro(n,typeof e!="symbol"?e+"":e,t);import{j as f}from"./index-DU-Vci2_.js";import{r as E,c as qi}from"./createLucideIcon-DCSGWyyO.js";import{U as Ao,T as Do,p as $s,q as Po,b as Hs,c as lt,O as Vs,a as Oo,C as Mo,M as Lo,X as Fo,d as jo}from"./tones-DwoNMFTY.js";const Wo=()=>{};var qs={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zi={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _=function(n,e){if(!n)throw nt(e)},nt=function(n){return new Error("Firebase Database ("+zi.SDK_VERSION+") INTERNAL ASSERT FAILED: "+n)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gi=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Bo=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const i=n[t++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=n[t++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=n[t++],o=n[t++],a=n[t++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=n[t++],o=n[t++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},as={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<n.length;i+=3){const r=n[i],o=i+1<n.length,a=o?n[i+1]:0,l=i+2<n.length,c=l?n[i+2]:0,u=r>>2,h=(r&3)<<4|a>>4;let d=(a&15)<<2|c>>6,p=c&63;l||(p=64,o||(d=64)),s.push(t[u],t[h],t[d],t[p])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Gi(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Bo(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<n.length;){const r=t[n.charAt(i++)],a=i<n.length?t[n.charAt(i)]:0;++i;const c=i<n.length?t[n.charAt(i)]:64;++i;const h=i<n.length?t[n.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new Uo;const d=r<<2|a>>4;if(s.push(d),c!==64){const p=a<<4&240|c>>2;if(s.push(p),h!==64){const m=c<<6&192|h;s.push(m)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Uo extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Qi=function(n){const e=Gi(n);return as.encodeByteArray(e,!0)},Vt=function(n){return Qi(n).replace(/\./g,"")},Wn=function(n){try{return as.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $o(n){return Yi(void 0,n)}function Yi(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!Ho(t)||(n[t]=Yi(n[t],e[t]));return n}function Ho(n){return n!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vo(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qo=()=>Vo().__FIREBASE_DEFAULTS__,zo=()=>{if(typeof process>"u"||typeof qs>"u")return;const n=qs.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Go=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Qo=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,zs=new Set;function En(n){zs.has(n)||(zs.add(n),console.warn(`[@firebase/util] ${n}`))}function Yo(n){if(typeof n!="string")return!1;const e=Qo.exec(n);if(!e)return!1;const t=Number(e[1]);return t>=1&&t<=65535}function Ko(n){var t;if(!n||typeof n!="object"||Array.isArray(n))return;const e=n;if("forceEnvironment"in e&&(En("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(t=document.location)==null?void 0:t.hostname;if(!s||!Go.test(s))En(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const i of Object.keys(e.emulatorHosts)){const r=e.emulatorHosts[i];Yo(r)||(En(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const Xo=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Wn(n[1]);return e?Ko(JSON.parse(e)):void 0},Ki=()=>{try{return Wo()||qo()||zo()||Xo()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Jo=n=>{var e,t;return(t=(e=Ki())==null?void 0:e.emulatorHosts)==null?void 0:t[n]},Zo=n=>{const e=Jo(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Xi=()=>{var n;return(n=Ki())==null?void 0:n.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _e{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ea(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",i=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Vt(JSON.stringify(t)),Vt(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ta(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ji(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ta())}function na(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function sa(){return zi.NODE_ADMIN===!0}function ia(){try{return typeof indexedDB=="object"}catch{return!1}}function ra(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oa="FirebaseError";class At extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=oa,Object.setPrototypeOf(this,At.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Zi.prototype.create)}}class Zi{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?aa(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new At(i,a,s)}}function aa(n,e){try{let t=0,s="";for(;t<n.length;){const i=n.indexOf("{$",t);if(i===-1){s+=n.substring(t);break}const r=n.indexOf("}",i+2);if(r===-1){s+=n.substring(t);break}const o=n.substring(i+2,r),a=e[o];s+=n.substring(t,i)+(a!=null?String(a):`<${o}?>`),t=r+1}return s}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ct(n){return JSON.parse(n)}function H(n){return JSON.stringify(n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er=function(n){let e={},t={},s={},i="";try{const r=n.split(".");e=Ct(Wn(r[0])||""),t=Ct(Wn(r[1])||""),i=r[2],s=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:s,signature:i}},la=function(n){const e=er(n),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},ca=function(n){const e=er(n).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pe(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function Ye(n,e){if(Object.prototype.hasOwnProperty.call(n,e))return n[e]}function Bn(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function qt(n,e,t){const s={};for(const i in n)Object.prototype.hasOwnProperty.call(n,i)&&(s[i]=e.call(t,n[i],i,n));return s}function zt(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const i of t){if(!s.includes(i))return!1;const r=n[i],o=e[i];if(Gs(r)&&Gs(o)){if(!zt(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!t.includes(i))return!1;return!0}function Gs(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ha(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ua{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let h=0;h<16;h++)s[h]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let h=16;h<80;h++){const d=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(d<<1|d>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,u;for(let h=0;h<80;h++){h<40?h<20?(c=a^r&(o^a),u=1518500249):(c=r^o^a,u=1859775393):h<60?(c=r&o|a&(r|o),u=2400959708):(c=r^o^a,u=3395469782);const d=(i<<5|i>>>27)+c+l+u+s[h]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=d}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);const s=t-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<t;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<t;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<t;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=t}digest(){const e=[];let t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=t&255,t/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function Ke(n,e){return`${n} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const da=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,_(s<n.length,"Surrogate pair missing trail surrogate.");const o=n.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):i<65536?(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},cn=function(n){let e=0;for(let t=0;t<n.length;t++){const s=n.charCodeAt(t);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,t++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Se(n){return n&&n._delegate?n._delegate:n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function fa(n){return(await fetch(n,{credentials:"include"})).ok}class wt{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Me="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _a{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new _e;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ma(e))try{this.getOrInitializeService({instanceIdentifier:Me})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=Me){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Me){return this.instances.has(e)}getOptions(e=Me){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,t){const s=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const i of s)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:pa(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Me){return this.component?this.component.multipleInstances?e:Me:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function pa(n){return n===Me?void 0:n}function ma(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ga{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new _a(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qs;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(Qs||(Qs={}));var Ys;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(Ys||(Ys={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(M||(M={}));const ya={debug:M.DEBUG,verbose:M.VERBOSE,info:M.INFO,warn:M.WARN,error:M.ERROR,silent:M.SILENT},va=M.INFO,Ca={[M.DEBUG]:"log",[M.VERBOSE]:"log",[M.INFO]:"info",[M.WARN]:"warn",[M.ERROR]:"error"},wa=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),i=Ca[e];if(i)console[i](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class nr{constructor(e){this.name=e,this._logLevel=va,this._logHandler=wa,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in M))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?ya[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,M.DEBUG,...e),this._logHandler(this,M.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,M.VERBOSE,...e),this._logHandler(this,M.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,M.INFO,...e),this._logHandler(this,M.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,M.WARN,...e),this._logHandler(this,M.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,M.ERROR,...e),this._logHandler(this,M.ERROR,...e)}}const ba=(n,e)=>e.some(t=>n instanceof t);let Ks,Xs;function Ea(){return Ks||(Ks=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Sa(){return Xs||(Xs=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const sr=new WeakMap,Un=new WeakMap,ir=new WeakMap,Sn=new WeakMap,ls=new WeakMap;function Ia(n){const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("success",r),n.removeEventListener("error",o)},r=()=>{t(Te(n.result)),i()},o=()=>{s(n.error),i()};n.addEventListener("success",r),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&sr.set(t,n)}).catch(()=>{}),ls.set(e,n),e}function xa(n){if(Un.has(n))return;const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",o),n.removeEventListener("abort",o)},r=()=>{t(),i()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",r),n.addEventListener("error",o),n.addEventListener("abort",o)});Un.set(n,e)}let $n={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Un.get(n);if(e==="objectStoreNames")return n.objectStoreNames||ir.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Te(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Ta(n){$n=n($n)}function Na(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(In(this),e,...t);return ir.set(s,e.sort?e.sort():[e]),Te(s)}:Sa().includes(n)?function(...e){return n.apply(In(this),e),Te(sr.get(this))}:function(...e){return Te(n.apply(In(this),e))}}function ka(n){return typeof n=="function"?Na(n):(n instanceof IDBTransaction&&xa(n),ba(n,Ea())?new Proxy(n,$n):n)}function Te(n){if(n instanceof IDBRequest)return Ia(n);if(Sn.has(n))return Sn.get(n);const e=ka(n);return e!==n&&(Sn.set(n,e),ls.set(e,n)),e}const In=n=>ls.get(n);function Ra(n,e,{blocked:t,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(n,e),a=Te(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Te(o.result),l.oldVersion,l.newVersion,Te(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const Aa=["get","getKey","getAll","getAllKeys","count"],Da=["put","add","delete","clear"],xn=new Map;function Js(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(xn.get(e))return xn.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,i=Da.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Aa.includes(t)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[t](...a),i&&l.done]))[0]};return xn.set(e,r),r}Ta(n=>({...n,get:(e,t,s)=>Js(e,t)||n.get(e,t,s),has:(e,t)=>!!Js(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pa{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Oa(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Oa(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Hn="@firebase/app",Zs="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const be=new nr("@firebase/app"),Ma="@firebase/app-compat",La="@firebase/analytics-compat",Fa="@firebase/analytics",ja="@firebase/app-check-compat",Wa="@firebase/app-check",Ba="@firebase/auth",Ua="@firebase/auth-compat",$a="@firebase/crashlytics",Ha="@firebase/database",Va="@firebase/data-connect",qa="@firebase/database-compat",za="@firebase/functions",Ga="@firebase/functions-compat",Qa="@firebase/installations",Ya="@firebase/installations-compat",Ka="@firebase/messaging",Xa="@firebase/messaging-compat",Ja="@firebase/performance",Za="@firebase/performance-compat",el="@firebase/remote-config",tl="@firebase/remote-config-compat",nl="@firebase/storage",sl="@firebase/storage-compat",il="@firebase/firestore",rl="@firebase/ai",ol="@firebase/firestore-compat",al="firebase",ll="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vn="[DEFAULT]",cl={[Hn]:"fire-core",[Ma]:"fire-core-compat",[Fa]:"fire-analytics",[La]:"fire-analytics-compat",[Wa]:"fire-app-check",[ja]:"fire-app-check-compat",[Ba]:"fire-auth",[Ua]:"fire-auth-compat",[$a]:"fire-cls",[Ha]:"fire-rtdb",[Va]:"fire-data-connect",[qa]:"fire-rtdb-compat",[za]:"fire-fn",[Ga]:"fire-fn-compat",[Qa]:"fire-iid",[Ya]:"fire-iid-compat",[Ka]:"fire-fcm",[Xa]:"fire-fcm-compat",[Ja]:"fire-perf",[Za]:"fire-perf-compat",[el]:"fire-rc",[tl]:"fire-rc-compat",[nl]:"fire-gcs",[sl]:"fire-gcs-compat",[il]:"fire-fst",[ol]:"fire-fst-compat",[rl]:"fire-vertex","fire-js":"fire-js",[al]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gt=new Map,hl=new Map,qn=new Map;function ei(n,e){try{n.container.addComponent(e)}catch(t){be.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Qt(n){const e=n.name;if(qn.has(e))return be.debug(`There were multiple attempts to register component ${e}.`),!1;qn.set(e,n);for(const t of Gt.values())ei(t,n);for(const t of hl.values())ei(t,n);return!0}function ul(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function dl(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fl={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ve=new Zi("app","Firebase",fl);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _l{constructor(e,t,s){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new wt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ve.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pl=ll;function rr(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s={name:Vn,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw ve.create("bad-app-name",{appName:String(i)});if(t||(t=Xi()),!t)throw ve.create("no-options");const r=Gt.get(i);if(r)if(zt(t,r.options)){if(zt(s,r.config))return r;throw ve.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw ve.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(t)});const o=new ga(i);for(const l of qn.values())o.addComponent(l);const a=new _l(t,s,o);return Gt.set(i,a),a}function ml(n=Vn){const e=Gt.get(n);if(!e&&n===Vn&&Xi())return rr();if(!e)throw ve.create("no-app",{appName:n});return e}function _t(n,e,t){let s=cl[n]??n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),be.warn(o.join(" "));return}Qt(new wt(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gl="firebase-heartbeat-database",yl=1,bt="firebase-heartbeat-store";let Tn=null;function or(){return Tn||(Tn=Ra(gl,yl,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(bt)}catch(t){console.warn(t)}}}}).catch(n=>{throw ve.create("idb-open",{originalErrorMessage:n.message})})),Tn}async function vl(n){try{const t=(await or()).transaction(bt),s=await t.objectStore(bt).get(ar(n));return await t.done,s}catch(e){if(e instanceof At)be.warn(e.message);else{const t=ve.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});be.warn(t.message)}}}async function ti(n,e){try{const s=(await or()).transaction(bt,"readwrite");await s.objectStore(bt).put(e,ar(n)),await s.done}catch(t){if(t instanceof At)be.warn(t.message);else{const s=ve.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});be.warn(s.message)}}}function ar(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cl=1024,wl=30;class bl{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Sl(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=ni();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>wl){const o=Il(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){be.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=ni(),{heartbeatsToSend:s,unsentEntries:i}=El(this._heartbeatsCache.heartbeats),r=Vt(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(t){return be.warn(t),""}}}function ni(){return new Date().toISOString().substring(0,10)}function El(n,e=Cl){const t=[];let s=n.slice();for(const i of n){const r=t.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),si(t)>e){r.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),si(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class Sl{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ia()?ra().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await vl(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return ti(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return ti(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function si(n){return Vt(JSON.stringify({version:2,heartbeats:n})).length}function Il(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xl(n){Qt(new wt("platform-logger",e=>new Pa(e),"PRIVATE")),Qt(new wt("heartbeat",e=>new bl(e),"PRIVATE")),_t(Hn,Zs,n),_t(Hn,Zs,"esm2020"),_t("fire-js","")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xl("");var ii={};const ri="@firebase/database",oi="1.1.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let lr="";function Tl(n){lr=n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nl{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),H(t))}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:Ct(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return pe(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cr=function(n){try{if(typeof window<"u"&&typeof window[n]<"u"){const e=window[n];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new Nl(e)}}catch{}return new kl},Fe=cr("localStorage"),Rl=cr("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ge=new nr("@firebase/database"),Al=(function(){let n=1;return function(){return n++}})(),hr=function(n){const e=da(n),t=new ua;t.update(e);const s=t.digest();return as.encodeByteArray(s)},Dt=function(...n){let e="";for(let t=0;t<n.length;t++){const s=n[t];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=Dt.apply(null,s):typeof s=="object"?e+=H(s):e+=s,e+=" "}return e};let pt=null,ai=!0;const Dl=function(n,e){_(!0,"Can't turn on custom loggers persistently."),Ge.logLevel=M.VERBOSE,pt=Ge.log.bind(Ge)},G=function(...n){if(ai===!0&&(ai=!1,pt===null&&Rl.get("logging_enabled")===!0&&Dl()),pt){const e=Dt.apply(null,n);pt(e)}},Pt=function(n){return function(...e){G(n,...e)}},zn=function(...n){const e="FIREBASE INTERNAL ERROR: "+Dt(...n);Ge.error(e)},Ee=function(...n){const e=`FIREBASE FATAL ERROR: ${Dt(...n)}`;throw Ge.error(e),new Error(e)},J=function(...n){const e="FIREBASE WARNING: "+Dt(...n);Ge.warn(e)},Pl=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&J("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},hn=function(n){return typeof n=="number"&&(n!==n||n===Number.POSITIVE_INFINITY||n===Number.NEGATIVE_INFINITY)},Ol=function(n){if(document.readyState==="complete")n();else{let e=!1;const t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,n())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},Xe="[MIN_NAME]",je="[MAX_NAME]",Ue=function(n,e){if(n===e)return 0;if(n===Xe||e===je)return-1;if(e===Xe||n===je)return 1;{const t=li(n),s=li(e);return t!==null?s!==null?t-s===0?n.length-e.length:t-s:-1:s!==null?1:n<e?-1:1}},Ml=function(n,e){return n===e?0:n<e?-1:1},ct=function(n,e){if(e&&n in e)return e[n];throw new Error("Missing required key ("+n+") in object: "+H(e))},cs=function(n){if(typeof n!="object"||n===null)return H(n);const e=[];for(const s in n)e.push(s);e.sort();let t="{";for(let s=0;s<e.length;s++)s!==0&&(t+=","),t+=H(e[s]),t+=":",t+=cs(n[e[s]]);return t+="}",t},ur=function(n,e){const t=n.length;if(t<=e)return[n];const s=[];for(let i=0;i<t;i+=e)i+e>t?s.push(n.substring(i,t)):s.push(n.substring(i,i+e));return s};function Q(n,e){for(const t in n)n.hasOwnProperty(t)&&e(t,n[t])}const dr=function(n){_(!hn(n),"Invalid JSON number");const e=11,t=52,s=(1<<e-1)-1;let i,r,o,a,l;n===0?(r=0,o=0,i=1/n===-1/0?1:0):(i=n<0,n=Math.abs(n),n>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(n)/Math.LN2),s),r=a+s,o=Math.round(n*Math.pow(2,t-a)-Math.pow(2,t))):(r=0,o=Math.round(n/Math.pow(2,1-s-t))));const c=[];for(l=t;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const u=c.join("");let h="";for(l=0;l<64;l+=8){let d=parseInt(u.substr(l,8),2).toString(16);d.length===1&&(d="0"+d),h=h+d}return h.toLowerCase()},Ll=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},Fl=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},jl=new RegExp("^-?(0*)\\d{1,10}$"),Wl=-2147483648,Bl=2147483647,li=function(n){if(jl.test(n)){const e=Number(n);if(e>=Wl&&e<=Bl)return e}return null},st=function(n){try{n()}catch(e){setTimeout(()=>{const t=e.stack||"";throw J("Exception was thrown by user callback.",t),e},Math.floor(0))}},Ul=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},mt=function(n,e){const t=setTimeout(n,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $l{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,dl(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t==null?void 0:t.getImmediate({optional:!0}),this.appCheck||t==null||t.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){var t;(t=this.appCheckProvider)==null||t.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){J(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hl{constructor(e,t,s){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(G("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',J(e)}}class Ht{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Ht.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hs="5",fr="v",_r="s",pr="r",mr="f",gr=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,yr="ls",vr="p",Gn="ac",Cr="websocket",wr="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class br{constructor(e,t,s,i,r=!1,o="",a=!1,l=!1,c=null){this.secure=t,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=Fe.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&Fe.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}}function Vl(n){return n.host!==n.internalHost||n.isCustomHost()||n.includeNamespaceInQueryParams}function Er(n,e,t){_(typeof e=="string","typeof type must == string"),_(typeof t=="object","typeof params must == object");let s;if(e===Cr)s=(n.secure?"wss://":"ws://")+n.internalHost+"/.ws?";else if(e===wr)s=(n.secure?"https://":"http://")+n.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);Vl(n)&&(t.ns=n.namespace);const i=[];return Q(t,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ql{constructor(){this.counters_={}}incrementCounter(e,t=1){pe(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return $o(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nn={},kn={};function us(n){const e=n.toString();return Nn[e]||(Nn[e]=new ql),Nn[e]}function zl(n,e){const t=n.toString();return kn[t]||(kn[t]=e()),kn[t]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gl{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&st(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ci="start",Ql="close",Yl="pLPCommand",Kl="pRTLPCB",Sr="id",Ir="pw",xr="ser",Xl="cb",Jl="seg",Zl="ts",ec="d",tc="dframe",Tr=1870,Nr=30,nc=Tr-Nr,sc=25e3,ic=3e4;class ze{constructor(e,t,s,i,r,o,a){this.connId=e,this.repoInfo=t,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=Pt(e),this.stats_=us(t),this.urlFn=l=>(this.appCheckToken&&(l[Gn]=this.appCheckToken),Er(t,wr,l))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new Gl(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(ic)),Ol(()=>{if(this.isClosed_)return;this.scriptTagHolder=new ds((...r)=>{const[o,a,l,c,u]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===ci)this.id=a,this.password=l;else if(o===Ql)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[ci]="t",s[xr]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[Xl]=this.scriptTagHolder.uniqueCallbackIdentifier),s[fr]=hs,this.transportSessionId&&(s[_r]=this.transportSessionId),this.lastSessionId&&(s[yr]=this.lastSessionId),this.applicationId&&(s[vr]=this.applicationId),this.appCheckToken&&(s[Gn]=this.appCheckToken),typeof location<"u"&&location.hostname&&gr.test(location.hostname)&&(s[pr]=mr);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){ze.forceAllow_=!0}static forceDisallow(){ze.forceDisallow_=!0}static isAvailable(){return ze.forceAllow_?!0:!ze.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!Ll()&&!Fl()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const t=H(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=Qi(t),i=ur(s,nc);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const s={};s[tc]="t",s[Sr]=e,s[Ir]=t,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const t=H(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}}class ds{constructor(e,t,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=Al(),window[Yl+this.uniqueCallbackIdentifier]=e,window[Kl+this.uniqueCallbackIdentifier]=t,this.myIFrame=ds.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){G("frame writing exception"),a.stack&&G(a.stack),G(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||G("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Sr]=this.myID,e[Ir]=this.myPW,e[xr]=this.currentSerial;let t=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Nr+s.length<=Tr;){const o=this.pendingSegs.shift();s=s+"&"+Jl+i+"="+o.seg+"&"+Zl+i+"="+o.ts+"&"+ec+i+"="+o.d,i++}return t=t+s,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,s){this.pendingSegs.push({seg:e,ts:t,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);const s=()=>{this.outstandingRequests.delete(t),this.newRequest_()},i=setTimeout(s,Math.floor(sc)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,t){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),t())},s.onerror=()=>{G("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rc=16384,oc=45e3;let Yt=null;typeof MozWebSocket<"u"?Yt=MozWebSocket:typeof WebSocket<"u"&&(Yt=WebSocket);class he{constructor(e,t,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=Pt(this.connId),this.stats_=us(t),this.connURL=he.connectionURL_(t,o,a,i,s),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,s,i,r){const o={};return o[fr]=hs,typeof location<"u"&&location.hostname&&gr.test(location.hostname)&&(o[pr]=mr),t&&(o[_r]=t),s&&(o[yr]=s),i&&(o[Gn]=i),r&&(o[vr]=r),Er(e,Cr,o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,Fe.set("previous_websocket_failure",!0);try{let s;sa(),this.mySock=new Yt(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){he.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(t);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&Yt!==null&&!he.forceDisallow_}static previouslyFailed(){return Fe.isInMemoryStorage||Fe.get("previous_websocket_failure")===!0}markConnectionHealthy(){Fe.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const t=this.frames.join("");this.frames=null;const s=Ct(t);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(_(this.frames===null,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{const s=this.extractFrameCount_(t);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const t=H(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=ur(t,rc);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(oc))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}he.responsesRequiredToBeHealthy=2;he.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Et{static get ALL_TRANSPORTS(){return[ze,he]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const t=he&&he.isAvailable();let s=t&&!he.previouslyFailed();if(e.webSocketOnly&&(t||J("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[he];else{const i=this.transports_=[];for(const r of Et.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);Et.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Et.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ac=6e4,lc=5e3,cc=10*1024,hc=100*1024,Rn="t",hi="d",uc="s",ui="r",dc="e",di="o",fi="a",_i="n",pi="p",fc="h";class _c{constructor(e,t,s,i,r,o,a,l,c,u){this.id=e,this.repoInfo_=t,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=u,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=Pt("c:"+this.id+":"),this.transportManager_=new Et(t),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=mt(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>hc?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>cc?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Rn in e){const t=e[Rn];t===fi?this.upgradeIfSecondaryHealthy_():t===ui?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===di&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const t=ct("t",e),s=ct("d",e);if(t==="c")this.onSecondaryControl_(s);else if(t==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:pi,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:fi,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:_i,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const t=ct("t",e),s=ct("d",e);t==="c"?this.onControl_(s):t==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const t=ct(Rn,e);if(hi in e){const s=e[hi];if(t===fc){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(t===_i){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===uc?this.onConnectionShutdown_(s):t===ui?this.onReset_(s):t===dc?zn("Server Error: "+s):t===di?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):zn("Unknown control packet command: "+t)}}onHandshake_(e){const t=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),hs!==s&&J("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,s),mt(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(ac))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):mt(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(lc))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:pi,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(Fe.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{put(e,t,s,i){}merge(e,t,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,s){}onDisconnectMerge(e,t,s){}onDisconnectCancel(e,t){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rr{constructor(e){this.allowedEvents_=e,this.listeners_={},_(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,t)}}on(e,t,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:s});const i=this.getInitialEvent(e);i&&t.apply(s,i)}off(e,t,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===t&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){_(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kt extends Rr{static getInstance(){return new Kt}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Ji()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return _(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mi=32,gi=768;class D{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}}function A(){return new D("")}function I(n){return n.pieceNum_>=n.pieces_.length?null:n.pieces_[n.pieceNum_]}function Re(n){return n.pieces_.length-n.pieceNum_}function P(n){let e=n.pieceNum_;return e<n.pieces_.length&&e++,new D(n.pieces_,e)}function fs(n){return n.pieceNum_<n.pieces_.length?n.pieces_[n.pieces_.length-1]:null}function pc(n){let e="";for(let t=n.pieceNum_;t<n.pieces_.length;t++)n.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(n.pieces_[t])));return e||"/"}function St(n,e=0){return n.pieces_.slice(n.pieceNum_+e)}function Ar(n){if(n.pieceNum_>=n.pieces_.length)return null;const e=[];for(let t=n.pieceNum_;t<n.pieces_.length-1;t++)e.push(n.pieces_[t]);return new D(e,0)}function F(n,e){const t=[];for(let s=n.pieceNum_;s<n.pieces_.length;s++)t.push(n.pieces_[s]);if(e instanceof D)for(let s=e.pieceNum_;s<e.pieces_.length;s++)t.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&t.push(s[i])}return new D(t,0)}function T(n){return n.pieceNum_>=n.pieces_.length}function X(n,e){const t=I(n),s=I(e);if(t===null)return e;if(t===s)return X(P(n),P(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+n+")")}function mc(n,e){const t=St(n,0),s=St(e,0);for(let i=0;i<t.length&&i<s.length;i++){const r=Ue(t[i],s[i]);if(r!==0)return r}return t.length===s.length?0:t.length<s.length?-1:1}function _s(n,e){if(Re(n)!==Re(e))return!1;for(let t=n.pieceNum_,s=e.pieceNum_;t<=n.pieces_.length;t++,s++)if(n.pieces_[t]!==e.pieces_[s])return!1;return!0}function re(n,e){let t=n.pieceNum_,s=e.pieceNum_;if(Re(n)>Re(e))return!1;for(;t<n.pieces_.length;){if(n.pieces_[t]!==e.pieces_[s])return!1;++t,++s}return!0}class gc{constructor(e,t){this.errorPrefix_=t,this.parts_=St(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=cn(this.parts_[s]);Dr(this)}}function yc(n,e){n.parts_.length>0&&(n.byteLength_+=1),n.parts_.push(e),n.byteLength_+=cn(e),Dr(n)}function vc(n){const e=n.parts_.pop();n.byteLength_-=cn(e),n.parts_.length>0&&(n.byteLength_-=1)}function Dr(n){if(n.byteLength_>gi)throw new Error(n.errorPrefix_+"has a key path longer than "+gi+" bytes ("+n.byteLength_+").");if(n.parts_.length>mi)throw new Error(n.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+mi+") or object contains a cycle "+Le(n))}function Le(n){return n.parts_.length===0?"":"in property '"+n.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ps extends Rr{static getInstance(){return new ps}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return _(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ht=1e3,Cc=300*1e3,yi=30*1e3,wc=1.3,bc=3e4,Ec="server_kill",vi=3;class we extends kr{constructor(e,t,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=we.nextPersistentConnectionId_++,this.log_=Pt("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=ht,this.maxReconnectDelay_=Cc,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");ps.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Kt.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,s){const i=++this.requestNumber_,r={r:i,a:e,b:t};this.log_(H(r)),_(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const t=new _e,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?t.resolve(a):t.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),_(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),_(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:t,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(s)})}sendListen_(e){const t=e.query,s=t._path.toString(),i=t._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=t._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,c=a.s;we.warnOnListenWarnings_(l,t),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&pe(e,"w")){const s=Ye(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+t._queryParams.getIndex().toString()+'"',r=t._path.toString();J(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||ca(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=yi)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=la(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(t,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const t=e.s,s=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,s)})}unlisten(e,t){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),_(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,t)}sendUnlisten_(e,t,s,i){this.log_("Unlisten on "+e+" for "+t);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:s})}onDisconnectMerge(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:s})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,s,i){const r={p:t,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,t,s,i){this.putInternal("p",e,t,s,i)}merge(e,t,s,i){this.putInternal("m",e,t,s,i)}putInternal(e,t,s,i,r){this.initConnection_();const o={p:t,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+t)}sendPut_(e){const t=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,s,r=>{this.log_(t+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+H(e));const t=e.r,s=this.requestCBHash_[t];s&&(delete this.requestCBHash_[t],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):zn("Unrecognized action received from server: "+H(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){_(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=ht,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=ht,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>bc&&(this.reconnectDelay_=ht),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*wc)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+we.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},c=function(h){_(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:c};const u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,d]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?G("getToken() completed but was canceled"):(G("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=d&&d.token,a=new _c(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,s,p=>{J(p+" ("+this.repoInfo_.toString()+")"),this.interrupt(Ec)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&J(h),l())}}}interrupt(e){G("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){G("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Bn(this.interruptReasons_)&&(this.reconnectDelay_=ht,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let s;t?s=t.map(r=>cs(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,t){const s=new D(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(t),r.delete(t),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,t){G("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=vi&&(this.reconnectDelay_=yi,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){G("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=vi&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let t="js";e["sdk."+t+"."+lr.replace(/\./g,"-")]=1,Ji()?e["framework.cordova"]=1:na()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Kt.getInstance().currentlyOnline();return Bn(this.interruptReasons_)&&e}}we.nextPersistentConnectionId_=0;we.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new N(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class un{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const s=new N(Xe,e),i=new N(Xe,t);return this.compare(s,i)!==0}minPost(){return N.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ut;class Pr extends un{static get __EMPTY_NODE(){return Ut}static set __EMPTY_NODE(e){Ut=e}compare(e,t){return Ue(e.name,t.name)}isDefinedOn(e){throw nt("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return N.MIN}maxPost(){return new N(je,Ut)}makePost(e,t){return _(typeof e=="string","KeyIndex indexValue must always be a string."),new N(e,Ut)}toString(){return".key"}}const Qe=new Pr;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $t{constructor(e,t,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?s(e.key,t):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class z{constructor(e,t,s,i,r){this.key=e,this.value=t,this.color=s??z.RED,this.left=i??ee.EMPTY_NODE,this.right=r??ee.EMPTY_NODE}copy(e,t,s,i,r){return new z(e??this.key,t??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,t,s),null):r===0?i=i.copy(null,t,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,t,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return ee.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let s,i;if(s=this,t(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),t(e,s.key)===0){if(s.right.isEmpty())return ee.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,z.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,z.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}z.RED=!0;z.BLACK=!1;class Sc{copy(e,t,s,i,r){return this}insert(e,t,s){return new z(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class ee{constructor(e,t=ee.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new ee(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,z.BLACK,null,null))}remove(e){return new ee(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,z.BLACK,null,null))}get(e){let t,s=this.root_;for(;!s.isEmpty();){if(t=this.comparator_(e,s.key),t===0)return s.value;t<0?s=s.left:t>0&&(s=s.right)}return null}getPredecessorKey(e){let t,s=this.root_,i=null;for(;!s.isEmpty();)if(t=this.comparator_(e,s.key),t===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else t<0?s=s.left:t>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new $t(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new $t(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new $t(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new $t(this.root_,null,this.comparator_,!0,e)}}ee.EMPTY_NODE=new Sc;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ic(n,e){return Ue(n.name,e.name)}function ms(n,e){return Ue(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Qn;function xc(n){Qn=n}const Or=function(n){return typeof n=="number"?"number:"+dr(n):"string:"+n},Mr=function(n){if(n.isLeafNode()){const e=n.val();_(typeof e=="string"||typeof e=="number"||typeof e=="object"&&pe(e,".sv"),"Priority must be a string or number.")}else _(n===Qn||n.isEmpty(),"priority of unexpected type.");_(n===Qn||n.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ci;class q{static set __childrenNodeConstructor(e){Ci=e}static get __childrenNodeConstructor(){return Ci}constructor(e,t=q.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,_(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Mr(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new q(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:q.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return T(e)?this:I(e)===".priority"?this.priorityNode_:q.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:q.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const s=I(e);return s===null?t:t.isEmpty()&&s!==".priority"?this:(_(s!==".priority"||Re(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,q.__childrenNodeConstructor.EMPTY_NODE.updateChild(P(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Or(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",t==="number"?e+=dr(this.value_):e+=this.value_,this.lazyHash_=hr(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===q.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof q.__childrenNodeConstructor?-1:(_(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,s=typeof this.value_,i=q.VALUE_TYPE_ORDER.indexOf(t),r=q.VALUE_TYPE_ORDER.indexOf(s);return _(i>=0,"Unknown leaf type: "+t),_(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}}q.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Lr,Fr;function Tc(n){Lr=n}function Nc(n){Fr=n}class kc extends un{compare(e,t){const s=e.node.getPriority(),i=t.node.getPriority(),r=s.compareTo(i);return r===0?Ue(e.name,t.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return N.MIN}maxPost(){return new N(je,new q("[PRIORITY-POST]",Fr))}makePost(e,t){const s=Lr(e);return new N(t,new q("[PRIORITY-POST]",s))}toString(){return".priority"}}const j=new kc;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rc=Math.log(2);class Ac{constructor(e){const t=r=>parseInt(Math.log(r)/Rc,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Xt=function(n,e,t,s){n.sort(e);const i=function(l,c){const u=c-l;let h,d;if(u===0)return null;if(u===1)return h=n[l],d=t?t(h):h,new z(d,h.node,z.BLACK,null,null);{const p=parseInt(u/2,10)+l,m=i(l,p),x=i(p+1,c);return h=n[p],d=t?t(h):h,new z(d,h.node,z.BLACK,m,x)}},r=function(l){let c=null,u=null,h=n.length;const d=function(m,x){const L=h-m,K=h;h-=m;const me=i(L+1,K),ge=n[L],W=t?t(ge):ge;p(new z(W,ge.node,x,null,me))},p=function(m){c?(c.left=m,c=m):(u=m,c=m)};for(let m=0;m<l.count;++m){const x=l.nextBitIsOne(),L=Math.pow(2,l.count-(m+1));x?d(L,z.BLACK):(d(L,z.BLACK),d(L,z.RED))}return u},o=new Ac(n.length),a=r(o);return new ee(s||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let An;const qe={};class Ce{static get Default(){return _(qe&&j,"ChildrenNode.ts has not been loaded"),An=An||new Ce({".priority":qe},{".priority":j}),An}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){const t=Ye(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof ee?t:null}hasIndex(e){return pe(this.indexSet_,e.toString())}addIndex(e,t){_(e!==Qe,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=t.getIterator(N.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=Xt(s,e.getCompare()):a=qe;const l=e.toString(),c={...this.indexSet_};c[l]=e;const u={...this.indexes_};return u[l]=a,new Ce(u,c)}addToIndexes(e,t){const s=qt(this.indexes_,(i,r)=>{const o=Ye(this.indexSet_,r);if(_(o,"Missing index implementation for "+r),i===qe)if(o.isDefinedOn(e.node)){const a=[],l=t.getIterator(N.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),Xt(a,o.getCompare())}else return qe;else{const a=t.get(e.name);let l=i;return a&&(l=l.remove(new N(e.name,a))),l.insert(e,e.node)}});return new Ce(s,this.indexSet_)}removeFromIndexes(e,t){const s=qt(this.indexes_,i=>{if(i===qe)return i;{const r=t.get(e.name);return r?i.remove(new N(e.name,r)):i}});return new Ce(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ut;class C{static get EMPTY_NODE(){return ut||(ut=new C(new ee(ms),null,Ce.Default))}constructor(e,t,s){this.children_=e,this.priorityNode_=t,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&Mr(this.priorityNode_),this.children_.isEmpty()&&_(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||ut}updatePriority(e){return this.children_.isEmpty()?this:new C(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const t=this.children_.get(e);return t===null?ut:t}}getChild(e){const t=I(e);return t===null?this:this.getImmediateChild(t).getChild(P(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(_(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{const s=new N(e,t);let i,r;t.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,t),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?ut:this.priorityNode_;return new C(i,o,r)}}updateChild(e,t){const s=I(e);if(s===null)return t;{_(I(e)!==".priority"||Re(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(P(e),t);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let s=0,i=0,r=!0;if(this.forEachChild(j,(o,a)=>{t[o]=a.val(e),s++,r&&C.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in t)o[a]=t[a];return o}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Or(this.getPriority().val())+":"),this.forEachChild(j,(t,s)=>{const i=s.hash();i!==""&&(e+=":"+t+":"+i)}),this.lazyHash_=e===""?"":hr(e)}return this.lazyHash_}getPredecessorChildName(e,t,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new N(e,t));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new N(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new N(t,this.children_.get(t)):null}forEachChild(e,t){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>t(i.name,i.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,N.Wrap);let r=i.peek();for(;r!=null&&t.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,N.Wrap);let r=i.peek();for(;r!=null&&t.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===Ot?-1:0}withIndex(e){if(e===Qe||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new C(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===Qe||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){const s=this.getIterator(j),i=t.getIterator(j);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Qe?null:this.indexMap_.get(e.toString())}}C.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class Dc extends C{constructor(){super(new ee(ms),C.EMPTY_NODE,Ce.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return C.EMPTY_NODE}isEmpty(){return!1}}const Ot=new Dc;Object.defineProperties(N,{MIN:{value:new N(Xe,C.EMPTY_NODE)},MAX:{value:new N(je,Ot)}});Pr.__EMPTY_NODE=C.EMPTY_NODE;q.__childrenNodeConstructor=C;xc(Ot);Nc(Ot);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pc=!0;function $(n,e=null){if(n===null)return C.EMPTY_NODE;if(typeof n=="object"&&".priority"in n&&(e=n[".priority"]),_(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof n=="object"&&".value"in n&&n[".value"]!==null&&(n=n[".value"]),typeof n!="object"||".sv"in n){const t=n;return new q(t,$(e))}if(!(n instanceof Array)&&Pc){const t=[];let s=!1;if(Q(n,(o,a)=>{if(o.substring(0,1)!=="."){const l=$(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),t.push(new N(o,l)))}}),t.length===0)return C.EMPTY_NODE;const r=Xt(t,Ic,o=>o.name,ms);if(s){const o=Xt(t,j.getCompare());return new C(r,$(e),new Ce({".priority":o},{".priority":j}))}else return new C(r,$(e),Ce.Default)}else{let t=C.EMPTY_NODE;return Q(n,(s,i)=>{if(pe(n,s)&&s.substring(0,1)!=="."){const r=$(i);(r.isLeafNode()||!r.isEmpty())&&(t=t.updateImmediateChild(s,r))}}),t.updatePriority($(e))}}Tc($);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oc extends un{constructor(e){super(),this.indexPath_=e,_(!T(e)&&I(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){const s=this.extractChild(e.node),i=this.extractChild(t.node),r=s.compareTo(i);return r===0?Ue(e.name,t.name):r}makePost(e,t){const s=$(e),i=C.EMPTY_NODE.updateChild(this.indexPath_,s);return new N(t,i)}maxPost(){const e=C.EMPTY_NODE.updateChild(this.indexPath_,Ot);return new N(je,e)}toString(){return St(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mc extends un{compare(e,t){const s=e.node.compareTo(t.node);return s===0?Ue(e.name,t.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return N.MIN}maxPost(){return N.MAX}makePost(e,t){const s=$(e);return new N(t,s)}toString(){return".value"}}const Lc=new Mc;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jr(n){return{type:"value",snapshotNode:n}}function Je(n,e){return{type:"child_added",snapshotNode:e,childName:n}}function It(n,e){return{type:"child_removed",snapshotNode:e,childName:n}}function xt(n,e,t){return{type:"child_changed",snapshotNode:e,childName:n,oldSnap:t}}function Fc(n,e){return{type:"child_moved",snapshotNode:e,childName:n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gs{constructor(e){this.index_=e}updateChild(e,t,s,i,r,o){_(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(t);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(t)?o.trackChildChange(It(t,a)):_(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(Je(t,s)):o.trackChildChange(xt(t,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(t,s).withIndex(this.index_)}updateFullNode(e,t,s){return s!=null&&(e.isLeafNode()||e.forEachChild(j,(i,r)=>{t.hasChild(i)||s.trackChildChange(It(i,r))}),t.isLeafNode()||t.forEachChild(j,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(xt(i,r,o))}else s.trackChildChange(Je(i,r))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?C.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tt{constructor(e){this.indexedFilter_=new gs(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Tt.getStartPost_(e),this.endPost_=Tt.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&s}updateChild(e,t,s,i,r,o){return this.matches(new N(t,s))||(s=C.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,s,i,r,o)}updateFullNode(e,t,s){t.isLeafNode()&&(t=C.EMPTY_NODE);let i=t.withIndex(this.index_);i=i.updatePriority(C.EMPTY_NODE);const r=this;return t.forEachChild(j,(o,a)=>{r.matches(new N(o,a))||(i=i.updateImmediateChild(o,C.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jc{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=t=>{const s=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new Tt(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,s,i,r,o){return this.rangedFilter_.matches(new N(t,s))||(s=C.EMPTY_NODE),e.getImmediateChild(t).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,s,i,r,o):this.fullLimitUpdateChild_(e,t,s,r,o)}updateFullNode(e,t,s){let i;if(t.isLeafNode()||t.isEmpty())i=C.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){i=C.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=t.withIndex(this.index_),i=i.updatePriority(C.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,C.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(d,p)=>h(p,d)}else o=this.index_.getCompare();const a=e;_(a.numChildren()===this.limit_,"");const l=new N(t,s),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),u=this.rangedFilter_.matches(l);if(a.hasChild(t)){const h=a.getImmediateChild(t);let d=i.getChildAfterChild(this.index_,c,this.reverse_);for(;d!=null&&(d.name===t||a.hasChild(d.name));)d=i.getChildAfterChild(this.index_,d,this.reverse_);const p=d==null?1:o(d,l);if(u&&!s.isEmpty()&&p>=0)return r!=null&&r.trackChildChange(xt(t,s,h)),a.updateImmediateChild(t,s);{r!=null&&r.trackChildChange(It(t,h));const x=a.updateImmediateChild(t,C.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r!=null&&r.trackChildChange(Je(d.name,d.node)),x.updateImmediateChild(d.name,d.node)):x}}else return s.isEmpty()?e:u&&o(c,l)>=0?(r!=null&&(r.trackChildChange(It(c.name,c.node)),r.trackChildChange(Je(t,s))),a.updateImmediateChild(t,s).updateImmediateChild(c.name,C.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ys{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=j}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return _(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return _(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Xe}hasEnd(){return this.endSet_}getIndexEndValue(){return _(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return _(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:je}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return _(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===j}copy(){const e=new ys;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function Wc(n){return n.loadsAllData()?new gs(n.getIndex()):n.hasLimit()?new jc(n):new Tt(n)}function wi(n){const e={};if(n.isDefault())return e;let t;if(n.index_===j?t="$priority":n.index_===Lc?t="$value":n.index_===Qe?t="$key":(_(n.index_ instanceof Oc,"Unrecognized index type!"),t=n.index_.toString()),e.orderBy=H(t),n.startSet_){const s=n.startAfterSet_?"startAfter":"startAt";e[s]=H(n.indexStartValue_),n.startNameSet_&&(e[s]+=","+H(n.indexStartName_))}if(n.endSet_){const s=n.endBeforeSet_?"endBefore":"endAt";e[s]=H(n.indexEndValue_),n.endNameSet_&&(e[s]+=","+H(n.indexEndName_))}return n.limitSet_&&(n.isViewFromLeft()?e.limitToFirst=n.limit_:e.limitToLast=n.limit_),e}function bi(n){const e={};if(n.startSet_&&(e.sp=n.indexStartValue_,n.startNameSet_&&(e.sn=n.indexStartName_),e.sin=!n.startAfterSet_),n.endSet_&&(e.ep=n.indexEndValue_,n.endNameSet_&&(e.en=n.indexEndName_),e.ein=!n.endBeforeSet_),n.limitSet_){e.l=n.limit_;let t=n.viewFrom_;t===""&&(n.isViewFromLeft()?t="l":t="r"),e.vf=t}return n.index_!==j&&(e.i=n.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jt extends kr{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(_(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=Pt("p:rest:"),this.listens_={}}listen(e,t,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=Jt.getListenId_(e,s),a={};this.listens_[o]=a;const l=wi(e._queryParams);this.restRequest_(r+".json",l,(c,u)=>{let h=u;if(c===404&&(h=null,c=null),c===null&&this.onDataUpdate_(r,h,!1,s),Ye(this.listens_,o)===a){let d;c?c===401?d="permission_denied":d="rest_error:"+c:d="ok",i(d,null)}})}unlisten(e,t){const s=Jt.getListenId_(e,t);delete this.listens_[s]}get(e){const t=wi(e._queryParams),s=e._path.toString(),i=new _e;return this.restRequest_(s+".json",t,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,t={},s){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(t.auth=i.accessToken),r&&r.token&&(t.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+ha(t);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Ct(a.responseText)}catch{J("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&J("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bc{constructor(){this.rootNode_=C.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zt(){return{value:null,children:new Map}}function it(n,e,t){if(T(e))n.value=t,n.children.clear();else if(n.value!==null)n.value=n.value.updateChild(e,t);else{const s=I(e);n.children.has(s)||n.children.set(s,Zt());const i=n.children.get(s);e=P(e),it(i,e,t)}}function Yn(n,e){if(T(e))return n.value=null,n.children.clear(),!0;if(n.value!==null){if(n.value.isLeafNode())return!1;{const t=n.value;return n.value=null,t.forEachChild(j,(s,i)=>{it(n,new D(s),i)}),Yn(n,e)}}else if(n.children.size>0){const t=I(e);return e=P(e),n.children.has(t)&&Yn(n.children.get(t),e)&&n.children.delete(t),n.children.size===0}else return!0}function Kn(n,e,t){n.value!==null?t(e,n.value):Uc(n,(s,i)=>{const r=new D(e.toString()+"/"+s);Kn(i,r,t)})}function Uc(n,e){n.children.forEach((t,s)=>{e(s,t)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $c{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),t={...e};return this.last_&&Q(this.last_,(s,i)=>{t[s]=t[s]-i}),this.last_=e,t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ei=10*1e3,Hc=30*1e3,Vc=300*1e3;class qc{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new $c(e);const s=Ei+(Hc-Ei)*Math.random();mt(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),t={};let s=!1;Q(e,(i,r)=>{r>0&&pe(this.statsToReport_,i)&&(t[i]=r,s=!0)}),s&&this.server_.reportStats(t),mt(this.reportStats_.bind(this),Math.floor(Math.random()*2*Vc))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue;(function(n){n[n.OVERWRITE=0]="OVERWRITE",n[n.MERGE=1]="MERGE",n[n.ACK_USER_WRITE=2]="ACK_USER_WRITE",n[n.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(ue||(ue={}));function vs(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Cs(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function ws(n){return{fromUser:!1,fromServer:!0,queryId:n,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en{constructor(e,t,s){this.path=e,this.affectedTree=t,this.revert=s,this.type=ue.ACK_USER_WRITE,this.source=vs()}operationForChild(e){if(T(this.path)){if(this.affectedTree.value!=null)return _(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new D(e));return new en(A(),t,this.revert)}}else return _(I(this.path)===e,"operationForChild called for unrelated child."),new en(P(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt{constructor(e,t){this.source=e,this.path=t,this.type=ue.LISTEN_COMPLETE}operationForChild(e){return T(this.path)?new Nt(this.source,A()):new Nt(this.source,P(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class We{constructor(e,t,s){this.source=e,this.path=t,this.snap=s,this.type=ue.OVERWRITE}operationForChild(e){return T(this.path)?new We(this.source,A(),this.snap.getImmediateChild(e)):new We(this.source,P(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ze{constructor(e,t,s){this.source=e,this.path=t,this.children=s,this.type=ue.MERGE}operationForChild(e){if(T(this.path)){const t=this.children.subtree(new D(e));return t.isEmpty()?null:t.value?new We(this.source,A(),t.value):new Ze(this.source,A(),t)}else return _(I(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Ze(this.source,P(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ae{constructor(e,t,s){this.node_=e,this.fullyInitialized_=t,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(T(e))return this.isFullyInitialized()&&!this.filtered_;const t=I(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zc{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function Gc(n,e,t,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&n.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(Fc(o.childName,o.snapshotNode))}),dt(n,i,"child_removed",e,s,t),dt(n,i,"child_added",e,s,t),dt(n,i,"child_moved",r,s,t),dt(n,i,"child_changed",e,s,t),dt(n,i,"value",e,s,t),i}function dt(n,e,t,s,i,r){const o=s.filter(a=>a.type===t);o.sort((a,l)=>Yc(n,a,l)),o.forEach(a=>{const l=Qc(n,a,r);i.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,n.query_))})})}function Qc(n,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,n.index_)),e}function Yc(n,e,t){if(e.childName==null||t.childName==null)throw nt("Should only compare child_ events.");const s=new N(e.childName,e.snapshotNode),i=new N(t.childName,t.snapshotNode);return n.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dn(n,e){return{eventCache:n,serverCache:e}}function gt(n,e,t,s){return dn(new Ae(e,t,s),n.serverCache)}function Wr(n,e,t,s){return dn(n.eventCache,new Ae(e,t,s))}function tn(n){return n.eventCache.isFullyInitialized()?n.eventCache.getNode():null}function Be(n){return n.serverCache.isFullyInitialized()?n.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Dn;const Kc=()=>(Dn||(Dn=new ee(Ml)),Dn);class O{static fromObject(e){let t=new O(null);return Q(e,(s,i)=>{t=t.set(new D(s),i)}),t}constructor(e,t=Kc()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:A(),value:this.value};if(T(e))return null;{const s=I(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(P(e),t);return r!=null?{path:F(new D(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(T(e))return this;{const t=I(e),s=this.children.get(t);return s!==null?s.subtree(P(e)):new O(null)}}set(e,t){if(T(e))return new O(t,this.children);{const s=I(e),r=(this.children.get(s)||new O(null)).set(P(e),t),o=this.children.insert(s,r);return new O(this.value,o)}}remove(e){if(T(e))return this.children.isEmpty()?new O(null):new O(null,this.children);{const t=I(e),s=this.children.get(t);if(s){const i=s.remove(P(e));let r;return i.isEmpty()?r=this.children.remove(t):r=this.children.insert(t,i),this.value===null&&r.isEmpty()?new O(null):new O(this.value,r)}else return this}}get(e){if(T(e))return this.value;{const t=I(e),s=this.children.get(t);return s?s.get(P(e)):null}}setTree(e,t){if(T(e))return t;{const s=I(e),r=(this.children.get(s)||new O(null)).setTree(P(e),t);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new O(this.value,o)}}fold(e){return this.fold_(A(),e)}fold_(e,t){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(F(e,i),t)}),t(e,this.value,s)}findOnPath(e,t){return this.findOnPath_(e,A(),t)}findOnPath_(e,t,s){const i=this.value?s(t,this.value):!1;if(i)return i;if(T(e))return null;{const r=I(e),o=this.children.get(r);return o?o.findOnPath_(P(e),F(t,r),s):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,A(),t)}foreachOnPath_(e,t,s){if(T(e))return this;{this.value&&s(t,this.value);const i=I(e),r=this.children.get(i);return r?r.foreachOnPath_(P(e),F(t,i),s):new O(null)}}foreach(e){this.foreach_(A(),e)}foreach_(e,t){this.children.inorderTraversal((s,i)=>{i.foreach_(F(e,s),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,s)=>{s.value&&e(t,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class de{constructor(e){this.writeTree_=e}static empty(){return new de(new O(null))}}function yt(n,e,t){if(T(e))return new de(new O(t));{const s=n.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=X(i,e);return r=r.updateChild(o,t),new de(n.writeTree_.set(i,r))}else{const i=new O(t),r=n.writeTree_.setTree(e,i);return new de(r)}}}function Xn(n,e,t){let s=n;return Q(t,(i,r)=>{s=yt(s,F(e,i),r)}),s}function Si(n,e){if(T(e))return de.empty();{const t=n.writeTree_.setTree(e,new O(null));return new de(t)}}function Jn(n,e){return $e(n,e)!=null}function $e(n,e){const t=n.writeTree_.findRootMostValueAndPath(e);return t!=null?n.writeTree_.get(t.path).getChild(X(t.path,e)):null}function Ii(n){const e=[],t=n.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild(j,(s,i)=>{e.push(new N(s,i))}):n.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new N(s,i.value))}),e}function Ne(n,e){if(T(e))return n;{const t=$e(n,e);return t!=null?new de(new O(t)):new de(n.writeTree_.subtree(e))}}function Zn(n){return n.writeTree_.isEmpty()}function et(n,e){return Br(A(),n.writeTree_,e)}function Br(n,e,t){if(e.value!=null)return t.updateChild(n,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(_(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):t=Br(F(n,i),r,t)}),!t.getChild(n).isEmpty()&&s!==null&&(t=t.updateChild(F(n,".priority"),s)),t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fn(n,e){return Vr(e,n)}function Xc(n,e,t,s,i){_(s>n.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),n.allWrites.push({path:e,snap:t,writeId:s,visible:i}),i&&(n.visibleWrites=yt(n.visibleWrites,e,t)),n.lastWriteId=s}function Jc(n,e,t,s){_(s>n.lastWriteId,"Stacking an older merge on top of newer ones"),n.allWrites.push({path:e,children:t,writeId:s,visible:!0}),n.visibleWrites=Xn(n.visibleWrites,e,t),n.lastWriteId=s}function Zc(n,e){for(let t=0;t<n.allWrites.length;t++){const s=n.allWrites[t];if(s.writeId===e)return s}return null}function eh(n,e){const t=n.allWrites.findIndex(a=>a.writeId===e);_(t>=0,"removeWrite called with nonexistent writeId.");const s=n.allWrites[t];n.allWrites.splice(t,1);let i=s.visible,r=!1,o=n.allWrites.length-1;for(;i&&o>=0;){const a=n.allWrites[o];a.visible&&(o>=t&&th(a,s.path)?i=!1:re(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return nh(n),!0;if(s.snap)n.visibleWrites=Si(n.visibleWrites,s.path);else{const a=s.children;Q(a,l=>{n.visibleWrites=Si(n.visibleWrites,F(s.path,l))})}return!0}else return!1}function th(n,e){if(n.snap)return re(n.path,e);for(const t in n.children)if(n.children.hasOwnProperty(t)&&re(F(n.path,t),e))return!0;return!1}function nh(n){n.visibleWrites=Ur(n.allWrites,sh,A()),n.allWrites.length>0?n.lastWriteId=n.allWrites[n.allWrites.length-1].writeId:n.lastWriteId=-1}function sh(n){return n.visible}function Ur(n,e,t){let s=de.empty();for(let i=0;i<n.length;++i){const r=n[i];if(e(r)){const o=r.path;let a;if(r.snap)re(t,o)?(a=X(t,o),s=yt(s,a,r.snap)):re(o,t)&&(a=X(o,t),s=yt(s,A(),r.snap.getChild(a)));else if(r.children){if(re(t,o))a=X(t,o),s=Xn(s,a,r.children);else if(re(o,t))if(a=X(o,t),T(a))s=Xn(s,A(),r.children);else{const l=Ye(r.children,I(a));if(l){const c=l.getChild(P(a));s=yt(s,A(),c)}}}else throw nt("WriteRecord should have .snap or .children")}}return s}function $r(n,e,t,s,i){if(!s&&!i){const r=$e(n.visibleWrites,e);if(r!=null)return r;{const o=Ne(n.visibleWrites,e);if(Zn(o))return t;if(t==null&&!Jn(o,A()))return null;{const a=t||C.EMPTY_NODE;return et(o,a)}}}else{const r=Ne(n.visibleWrites,e);if(!i&&Zn(r))return t;if(!i&&t==null&&!Jn(r,A()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(re(c.path,e)||re(e,c.path))},a=Ur(n.allWrites,o,e),l=t||C.EMPTY_NODE;return et(a,l)}}}function ih(n,e,t){let s=C.EMPTY_NODE;const i=$e(n.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(j,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(t){const r=Ne(n.visibleWrites,e);return t.forEachChild(j,(o,a)=>{const l=et(Ne(r,new D(o)),a);s=s.updateImmediateChild(o,l)}),Ii(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Ne(n.visibleWrites,e);return Ii(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function rh(n,e,t,s,i){_(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=F(e,t);if(Jn(n.visibleWrites,r))return null;{const o=Ne(n.visibleWrites,r);return Zn(o)?i.getChild(t):et(o,i.getChild(t))}}function oh(n,e,t,s){const i=F(e,t),r=$e(n.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(t)){const o=Ne(n.visibleWrites,i);return et(o,s.getNode().getImmediateChild(t))}else return null}function ah(n,e){return $e(n.visibleWrites,e)}function lh(n,e,t,s,i,r,o){let a;const l=Ne(n.visibleWrites,e),c=$e(l,A());if(c!=null)a=c;else if(t!=null)a=et(l,t);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const u=[],h=o.getCompare(),d=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let p=d.getNext();for(;p&&u.length<i;)h(p,s)!==0&&u.push(p),p=d.getNext();return u}else return[]}function ch(){return{visibleWrites:de.empty(),allWrites:[],lastWriteId:-1}}function nn(n,e,t,s){return $r(n.writeTree,n.treePath,e,t,s)}function bs(n,e){return ih(n.writeTree,n.treePath,e)}function xi(n,e,t,s){return rh(n.writeTree,n.treePath,e,t,s)}function sn(n,e){return ah(n.writeTree,F(n.treePath,e))}function hh(n,e,t,s,i,r){return lh(n.writeTree,n.treePath,e,t,s,i,r)}function Es(n,e,t){return oh(n.writeTree,n.treePath,e,t)}function Hr(n,e){return Vr(F(n.treePath,e),n.writeTree)}function Vr(n,e){return{treePath:n,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uh{constructor(){this.changeMap=new Map}trackChildChange(e){const t=e.type,s=e.childName;_(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),_(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(t==="child_added"&&r==="child_removed")this.changeMap.set(s,xt(s,e.snapshotNode,i.snapshotNode));else if(t==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(t==="child_removed"&&r==="child_changed")this.changeMap.set(s,It(s,i.oldSnap));else if(t==="child_changed"&&r==="child_added")this.changeMap.set(s,Je(s,e.snapshotNode));else if(t==="child_changed"&&r==="child_changed")this.changeMap.set(s,xt(s,e.snapshotNode,i.oldSnap));else throw nt("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dh{getCompleteChild(e){return null}getChildAfterChild(e,t,s){return null}}const qr=new dh;class Ss{constructor(e,t,s=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=s}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new Ae(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Es(this.writes_,e,s)}}getChildAfterChild(e,t,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:Be(this.viewCache_),r=hh(this.writes_,i,t,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fh(n){return{filter:n}}function _h(n,e){_(e.eventCache.getNode().isIndexed(n.filter.getIndex()),"Event snap not indexed"),_(e.serverCache.getNode().isIndexed(n.filter.getIndex()),"Server snap not indexed")}function ph(n,e,t,s,i){const r=new uh;let o,a;if(t.type===ue.OVERWRITE){const c=t;c.source.fromUser?o=es(n,e,c.path,c.snap,s,i,r):(_(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!T(c.path),o=rn(n,e,c.path,c.snap,s,i,a,r))}else if(t.type===ue.MERGE){const c=t;c.source.fromUser?o=gh(n,e,c.path,c.children,s,i,r):(_(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=ts(n,e,c.path,c.children,s,i,a,r))}else if(t.type===ue.ACK_USER_WRITE){const c=t;c.revert?o=Ch(n,e,c.path,s,i,r):o=yh(n,e,c.path,c.affectedTree,s,i,r)}else if(t.type===ue.LISTEN_COMPLETE)o=vh(n,e,t.path,s,r);else throw nt("Unknown operation type: "+t.type);const l=r.getChanges();return mh(e,o,l),{viewCache:o,changes:l}}function mh(n,e,t){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=tn(n);(t.length>0||!n.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&t.push(jr(tn(e)))}}function zr(n,e,t,s,i,r){const o=e.eventCache;if(sn(s,t)!=null)return e;{let a,l;if(T(t))if(_(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=Be(e),u=c instanceof C?c:C.EMPTY_NODE,h=bs(s,u);a=n.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const c=nn(s,Be(e));a=n.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=I(t);if(c===".priority"){_(Re(t)===1,"Can't have a priority with additional path components");const u=o.getNode();l=e.serverCache.getNode();const h=xi(s,t,u,l);h!=null?a=n.filter.updatePriority(u,h):a=o.getNode()}else{const u=P(t);let h;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const d=xi(s,t,o.getNode(),l);d!=null?h=o.getNode().getImmediateChild(c).updateChild(u,d):h=o.getNode().getImmediateChild(c)}else h=Es(s,c,e.serverCache);h!=null?a=n.filter.updateChild(o.getNode(),c,h,u,i,r):a=o.getNode()}}return gt(e,a,o.isFullyInitialized()||T(t),n.filter.filtersNodes())}}function rn(n,e,t,s,i,r,o,a){const l=e.serverCache;let c;const u=o?n.filter:n.filter.getIndexedFilter();if(T(t))c=u.updateFullNode(l.getNode(),s,null);else if(u.filtersNodes()&&!l.isFiltered()){const p=l.getNode().updateChild(t,s);c=u.updateFullNode(l.getNode(),p,null)}else{const p=I(t);if(!l.isCompleteForPath(t)&&Re(t)>1)return e;const m=P(t),L=l.getNode().getImmediateChild(p).updateChild(m,s);p===".priority"?c=u.updatePriority(l.getNode(),L):c=u.updateChild(l.getNode(),p,L,m,qr,null)}const h=Wr(e,c,l.isFullyInitialized()||T(t),u.filtersNodes()),d=new Ss(i,h,r);return zr(n,h,t,i,d,a)}function es(n,e,t,s,i,r,o){const a=e.eventCache;let l,c;const u=new Ss(i,e,r);if(T(t))c=n.filter.updateFullNode(e.eventCache.getNode(),s,o),l=gt(e,c,!0,n.filter.filtersNodes());else{const h=I(t);if(h===".priority")c=n.filter.updatePriority(e.eventCache.getNode(),s),l=gt(e,c,a.isFullyInitialized(),a.isFiltered());else{const d=P(t),p=a.getNode().getImmediateChild(h);let m;if(T(d))m=s;else{const x=u.getCompleteChild(h);x!=null?fs(d)===".priority"&&x.getChild(Ar(d)).isEmpty()?m=x:m=x.updateChild(d,s):m=C.EMPTY_NODE}if(p.equals(m))l=e;else{const x=n.filter.updateChild(a.getNode(),h,m,d,u,o);l=gt(e,x,a.isFullyInitialized(),n.filter.filtersNodes())}}}return l}function Ti(n,e){return n.eventCache.isCompleteForChild(e)}function gh(n,e,t,s,i,r,o){let a=e;return s.foreach((l,c)=>{const u=F(t,l);Ti(e,I(u))&&(a=es(n,a,u,c,i,r,o))}),s.foreach((l,c)=>{const u=F(t,l);Ti(e,I(u))||(a=es(n,a,u,c,i,r,o))}),a}function Ni(n,e,t){return t.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function ts(n,e,t,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;T(t)?c=s:c=new O(null).setTree(t,s);const u=e.serverCache.getNode();return c.children.inorderTraversal((h,d)=>{if(u.hasChild(h)){const p=e.serverCache.getNode().getImmediateChild(h),m=Ni(n,p,d);l=rn(n,l,new D(h),m,i,r,o,a)}}),c.children.inorderTraversal((h,d)=>{const p=!e.serverCache.isCompleteForChild(h)&&d.value===null;if(!u.hasChild(h)&&!p){const m=e.serverCache.getNode().getImmediateChild(h),x=Ni(n,m,d);l=rn(n,l,new D(h),x,i,r,o,a)}}),l}function yh(n,e,t,s,i,r,o){if(sn(i,t)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(T(t)&&l.isFullyInitialized()||l.isCompleteForPath(t))return rn(n,e,t,l.getNode().getChild(t),i,r,a,o);if(T(t)){let c=new O(null);return l.getNode().forEachChild(Qe,(u,h)=>{c=c.set(new D(u),h)}),ts(n,e,t,c,i,r,a,o)}else return e}else{let c=new O(null);return s.foreach((u,h)=>{const d=F(t,u);l.isCompleteForPath(d)&&(c=c.set(u,l.getNode().getChild(d)))}),ts(n,e,t,c,i,r,a,o)}}function vh(n,e,t,s,i){const r=e.serverCache,o=Wr(e,r.getNode(),r.isFullyInitialized()||T(t),r.isFiltered());return zr(n,o,t,s,qr,i)}function Ch(n,e,t,s,i,r){let o;if(sn(s,t)!=null)return e;{const a=new Ss(s,e,i),l=e.eventCache.getNode();let c;if(T(t)||I(t)===".priority"){let u;if(e.serverCache.isFullyInitialized())u=nn(s,Be(e));else{const h=e.serverCache.getNode();_(h instanceof C,"serverChildren would be complete if leaf node"),u=bs(s,h)}u=u,c=n.filter.updateFullNode(l,u,r)}else{const u=I(t);let h=Es(s,u,e.serverCache);h==null&&e.serverCache.isCompleteForChild(u)&&(h=l.getImmediateChild(u)),h!=null?c=n.filter.updateChild(l,u,h,P(t),a,r):e.eventCache.getNode().hasChild(u)?c=n.filter.updateChild(l,u,C.EMPTY_NODE,P(t),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=nn(s,Be(e)),o.isLeafNode()&&(c=n.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||sn(s,A())!=null,gt(e,c,o,n.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wh{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new gs(s.getIndex()),r=Wc(s);this.processor_=fh(r);const o=t.serverCache,a=t.eventCache,l=i.updateFullNode(C.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(C.EMPTY_NODE,a.getNode(),null),u=new Ae(l,o.isFullyInitialized(),i.filtersNodes()),h=new Ae(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=dn(h,u),this.eventGenerator_=new zc(this.query_)}get query(){return this.query_}}function bh(n){return n.viewCache_.serverCache.getNode()}function Eh(n){return tn(n.viewCache_)}function Sh(n,e){const t=Be(n.viewCache_);return t&&(n.query._queryParams.loadsAllData()||!T(e)&&!t.getImmediateChild(I(e)).isEmpty())?t.getChild(e):null}function ki(n){return n.eventRegistrations_.length===0}function Ih(n,e){n.eventRegistrations_.push(e)}function Ri(n,e,t){const s=[];if(t){_(e==null,"A cancel should cancel all event registrations.");const i=n.query._path;n.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(t,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<n.eventRegistrations_.length;++r){const o=n.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(n.eventRegistrations_.slice(r+1));break}}n.eventRegistrations_=i}else n.eventRegistrations_=[];return s}function Ai(n,e,t,s){e.type===ue.MERGE&&e.source.queryId!==null&&(_(Be(n.viewCache_),"We should always have a full cache before handling merges"),_(tn(n.viewCache_),"Missing event cache, even though we have a server cache"));const i=n.viewCache_,r=ph(n.processor_,i,e,t,s);return _h(n.processor_,r.viewCache),_(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),n.viewCache_=r.viewCache,Gr(n,r.changes,r.viewCache.eventCache.getNode(),null)}function xh(n,e){const t=n.viewCache_.eventCache,s=[];return t.getNode().isLeafNode()||t.getNode().forEachChild(j,(r,o)=>{s.push(Je(r,o))}),t.isFullyInitialized()&&s.push(jr(t.getNode())),Gr(n,s,t.getNode(),e)}function Gr(n,e,t,s){const i=s?[s]:n.eventRegistrations_;return Gc(n.eventGenerator_,e,t,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let on;class Qr{constructor(){this.views=new Map}}function Th(n){_(!on,"__referenceConstructor has already been defined"),on=n}function Nh(){return _(on,"Reference.ts has not been loaded"),on}function kh(n){return n.views.size===0}function Is(n,e,t,s){const i=e.source.queryId;if(i!==null){const r=n.views.get(i);return _(r!=null,"SyncTree gave us an op for an invalid query."),Ai(r,e,t,s)}else{let r=[];for(const o of n.views.values())r=r.concat(Ai(o,e,t,s));return r}}function Yr(n,e,t,s,i){const r=e._queryIdentifier,o=n.views.get(r);if(!o){let a=nn(t,i?s:null),l=!1;a?l=!0:s instanceof C?(a=bs(t,s),l=!1):(a=C.EMPTY_NODE,l=!1);const c=dn(new Ae(a,l,!1),new Ae(s,i,!1));return new wh(e,c)}return o}function Rh(n,e,t,s,i,r){const o=Yr(n,e,s,i,r);return n.views.has(e._queryIdentifier)||n.views.set(e._queryIdentifier,o),Ih(o,t),xh(o,t)}function Ah(n,e,t,s){const i=e._queryIdentifier,r=[];let o=[];const a=De(n);if(i==="default")for(const[l,c]of n.views.entries())o=o.concat(Ri(c,t,s)),ki(c)&&(n.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{const l=n.views.get(i);l&&(o=o.concat(Ri(l,t,s)),ki(l)&&(n.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!De(n)&&r.push(new(Nh())(e._repo,e._path)),{removed:r,events:o}}function Kr(n){const e=[];for(const t of n.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function ke(n,e){let t=null;for(const s of n.views.values())t=t||Sh(s,e);return t}function Xr(n,e){if(e._queryParams.loadsAllData())return _n(n);{const s=e._queryIdentifier;return n.views.get(s)}}function Jr(n,e){return Xr(n,e)!=null}function De(n){return _n(n)!=null}function _n(n){for(const e of n.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let an;function Dh(n){_(!an,"__referenceConstructor has already been defined"),an=n}function Ph(){return _(an,"Reference.ts has not been loaded"),an}let Oh=1;class Di{constructor(e){this.listenProvider_=e,this.syncPointTree_=new O(null),this.pendingWriteTree_=ch(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Zr(n,e,t,s,i){return Xc(n.pendingWriteTree_,e,t,s,i),i?rt(n,new We(vs(),e,t)):[]}function Mh(n,e,t,s){Jc(n.pendingWriteTree_,e,t,s);const i=O.fromObject(t);return rt(n,new Ze(vs(),e,i))}function xe(n,e,t=!1){const s=Zc(n.pendingWriteTree_,e);if(eh(n.pendingWriteTree_,e)){let r=new O(null);return s.snap!=null?r=r.set(A(),!0):Q(s.children,o=>{r=r.set(new D(o),!0)}),rt(n,new en(s.path,r,t))}else return[]}function Mt(n,e,t){return rt(n,new We(Cs(),e,t))}function Lh(n,e,t){const s=O.fromObject(t);return rt(n,new Ze(Cs(),e,s))}function Fh(n,e){return rt(n,new Nt(Cs(),e))}function jh(n,e,t){const s=Ts(n,t);if(s){const i=Ns(s),r=i.path,o=i.queryId,a=X(r,e),l=new Nt(ws(o),a);return ks(n,r,l)}else return[]}function ln(n,e,t,s,i=!1){const r=e._path,o=n.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||Jr(o,e))){const l=Ah(o,e,t,s);kh(o)&&(n.syncPointTree_=n.syncPointTree_.remove(r));const c=l.removed;if(a=l.events,!i){const u=c.findIndex(d=>d._queryParams.loadsAllData())!==-1,h=n.syncPointTree_.findOnPath(r,(d,p)=>De(p));if(u&&!h){const d=n.syncPointTree_.subtree(r);if(!d.isEmpty()){const p=Uh(d);for(let m=0;m<p.length;++m){const x=p[m],L=x.query,K=so(n,x);n.listenProvider_.startListening(vt(L),kt(n,L),K.hashFn,K.onComplete)}}}!h&&c.length>0&&!s&&(u?n.listenProvider_.stopListening(vt(e),null):c.forEach(d=>{const p=n.queryToTagMap.get(pn(d));n.listenProvider_.stopListening(vt(d),p)}))}$h(n,c)}return a}function eo(n,e,t,s){const i=Ts(n,s);if(i!=null){const r=Ns(i),o=r.path,a=r.queryId,l=X(o,e),c=new We(ws(a),l,t);return ks(n,o,c)}else return[]}function Wh(n,e,t,s){const i=Ts(n,s);if(i){const r=Ns(i),o=r.path,a=r.queryId,l=X(o,e),c=O.fromObject(t),u=new Ze(ws(a),l,c);return ks(n,o,u)}else return[]}function ns(n,e,t,s=!1){const i=e._path;let r=null,o=!1;n.syncPointTree_.foreachOnPath(i,(d,p)=>{const m=X(d,i);r=r||ke(p,m),o=o||De(p)});let a=n.syncPointTree_.get(i);a?(o=o||De(a),r=r||ke(a,A())):(a=new Qr,n.syncPointTree_=n.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=C.EMPTY_NODE,n.syncPointTree_.subtree(i).foreachChild((p,m)=>{const x=ke(m,A());x&&(r=r.updateImmediateChild(p,x))}));const c=Jr(a,e);if(!c&&!e._queryParams.loadsAllData()){const d=pn(e);_(!n.queryToTagMap.has(d),"View does not exist, but we have a tag");const p=Hh();n.queryToTagMap.set(d,p),n.tagToQueryMap.set(p,d)}const u=fn(n.pendingWriteTree_,i);let h=Rh(a,e,t,u,r,l);if(!c&&!o&&!s){const d=Xr(a,e);h=h.concat(Vh(n,e,d))}return h}function xs(n,e,t){const i=n.pendingWriteTree_,r=n.syncPointTree_.findOnPath(e,(o,a)=>{const l=X(o,e),c=ke(a,l);if(c)return c});return $r(i,e,r,t,!0)}function Bh(n,e){const t=e._path;let s=null;n.syncPointTree_.foreachOnPath(t,(c,u)=>{const h=X(c,t);s=s||ke(u,h)});let i=n.syncPointTree_.get(t);i?s=s||ke(i,A()):(i=new Qr,n.syncPointTree_=n.syncPointTree_.set(t,i));const r=s!=null,o=r?new Ae(s,!0,!1):null,a=fn(n.pendingWriteTree_,e._path),l=Yr(i,e,a,r?o.getNode():C.EMPTY_NODE,r);return Eh(l)}function rt(n,e){return to(e,n.syncPointTree_,null,fn(n.pendingWriteTree_,A()))}function to(n,e,t,s){if(T(n.path))return no(n,e,t,s);{const i=e.get(A());t==null&&i!=null&&(t=ke(i,A()));let r=[];const o=I(n.path),a=n.operationForChild(o),l=e.children.get(o);if(l&&a){const c=t?t.getImmediateChild(o):null,u=Hr(s,o);r=r.concat(to(a,l,c,u))}return i&&(r=r.concat(Is(i,n,s,t))),r}}function no(n,e,t,s){const i=e.get(A());t==null&&i!=null&&(t=ke(i,A()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=t?t.getImmediateChild(o):null,c=Hr(s,o),u=n.operationForChild(o);u&&(r=r.concat(no(u,a,l,c)))}),i&&(r=r.concat(Is(i,n,s,t))),r}function so(n,e){const t=e.query,s=kt(n,t);return{hashFn:()=>(bh(e)||C.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?jh(n,t._path,s):Fh(n,t._path);{const r=qh(i,t);return ln(n,t,null,r)}}}}function kt(n,e){const t=pn(e);return n.queryToTagMap.get(t)}function pn(n){return n._path.toString()+"$"+n._queryIdentifier}function Ts(n,e){return n.tagToQueryMap.get(e)}function Ns(n){const e=n.indexOf("$");return _(e!==-1&&e<n.length-1,"Bad queryKey."),{queryId:n.substr(e+1),path:new D(n.substr(0,e))}}function ks(n,e,t){const s=n.syncPointTree_.get(e);_(s,"Missing sync point for query tag that we're tracking");const i=fn(n.pendingWriteTree_,e);return Is(s,t,i,null)}function Uh(n){return n.fold((e,t,s)=>{if(t&&De(t))return[_n(t)];{let i=[];return t&&(i=Kr(t)),Q(s,(r,o)=>{i=i.concat(o)}),i}})}function vt(n){return n._queryParams.loadsAllData()&&!n._queryParams.isDefault()?new(Ph())(n._repo,n._path):n}function $h(n,e){for(let t=0;t<e.length;++t){const s=e[t];if(!s._queryParams.loadsAllData()){const i=pn(s),r=n.queryToTagMap.get(i);n.queryToTagMap.delete(i),n.tagToQueryMap.delete(r)}}}function Hh(){return Oh++}function Vh(n,e,t){const s=e._path,i=kt(n,e),r=so(n,t),o=n.listenProvider_.startListening(vt(e),i,r.hashFn,r.onComplete),a=n.syncPointTree_.subtree(s);if(i)_(!De(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,u,h)=>{if(!T(c)&&u&&De(u))return[_n(u).query];{let d=[];return u&&(d=d.concat(Kr(u).map(p=>p.query))),Q(h,(p,m)=>{d=d.concat(m)}),d}});for(let c=0;c<l.length;++c){const u=l[c];n.listenProvider_.stopListening(vt(u),kt(n,u))}}return o}function qh(n,e){let t="Unknown Error";n==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":n==="permission_denied"?t="Client doesn't have permission to access the desired data.":n==="unavailable"&&(t="The service is unavailable");const s=new Error(n+" at "+e._path.toString()+": "+t);return s.code=n.toUpperCase(),s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rs{constructor(e){this.node_=e}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new Rs(t)}node(){return this.node_}}class As{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){const t=F(this.path_,e);return new As(this.syncTree_,t)}node(){return xs(this.syncTree_,this.path_)}}const zh=function(n){return n=n||{},n.timestamp=n.timestamp||new Date().getTime(),n},Pi=function(n,e,t){if(!n||typeof n!="object")return n;if(_(".sv"in n,"Unexpected leaf node or priority contents"),typeof n[".sv"]=="string")return Gh(n[".sv"],e,t);if(typeof n[".sv"]=="object")return Qh(n[".sv"],e);_(!1,"Unexpected server value: "+JSON.stringify(n,null,2))},Gh=function(n,e,t){switch(n){case"timestamp":return t.timestamp;default:_(!1,"Unexpected server value: "+n)}},Qh=function(n,e,t){n.hasOwnProperty("increment")||_(!1,"Unexpected server value: "+JSON.stringify(n,null,2));const s=n.increment;typeof s!="number"&&_(!1,"Unexpected increment value: "+s);const i=e.node();if(_(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},io=function(n,e,t,s){return Ds(e,new As(t,n),s)},ro=function(n,e,t){return Ds(n,new Rs(e),t)};function Ds(n,e,t){const s=n.getPriority().val(),i=Pi(s,e.getImmediateChild(".priority"),t);let r;if(n.isLeafNode()){const o=n,a=Pi(o.getValue(),e,t);return a!==o.getValue()||i!==o.getPriority().val()?new q(a,$(i)):n}else{const o=n;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new q(i))),o.forEachChild(j,(a,l)=>{const c=Ds(l,e.getImmediateChild(a),t);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ps{constructor(e="",t=null,s={children:{},childCount:0}){this.name=e,this.parent=t,this.node=s}}function Os(n,e){let t=e instanceof D?e:new D(e),s=n,i=I(t);for(;i!==null;){const r=Ye(s.node.children,i)||{children:{},childCount:0};s=new Ps(i,s,r),t=P(t),i=I(t)}return s}function ot(n){return n.node.value}function oo(n,e){n.node.value=e,ss(n)}function ao(n){return n.node.childCount>0}function Yh(n){return ot(n)===void 0&&!ao(n)}function mn(n,e){Q(n.node.children,(t,s)=>{e(new Ps(t,n,s))})}function lo(n,e,t,s){t&&e(n),mn(n,i=>{lo(i,e,!0)})}function Kh(n,e,t){let s=n.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function Lt(n){return new D(n.parent===null?n.name:Lt(n.parent)+"/"+n.name)}function ss(n){n.parent!==null&&Xh(n.parent,n.name,n)}function Xh(n,e,t){const s=Yh(t),i=pe(n.node.children,e);s&&i?(delete n.node.children[e],n.node.childCount--,ss(n)):!s&&!i&&(n.node.children[e]=t.node,n.node.childCount++,ss(n))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jh=/[\[\].#$\/\u0000-\u001F\u007F]/,Zh=/[\[\].#$\u0000-\u001F\u007F]/,Pn=10*1024*1024,Ms=function(n){return typeof n=="string"&&n.length!==0&&!Jh.test(n)},co=function(n){return typeof n=="string"&&n.length!==0&&!Zh.test(n)},eu=function(n){return n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),co(n)},ho=function(n){return n===null||typeof n=="string"||typeof n=="number"&&!hn(n)||n&&typeof n=="object"&&pe(n,".sv")},is=function(n,e,t,s){gn(Ke(n,"value"),e,t)},gn=function(n,e,t){const s=t instanceof D?new gc(t,n):t;if(e===void 0)throw new Error(n+"contains undefined "+Le(s));if(typeof e=="function")throw new Error(n+"contains a function "+Le(s)+" with contents = "+e.toString());if(hn(e))throw new Error(n+"contains "+e.toString()+" "+Le(s));if(typeof e=="string"&&e.length>Pn/3&&cn(e)>Pn)throw new Error(n+"contains a string greater than "+Pn+" utf8 bytes "+Le(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(Q(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Ms(o)))throw new Error(n+" contains an invalid key ("+o+") "+Le(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);yc(s,o),gn(n,a,s),vc(s)}),i&&r)throw new Error(n+' contains ".value" child '+Le(s)+" in addition to actual children.")}},tu=function(n,e){let t,s;for(t=0;t<e.length;t++){s=e[t];const r=St(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Ms(r[o]))throw new Error(n+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(mc);let i=null;for(t=0;t<e.length;t++){if(s=e[t],i!==null&&re(i,s))throw new Error(n+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},uo=function(n,e,t,s){const i=Ke(n,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];Q(e,(o,a)=>{const l=new D(o);if(gn(i,a,F(t,l)),fs(l)===".priority"&&!ho(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),tu(i,r)},nu=function(n,e,t){if(hn(e))throw new Error(Ke(n,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!ho(e))throw new Error(Ke(n,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},fo=function(n,e,t,s){if(!co(t))throw new Error(Ke(n,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},su=function(n,e,t,s){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),fo(n,e,t)},ft=function(n,e){if(I(e)===".info")throw new Error(n+" failed = Can't modify data under /.info/")},iu=function(n,e){const t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Ms(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!eu(t))throw new Error(Ke(n,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ru{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function yn(n,e){let t=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();t!==null&&!_s(r,t.path)&&(n.eventLists_.push(t),t=null),t===null&&(t={events:[],path:r}),t.events.push(i)}t&&n.eventLists_.push(t)}function _o(n,e,t){yn(n,t),po(n,s=>_s(s,e))}function oe(n,e,t){yn(n,t),po(n,s=>re(s,e)||re(e,s))}function po(n,e){n.recursionDepth_++;let t=!0;for(let s=0;s<n.eventLists_.length;s++){const i=n.eventLists_[s];if(i){const r=i.path;e(r)?(ou(n.eventLists_[s]),n.eventLists_[s]=null):t=!1}}t&&(n.eventLists_=[]),n.recursionDepth_--}function ou(n){for(let e=0;e<n.events.length;e++){const t=n.events[e];if(t!==null){n.events[e]=null;const s=t.getEventRunner();pt&&G("event: "+t.toString()),st(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mo="repo_interrupt",au=25;class lu{constructor(e,t,s,i){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new ru,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Zt(),this.transactionQueueTree_=new Ps,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function cu(n,e,t){if(n.stats_=us(n.repoInfo_),n.forceRestClient_||Ul())n.server_=new Jt(n.repoInfo_,(s,i,r,o)=>{Oi(n,s,i,r,o)},n.authTokenProvider_,n.appCheckProvider_),setTimeout(()=>Mi(n,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{H(t)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}n.persistentConnection_=new we(n.repoInfo_,e,(s,i,r,o)=>{Oi(n,s,i,r,o)},s=>{Mi(n,s)},s=>{uu(n,s)},n.authTokenProvider_,n.appCheckProvider_,t),n.server_=n.persistentConnection_}n.authTokenProvider_.addTokenChangeListener(s=>{n.server_.refreshAuthToken(s)}),n.appCheckProvider_.addTokenChangeListener(s=>{n.server_.refreshAppCheckToken(s.token)}),n.statsReporter_=zl(n.repoInfo_,()=>new qc(n.stats_,n.server_)),n.infoData_=new Bc,n.infoSyncTree_=new Di({startListening:(s,i,r,o)=>{let a=[];const l=n.infoData_.getNode(s._path);return l.isEmpty()||(a=Mt(n.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Ls(n,"connected",!1),n.serverSyncTree_=new Di({startListening:(s,i,r,o)=>(n.server_.listen(s,r,i,(a,l)=>{const c=o(a,l);oe(n.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{n.server_.unlisten(s,i)}})}function hu(n){const t=n.infoData_.getNode(new D(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function vn(n){return zh({timestamp:hu(n)})}function Oi(n,e,t,s,i){n.dataUpdateCount++;const r=new D(e);t=n.interceptServerDataCallback_?n.interceptServerDataCallback_(e,t):t;let o=[];if(i)if(s){const l=qt(t,c=>$(c));o=Wh(n.serverSyncTree_,r,l,i)}else{const l=$(t);o=eo(n.serverSyncTree_,r,l,i)}else if(s){const l=qt(t,c=>$(c));o=Lh(n.serverSyncTree_,r,l)}else{const l=$(t);o=Mt(n.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=tt(n,r)),oe(n.eventQueue_,a,o)}function Mi(n,e){Ls(n,"connected",e),e===!1&&pu(n)}function uu(n,e){Q(e,(t,s)=>{Ls(n,t,s)})}function Ls(n,e,t){const s=new D("/.info/"+e),i=$(t);n.infoData_.updateSnapshot(s,i);const r=Mt(n.infoSyncTree_,s,i);oe(n.eventQueue_,s,r)}function Fs(n){return n.nextWriteId_++}function du(n,e,t){const s=Bh(n.serverSyncTree_,e);return s!=null?Promise.resolve(s):n.server_.get(e).then(i=>{const r=$(i).withIndex(e._queryParams.getIndex());ns(n.serverSyncTree_,e,t,!0);let o;if(e._queryParams.loadsAllData())o=Mt(n.serverSyncTree_,e._path,r);else{const a=kt(n.serverSyncTree_,e);o=eo(n.serverSyncTree_,e._path,r,a)}return oe(n.eventQueue_,e._path,o),ln(n.serverSyncTree_,e,t,null,!0),r},i=>(Ft(n,"get for query "+H(e)+" failed: "+i),Promise.reject(new Error(i))))}function fu(n,e,t,s,i){Ft(n,"set",{path:e.toString(),value:t,priority:s});const r=vn(n),o=$(t,s),a=xs(n.serverSyncTree_,e),l=ro(o,a,r),c=Fs(n),u=Zr(n.serverSyncTree_,e,l,c,!0);yn(n.eventQueue_,u),n.server_.put(e.toString(),o.val(!0),(d,p)=>{const m=d==="ok";m||J("set at "+e+" failed: "+d);const x=xe(n.serverSyncTree_,c,!m);oe(n.eventQueue_,e,x),Pe(n,i,d,p)});const h=Ws(n,e);tt(n,h),oe(n.eventQueue_,h,[])}function _u(n,e,t,s){Ft(n,"update",{path:e.toString(),value:t});let i=!0;const r=vn(n),o={};if(Q(t,(a,l)=>{i=!1,o[a]=io(F(e,a),$(l),n.serverSyncTree_,r)}),i)G("update() called with empty data.  Don't do anything."),Pe(n,s,"ok",void 0);else{const a=Fs(n),l=Mh(n.serverSyncTree_,e,o,a);yn(n.eventQueue_,l),n.server_.merge(e.toString(),t,(c,u)=>{const h=c==="ok";h||J("update at "+e+" failed: "+c);const d=xe(n.serverSyncTree_,a,!h),p=d.length>0?tt(n,e):e;oe(n.eventQueue_,p,d),Pe(n,s,c,u)}),Q(t,c=>{const u=Ws(n,F(e,c));tt(n,u)}),oe(n.eventQueue_,e,[])}}function pu(n){Ft(n,"onDisconnectEvents");const e=vn(n),t=Zt();Kn(n.onDisconnect_,A(),(i,r)=>{const o=io(i,r,n.serverSyncTree_,e);it(t,i,o)});let s=[];Kn(t,A(),(i,r)=>{s=s.concat(Mt(n.serverSyncTree_,i,r));const o=Ws(n,i);tt(n,o)}),n.onDisconnect_=Zt(),oe(n.eventQueue_,A(),s)}function mu(n,e,t){n.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&Yn(n.onDisconnect_,e),Pe(n,t,s,i)})}function Li(n,e,t,s){const i=$(t);n.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&it(n.onDisconnect_,e,i),Pe(n,s,r,o)})}function gu(n,e,t,s,i){const r=$(t,s);n.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&it(n.onDisconnect_,e,r),Pe(n,i,o,a)})}function yu(n,e,t,s){if(Bn(t)){G("onDisconnect().update() called with empty data.  Don't do anything."),Pe(n,s,"ok",void 0);return}n.server_.onDisconnectMerge(e.toString(),t,(i,r)=>{i==="ok"&&Q(t,(o,a)=>{const l=$(a);it(n.onDisconnect_,F(e,o),l)}),Pe(n,s,i,r)})}function vu(n,e,t){let s;I(e._path)===".info"?s=ns(n.infoSyncTree_,e,t):s=ns(n.serverSyncTree_,e,t),_o(n.eventQueue_,e._path,s)}function Fi(n,e,t){let s;I(e._path)===".info"?s=ln(n.infoSyncTree_,e,t):s=ln(n.serverSyncTree_,e,t),_o(n.eventQueue_,e._path,s)}function go(n){n.persistentConnection_&&n.persistentConnection_.interrupt(mo)}function Cu(n){n.persistentConnection_&&n.persistentConnection_.resume(mo)}function Ft(n,...e){let t="";n.persistentConnection_&&(t=n.persistentConnection_.id+":"),G(t,...e)}function Pe(n,e,t,s){e&&st(()=>{if(t==="ok")e(null);else{const i=(t||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function yo(n,e,t){return xs(n.serverSyncTree_,e,t)||C.EMPTY_NODE}function js(n,e=n.transactionQueueTree_){if(e||Cn(n,e),ot(e)){const t=Co(n,e);_(t.length>0,"Sending zero length transaction queue"),t.every(i=>i.status===0)&&wu(n,Lt(e),t)}else ao(e)&&mn(e,t=>{js(n,t)})}function wu(n,e,t){const s=t.map(c=>c.currentWriteId),i=yo(n,e,s);let r=i;const o=i.hash();for(let c=0;c<t.length;c++){const u=t[c];_(u.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),u.status=1,u.retryCount++;const h=X(e,u.path);r=r.updateChild(h,u.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;n.server_.put(l.toString(),a,c=>{Ft(n,"transaction put response",{path:l.toString(),status:c});let u=[];if(c==="ok"){const h=[];for(let d=0;d<t.length;d++)t[d].status=2,u=u.concat(xe(n.serverSyncTree_,t[d].currentWriteId)),t[d].onComplete&&h.push(()=>t[d].onComplete(null,!0,t[d].currentOutputSnapshotResolved)),t[d].unwatcher();Cn(n,Os(n.transactionQueueTree_,e)),js(n,n.transactionQueueTree_),oe(n.eventQueue_,e,u);for(let d=0;d<h.length;d++)st(h[d])}else{if(c==="datastale")for(let h=0;h<t.length;h++)t[h].status===3?t[h].status=4:t[h].status=0;else{J("transaction at "+l.toString()+" failed: "+c);for(let h=0;h<t.length;h++)t[h].status=4,t[h].abortReason=c}tt(n,e)}},o)}function tt(n,e){const t=vo(n,e),s=Lt(t),i=Co(n,t);return bu(n,i,s),s}function bu(n,e,t){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=X(t,l.path);let u=!1,h;if(_(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)u=!0,h=l.abortReason,i=i.concat(xe(n.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=au)u=!0,h="maxretry",i=i.concat(xe(n.serverSyncTree_,l.currentWriteId,!0));else{const d=yo(n,l.path,o);l.currentInputSnapshot=d;const p=e[a].update(d.val());if(p!==void 0){gn("transaction failed: Data returned ",p,l.path);let m=$(p);typeof p=="object"&&p!=null&&pe(p,".priority")||(m=m.updatePriority(d.getPriority()));const L=l.currentWriteId,K=vn(n),me=ro(m,d,K);l.currentOutputSnapshotRaw=m,l.currentOutputSnapshotResolved=me,l.currentWriteId=Fs(n),o.splice(o.indexOf(L),1),i=i.concat(Zr(n.serverSyncTree_,l.path,me,l.currentWriteId,l.applyLocally)),i=i.concat(xe(n.serverSyncTree_,L,!0))}else u=!0,h="nodata",i=i.concat(xe(n.serverSyncTree_,l.currentWriteId,!0))}oe(n.eventQueue_,t,i),i=[],u&&(e[a].status=2,(function(d){setTimeout(d,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(h),!1,null))))}Cn(n,n.transactionQueueTree_);for(let a=0;a<s.length;a++)st(s[a]);js(n,n.transactionQueueTree_)}function vo(n,e){let t,s=n.transactionQueueTree_;for(t=I(e);t!==null&&ot(s)===void 0;)s=Os(s,t),e=P(e),t=I(e);return s}function Co(n,e){const t=[];return wo(n,e,t),t.sort((s,i)=>s.order-i.order),t}function wo(n,e,t){const s=ot(e);if(s)for(let i=0;i<s.length;i++)t.push(s[i]);mn(e,i=>{wo(n,i,t)})}function Cn(n,e){const t=ot(e);if(t){let s=0;for(let i=0;i<t.length;i++)t[i].status!==2&&(t[s]=t[i],s++);t.length=s,oo(e,t.length>0?t:void 0)}mn(e,s=>{Cn(n,s)})}function Ws(n,e){const t=Lt(vo(n,e)),s=Os(n.transactionQueueTree_,e);return Kh(s,i=>{On(n,i)}),On(n,s),lo(s,i=>{On(n,i)}),t}function On(n,e){const t=ot(e);if(t){const s=[];let i=[],r=-1;for(let o=0;o<t.length;o++)t[o].status===3?(_(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):t[o].status===1?(_(r===o-1,"All SENT items should be at beginning of queue."),r=o,t[o].status=3,t[o].abortReason="set"):(_(t[o].status===0,"Unexpected transaction status in abort"),t[o].unwatcher(),i=i.concat(xe(n.serverSyncTree_,t[o].currentWriteId,!0)),t[o].onComplete&&s.push(t[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?oo(e,void 0):t.length=r+1,oe(n.eventQueue_,Lt(e),i);for(let o=0;o<s.length;o++)st(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eu(n){let e="";const t=n.split("/");for(let s=0;s<t.length;s++)if(t[s].length>0){let i=t[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function Su(n){const e={};n.charAt(0)==="?"&&(n=n.substring(1));for(const t of n.split("&")){if(t.length===0)continue;const s=t.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):J(`Invalid query segment '${t}' in query '${n}'`)}return e}const ji=function(n,e){const t=Iu(n),s=t.namespace;t.domain==="firebase.com"&&Ee(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&t.domain!=="localhost"&&Ee("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||Pl();const i=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new br(t.host,t.secure,s,i,e,"",s!==t.subdomain),path:new D(t.pathString)}},Iu=function(n){let e="",t="",s="",i="",r="",o=!0,a="https",l=443;if(typeof n=="string"){let c=n.indexOf("//");c>=0&&(a=n.substring(0,c-1),n=n.substring(c+2));let u=n.indexOf("/");u===-1&&(u=n.length);let h=n.indexOf("?");h===-1&&(h=n.length),e=n.substring(0,Math.min(u,h)),u<h&&(i=Eu(n.substring(u,h)));const d=Su(n.substring(Math.min(n.length,h)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const p=e.slice(0,c);if(p.toLowerCase()==="localhost")t="localhost";else if(p.split(".").length<=2)t=p;else{const m=e.indexOf(".");s=e.substring(0,m).toLowerCase(),t=e.substring(m+1),r=s}"ns"in d&&(r=d.ns)}return{host:e,port:l,domain:t,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xu{constructor(e,t,s,i){this.eventType=e,this.eventRegistration=t,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+H(this.snapshot.exportVal())}}class Tu{constructor(e,t,s){this.eventRegistration=e,this.error=t,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bo{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return _(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nu{constructor(e,t){this._repo=e,this._path=t}cancel(){const e=new _e;return mu(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){ft("OnDisconnect.remove",this._path);const e=new _e;return Li(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){ft("OnDisconnect.set",this._path),is("OnDisconnect.set",e,this._path);const t=new _e;return Li(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){ft("OnDisconnect.setWithPriority",this._path),is("OnDisconnect.setWithPriority",e,this._path),nu("OnDisconnect.setWithPriority",t);const s=new _e;return gu(this._repo,this._path,e,t,s.wrapCallback(()=>{})),s.promise}update(e){ft("OnDisconnect.update",this._path),uo("OnDisconnect.update",e,this._path);const t=new _e;return yu(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs{constructor(e,t,s,i){this._repo=e,this._path=t,this._queryParams=s,this._orderByCalled=i}get key(){return T(this._path)?null:fs(this._path)}get ref(){return new Ie(this._repo,this._path)}get _queryIdentifier(){const e=bi(this._queryParams),t=cs(e);return t==="{}"?"default":t}get _queryObject(){return bi(this._queryParams)}isEqual(e){if(e=Se(e),!(e instanceof Bs))return!1;const t=this._repo===e._repo,s=_s(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return t&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+pc(this._path)}}class Ie extends Bs{constructor(e,t){super(e,t,new ys,!1)}get parent(){const e=Ar(this._path);return e===null?null:new Ie(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Rt{constructor(e,t,s){this._node=e,this.ref=t,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new D(e),s=rs(this.ref,e);return new Rt(this._node.getChild(t),s,j)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new Rt(i,rs(this.ref,s),j)))}hasChild(e){const t=new D(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Wi(n,e){return n=Se(n),n._checkNotDeleted("ref"),e!==void 0?rs(n._root,e):n._root}function rs(n,e){return n=Se(n),I(n._path)===null?su("child","path",e):fo("child","path",e),new Ie(n._repo,F(n._path,e))}function Bi(n){return n=Se(n),new Nu(n._repo,n._path)}function Ui(n,e){n=Se(n),ft("set",n._path),is("set",e,n._path);const t=new _e;return fu(n._repo,n._path,e,null,t.wrapCallback(()=>{})),t.promise}function ku(n,e){uo("update",e,n._path);const t=new _e;return _u(n._repo,n._path,e,t.wrapCallback(()=>{})),t.promise}function Ru(n){n=Se(n);const e=new bo(()=>{}),t=new wn(e);return du(n._repo,n,t).then(s=>new Rt(s,new Ie(n._repo,n._path),n._queryParams.getIndex()))}class wn{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){const s=t._queryParams.getIndex();return new xu("value",this,new Rt(e.snapshotNode,new Ie(t._repo,t._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new Tu(this,e,t):null}matches(e){return e instanceof wn?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function Au(n,e,t,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=t,c=(u,h)=>{Fi(n._repo,n,a),l(u,h)};c.userCallback=t.userCallback,c.context=t.context,t=c}const o=new bo(t,r||void 0),a=new wn(o);return vu(n._repo,n,a),()=>Fi(n._repo,n,a)}function Mn(n,e,t,s){return Au(n,"value",e,t,s)}Th(Ie);Dh(Ie);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Du="FIREBASE_DATABASE_EMULATOR_HOST",os={};let Pu=!1;function Ou(n,e,t,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=tr(r);n.repoInfo_=new br(e,o,n.repoInfo_.namespace,n.repoInfo_.webSocketOnly,n.repoInfo_.nodeAdmin,n.repoInfo_.persistenceKey,n.repoInfo_.includeNamespaceInQueryParams,!0,t),s&&(n.authTokenProvider_=s)}function Mu(n,e,t,s,i){let r=s||n.options.databaseURL;r===void 0&&(n.options.projectId||Ee("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),G("Using default host for project ",n.options.projectId),r=`${n.options.projectId}-default-rtdb.firebaseio.com`);let o=ji(r,i),a=o.repoInfo,l;typeof process<"u"&&ii&&(l=ii[Du]),l?(r=`http://${l}?ns=${a.namespace}`,o=ji(r,i),a=o.repoInfo):o.repoInfo.secure;const c=new Hl(n.name,n.options,e);iu("Invalid Firebase Database URL",o),T(o.path)||Ee("Database URL must point to the root of a Firebase Database (not including a child path).");const u=Fu(a,n,c,new $l(n,t));return new ju(u,n)}function Lu(n,e){const t=os[e];(!t||t[n.key]!==n)&&Ee(`Database ${e}(${n.repoInfo_}) has already been deleted.`),go(n),delete t[n.key]}function Fu(n,e,t,s){let i=os[e.name];i||(i={},os[e.name]=i);let r=i[n.toURLString()];return r&&Ee("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new lu(n,Pu,t,s),i[n.toURLString()]=r,r}class ju{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(cu(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Ie(this._repo,A())),this._rootInternal}_delete(){return this._rootInternal!==null&&(Lu(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Ee("Cannot call "+e+" on a deleted database.")}}function Wu(n=ml(),e){const t=ul(n,"database").getImmediate({identifier:e});if(!t._instanceStarted){const s=Zo("database");s&&Bu(t,...s)}return t}function Bu(n,e,t,s={}){n=Se(n),n._checkNotDeleted("useEmulator");const i=`${e}:${t}`,r=n._repoInternal;if(n._instanceStarted){if(i===n._repoInternal.repoInfo_.host&&zt(s,r.repoInfo_.emulatorOptions))return;Ee("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&Ee('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Ht(Ht.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:ea(s.mockUserToken,n.app.options.projectId);o=new Ht(a)}tr(e)&&fa(e),Ou(r,i,s,o)}function Uu(n){n=Se(n),n._checkNotDeleted("goOffline"),go(n._repo)}function $u(n){n=Se(n),n._checkNotDeleted("goOnline"),Cu(n._repo)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hu(n){Tl(pl),Qt(new wt("database",(e,{instanceIdentifier:t})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return Mu(s,i,r,t)},"PUBLIC").setMultipleInstances(!0)),_t(ri,oi,n),_t(ri,oi,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vu={".sv":"timestamp"};function qu(){return Vu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */we.prototype.simpleListen=function(n,e){this.sendRequest("q",{p:n},e)};we.prototype.echo=function(n,e){this.sendRequest("echo",{d:n},e)};Hu();function zu(n){const e="zhennanren-guest:"+n;let t="";try{t=localStorage.getItem(e)||""}catch{}if(!/^[a-f0-9]{32}$/.test(t)){t=Array.from(crypto.getRandomValues(new Uint8Array(16)),s=>s.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(e,t)}catch{}}return t}const Gu=n=>new Promise((e,t)=>{const s=new FileReader;s.onload=()=>e(String(s.result)),s.onerror=()=>t(s.error),s.readAsDataURL(new Blob([n],{type:"image/png"}))});class Qu{constructor(e,t){Y(this,"connected",!1);Y(this,"io",this);Y(this,"listeners",new Map);Y(this,"db");Y(this,"token");Y(this,"room");Y(this,"code","");Y(this,"mine",{});Y(this,"image");Y(this,"turn","");Y(this,"stops",[]);Y(this,"stopMine");Y(this,"joined",!1);Y(this,"ended",!1);Y(this,"announced",!1);Y(this,"timer");this.roomId=t,this.db=Wu(rr({databaseURL:e},t+Math.random())),this.token=zu(t),this.connect()}on(e,t){this.listeners.set(e,t)}fire(e,t){var s;(s=this.listeners.get(e))==null||s(t)}path(e){return Wi(this.db,`rooms/${this.roomId}/${e}`)}me(){return this.path("members/"+this.token)}connect(){return this.disconnect(),this.ended?this:($u(this.db),this.announced=!1,this.timer=window.setTimeout(()=>this.fire("connect_error",void 0),1e4),this.stops=[Mn(Wi(this.db,".info/connected"),e=>{window.clearTimeout(this.timer),e.val()?(this.connected=!0,this.joined?this.present().then(()=>this.emitState()).catch(()=>{}):this.announce()):this.connected&&(this.connected=!1,this.timer=window.setTimeout(()=>this.fire("disconnect","network"),3500))}),Mn(this.path("public"),e=>{const t=e.val();if(!t||!t.open)return this.finish();this.room=t,this.announce(),this.joined&&this.follow()},()=>this.finish())],this)}disconnect(){var e;return window.clearTimeout(this.timer),this.stops.forEach(t=>t()),this.stops=[],(e=this.stopMine)==null||e.call(this),this.stopMine=void 0,this.turn="",this.connected=!1,Uu(this.db),this}announce(){this.announced||!this.connected||!this.room||(this.announced=!0,this.fire("connect",void 0))}finish(){this.ended||(this.ended=!0,this.disconnect(),this.fire("session:ended",void 0))}async present(){await Bi(this.me()).update({on:!1}),await ku(this.me(),{on:!0})}async follow(){var t,s;const e=(t=this.room)==null?void 0:t.active;if(((e==null?void 0:e.turn)||"")!==this.turn&&(this.turn=(e==null?void 0:e.turn)||"",(s=this.stopMine)==null||s.call(this),this.stopMine=void 0,this.mine={},e)){const{turn:i}=e;let r=!0;const o=new Promise(a=>{this.stopMine=Mn(this.path(`answers/${i}/${this.token}`),l=>{this.mine=l.val()||{},a(),r||this.emitState()},()=>a())});if(await Promise.all([o,this.loadImage(e)]),r=!1,this.turn!==i)return}this.emitState()}async loadImage(e){var s;const t=e.media;if(!(!t||((s=this.image)==null?void 0:s.id)===t))for(let i=0;i<2;i++)try{const r=(await Ru(this.path("media/"+t))).val();typeof r=="string"&&/^data:image\/(jpeg|png);base64,/.test(r)&&(this.image={id:t,url:r});return}catch{await new Promise(r=>setTimeout(r,800))}}state(){var i;const e=this.room,t=e.active,s=Object.values(this.mine).map(r=>r.text).filter(r=>!!r);return{connected:!0,courseName:e.title,roomCode:this.code,participantCount:e.count,activeQuestion:t?{question:{id:t.id,type:t.type,title:t.title,options:t.options,allowMultiple:!!t.allowMultiple,isTrueFalse:!!t.isTrueFalse,correctIndices:t.correct},status:t.status,roundNumber:t.round,screenshotDataUrl:t.media&&((i=this.image)==null?void 0:i.id)===t.media?this.image.url:void 0,showCorrectAnswer:!!t.correct}:null,mySubmitted:Object.keys(this.mine).length>0,mySubmittedTexts:s}}emitState(){this.room&&this.joined&&!this.ended&&this.fire("session:state",this.state())}async join(e){const t=String(e.name||"").trim().slice(0,24),s=String(e.roomCode||"").trim();if(!t)return{ok:!1,error:"請填座號或暱稱。"};try{await Ui(this.me(),{name:t,code:s,at:Date.now(),on:!0})}catch{return{ok:!1,error:"課堂代碼不正確，請看投影幕上的 4 位數。"}}return this.code=s,this.joined=!0,await Bi(this.me()).update({on:!1}).catch(()=>{}),this.turn="",await this.follow(),{ok:!0,studentId:this.token,state:this.state()}}async submit(e){var r;const t=(r=this.room)==null?void 0:r.active;if(!t||!this.joined)return{ok:!1,error:"目前沒有題目。"};if(t.status!=="collecting")return{ok:!1,error:"老師已停止作答。"};if(!this.connected)return{ok:!1,error:"網路中斷，恢復後請再送一次。"};let s="0",i;if(t.type==="mcq")i={picks:e.selectedIndices};else if(t.type==="pin")i={x:e.x,y:e.y};else if(t.type==="drawing"){if(e.questionId!==t.id||e.roundNumber!==t.round||!(e.ink instanceof ArrayBuffer))return{ok:!1,error:"題目已更換，請確認目前題目。"};i={ink:await Gu(e.ink)}}else{const o=String(e.text||"").trim().slice(0,300);if(!o)return{ok:!1,error:"請先輸入內容。"};if(t.type==="wordcloud"){const a=Object.values(this.mine).map(l=>{var c;return(c=l.text)==null?void 0:c.toLowerCase()});if(a.includes(o.toLowerCase()))return{ok:!1,error:"這個關鍵字送過了，換一個吧。"};if(a.length>=3)return{ok:!1,error:"每題最多三個關鍵字。"};s=String(a.length)}i={text:o}}try{return await Ui(this.path(`answers/${t.turn}/${this.token}/${s}`),{...i,at:qu()}),{ok:!0,submittedTexts:i.text?Object.values(this.mine).map(a=>a.text).filter(Boolean):void 0}}catch{return{ok:!1,error:"沒有送出：老師可能剛停止作答或換題了。"}}}timeout(e){const t=s=>{let i=0;return Promise.race([s,new Promise((r,o)=>{i=window.setTimeout(()=>o(Error("timeout")),e)})]).finally(()=>window.clearTimeout(i))};return{emit:(s,i,r)=>{t(this.join(i)).then(o=>r(null,o),()=>r(Error("timeout")))},emitWithAck:(s,i)=>t(this.submit(i))}}emit(e,t,s){this.timeout(12e3).emitWithAck(e,t).then(s,()=>s({ok:!1,error:"網路不穩，請確認後再送一次。"}))}}const $i=({src:n,...e})=>{const[t,s]=E.useState(""),[i,r]=E.useState(0);return E.useEffect(()=>{r(0),s("");const o=window.setTimeout(()=>s(n),n.startsWith("data:")?0:Math.random()*800);return()=>window.clearTimeout(o)},[n]),E.useEffect(()=>{if(!i)return;const o=window.setTimeout(()=>s(`${n}${n.includes("?")?"&":"?"}retry=${i}`),500+Math.random()*1e3);return()=>window.clearTimeout(o)},[i,n]),t?f.jsx("img",{...e,src:t,onError:()=>i<2&&r(i+1)}):f.jsx("div",{className:"aspect-video w-full flex items-center justify-center text-xs text-outline",children:"圖片載入中…"})};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yu=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Hi=qi("WifiOff",Yu);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Xu=qi("ZoomIn",Ku),Ln=960,Fn=540,Ju=512*1024,se=3,Zu=["#25253b","#dc2626","#2563eb","#eab308","#8c3a22","#1b1c1a"],ed=({draftKey:n,backgroundDataUrl:e,disabled:t,submitted:s,onSubmit:i})=>{const r=E.useRef(null),o=E.useRef(null),a=E.useRef(!1),[l,c]=E.useState([]),[u,h]=E.useState("#dc2626"),[d,p]=E.useState(6),[m,x]=E.useState("loading"),[L,K]=E.useState(0),[me,ge]=E.useState(!1),[W,te]=E.useState(""),[He,ae]=E.useState(!1),le=t||me,Z=L&&e&&!e.startsWith("data:")?`${e}${e.includes("?")?"&":"?"}retry=${L}`:e,Oe=(y,R,B=0)=>{const{points:ne}=R;if(!(ne.length-B<2)){y.beginPath(),y.lineCap="round",y.lineJoin="round",y.strokeStyle=R.color,y.lineWidth=R.width,y.moveTo(ne[B].x,ne[B].y);for(let Ve=B+1;Ve<ne.length;Ve++)y.lineTo(ne[Ve].x,ne[Ve].y);y.stroke()}};E.useEffect(()=>{if(!Z||m!=="loading")return;const y=window.setTimeout(()=>x("error"),8e3);return()=>window.clearTimeout(y)},[Z,m,L]),E.useEffect(()=>{if(!n||!Z||m!=="error"||L>=2)return;const y=window.setTimeout(()=>{x("loading"),K(R=>R+1)},500+Math.random()*1e3);return()=>window.clearTimeout(y)},[n,Z,m,L]);const ie=y=>{var B;c(y);const R=(B=r.current)==null?void 0:B.getContext("2d");R&&(R.clearRect(0,0,Ln,Fn),y.forEach(ne=>Oe(R,ne)))};E.useEffect(()=>{if(n)try{const y=sessionStorage.getItem(n);y&&ie(JSON.parse(y))}catch{ae(!0)}},[n]);const fe=y=>{if(n)try{y.length?sessionStorage.setItem(n,JSON.stringify(y)):sessionStorage.removeItem(n),ae(!1)}catch{ae(!0)}},ce=y=>{const R=y.currentTarget.getBoundingClientRect();return{x:(y.clientX-R.left)/R.width*Ln,y:(y.clientY-R.top)/R.height*Fn}},jt=y=>{le||o.current||!y.isPrimary||(y.currentTarget.setPointerCapture(y.pointerId),o.current={points:[ce(y)],color:u,width:d})},Wt=y=>{const R=o.current;if(le||!R||!y.currentTarget.hasPointerCapture(y.pointerId))return;R.points.push(ce(y));const B=y.currentTarget.getContext("2d");B&&Oe(B,R,R.points.length-2)},at=y=>{if(!o.current||!y.isPrimary)return;const R=o.current;if(o.current=null,R.points.length>=2){if(!n){c(ne=>[...ne,R]);return}const B=[...l,R];c(B),fe(B)}},bn=async()=>{const y=r.current;if(!(!y||t||a.current||m!=="ready")){a.current=!0,ge(!0),te("");try{const R=await new Promise(B=>y.toBlob(B,"image/png"));if(!R||R.size>Ju){te("筆跡無法轉成圖片或檔案過大，請復原部分筆畫後再試。");return}te(await i(await R.arrayBuffer())||"")}catch{te("作品暫時無法送出，筆跡已保留，請再試一次。")}finally{a.current=!1,ge(!1)}}};return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-outline-variant bg-white",children:[Z&&f.jsx("img",{src:Z,alt:"原題底圖",onLoad:()=>x("ready"),onError:()=>x("error"),className:"absolute inset-0 w-full h-full object-contain pointer-events-none"},`${L}:${Z}`),f.jsx("canvas",{ref:r,width:Ln,height:Fn,onPointerDown:jt,onPointerMove:Wt,onPointerUp:at,onPointerCancel:at,className:"relative w-full aspect-video block touch-none cursor-crosshair"})]}),m!=="ready"&&f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-sm",role:"status",children:[f.jsx("span",{children:Z?m==="loading"?"正在載入投影片底圖…":"底圖載入失敗。你的筆跡仍在，請重新載入底圖。":"本題缺少底圖，請老師重新派題。"}),Z&&m==="error"&&f.jsx("button",{type:"button",onClick:()=>{x("loading"),K(y=>y+1)},className:" bg-surface-container px-3 py-1.5 font-medium",children:"重新載入底圖"})]}),f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-lowest p-3 border border-outline-variant",children:[f.jsx("div",{className:"flex items-center gap-2",children:Zu.map(y=>f.jsx("button",{type:"button",disabled:le,onClick:()=>h(y),className:`w-6 h-6 rounded-full border transition ${u===y?"ring-2 ring-primary ring-offset-2 scale-110":"border-outline-variant"}`,style:{backgroundColor:y}},y))}),f.jsxs("div",{className:"flex items-center gap-1.5",children:[[4,8,14].map(y=>f.jsx("button",{type:"button",disabled:le,onClick:()=>p(y),className:`px-2.5 py-1 text-xs font-medium ${d===y?"bg-primary text-white":"bg-surface-container text-on-surface-variant"}`,children:y===4?"細":y===8?"中":"粗"},y)),f.jsx("button",{type:"button",disabled:le||l.length===0,onClick:()=>{const y=l.slice(0,-1);ie(y),fe(y)},className:"p-1.5 bg-surface-container hover:bg-surface-high disabled:opacity-40 text-on-surface-variant",title:"復原",children:f.jsx(Ao,{className:"w-4 h-4"})}),f.jsx("button",{type:"button",disabled:le||l.length===0,onClick:()=>{ie([]),fe([])},className:"p-1.5 bg-surface-container hover:bg-[#ffd9db] disabled:opacity-40 text-on-surface-variant hover:text-[#a80008]",title:"重畫",children:f.jsx(Do,{className:"w-4 h-4"})})]})]}),He&&f.jsx("p",{role:"alert",children:"此瀏覽器無法保存草稿，交卷前請勿重新整理或關閉分頁。"}),W&&f.jsx("p",{role:"alert",className:"text-sm text-[#a80008]",children:W}),f.jsx("button",{type:"button",disabled:le||m!=="ready",onClick:bn,className:"w-full py-3.5 px-6 btn-go text-base tracking-wide",children:me?n?"正在確認收件，請勿關閉分頁…":"傳送中…":s?"更新手繪標註":"送出手繪標註"})]})},td=["A","B","C","D","E","F","G","H"],nd=["O","X"],jn=new URLSearchParams(window.location.search).get("code"),Vi=8e3,sd=12e3,ld=({cloud:n,connect:e})=>{const t=E.useRef(null),[s,i]=E.useState(()=>jn||sessionStorage.getItem("soil_room_code")||""),[r]=E.useState(()=>Array.from(crypto.getRandomValues(new Uint32Array(4)),g=>g.toString(16).padStart(8,"0")).join("")),[o,a]=E.useState(()=>localStorage.getItem("soil_student_name")||""),[l,c]=E.useState(!1),[u,h]=E.useState(!1),[d,p]=E.useState(""),[m,x]=E.useState(!1),[L,K]=E.useState(!1),[me,ge]=E.useState(!1),[W,te]=E.useState(null),He=E.useRef(!1);He.current=l;const[ae,le]=E.useState([]),[Z,Oe]=E.useState(""),[ie,fe]=E.useState([]),[ce,jt]=E.useState(null),[Wt,at]=E.useState(""),[bn,y]=E.useState(!1),R=E.useRef(null),B=g=>{at(g),window.setTimeout(()=>at(""),2200)};E.useEffect(()=>{const g=e?e():new Qu(n.api,n.room);t.current=g;const v=()=>{K(!1),ge(!0),c(!1),sessionStorage.removeItem("soil_room_code")};return g.on("connect",()=>{x(!0),K(!1),ge(!1),p("");const S=localStorage.getItem("soil_student_id"),k=localStorage.getItem("soil_student_name"),w=sessionStorage.getItem("soil_room_code");if(k&&w){if(jn&&jn!==w&&!He.current){sessionStorage.removeItem("soil_room_code");return}h(!0),g.timeout(Vi).emit("student:join",{name:k,roomCode:w,studentId:S||void 0,joinToken:r},(U,V)=>{if(h(!1),U)x(g.connected&&!He.current),p("重新加入逾時，請再試一次。");else if(V!=null&&V.ok&&V.state){V.studentId&&localStorage.setItem("soil_student_id",V.studentId);const No=V.state.activeQuestion?`${V.state.activeQuestion.question.id}#${V.state.activeQuestion.roundNumber}`:null;R.current=No,fe(V.state.mySubmittedTexts||[]),c(!0),te(V.state)}else sessionStorage.removeItem("soil_room_code"),c(!1),p((V==null?void 0:V.error)||"無法重新加入，請確認目前的課堂代碼。")})}}),g.on("disconnect",S=>{if(x(!1),S==="io server disconnect"){v();return}He.current&&K(!0)}),g.on("connect_error",()=>{p("暫時連不上課堂，請確認網路或重掃目前的 QR Code。")}),g.io.on("reconnect_failed",()=>{K(!1),p("無法連上課堂，請重新連線或重掃目前的 QR Code。")}),g.on("session:state",S=>{x(!0),K(!1),p("");const k=S.activeQuestion?`${S.activeQuestion.question.id}#${S.activeQuestion.roundNumber}`:null,w=k!==R.current;w?(R.current=k,le([]),Oe(""),fe(S.mySubmittedTexts||[]),jt(null),y(!1)):S.mySubmittedTexts&&fe(S.mySubmittedTexts),te(U=>({...S,mySubmitted:S.mySubmitted!==void 0?S.mySubmitted:w?!1:(U==null?void 0:U.mySubmitted)??!1}))}),g.on("session:count",S=>{typeof(S==null?void 0:S.participantCount)=="number"&&te(k=>k&&{...k,participantCount:S.participantCount})}),g.on("session:ended",()=>{v()}),()=>{g.disconnect()}},[r,n.api,n.room,e]);const ne=()=>{var g;p(""),K(!0),(g=t.current)==null||g.connect()},Ve=g=>{var S;if(g.preventDefault(),p(""),!((S=t.current)!=null&&S.connected)||!m){p("尚未連上課堂伺服器，請稍候再試");return}h(!0);const v=localStorage.getItem("soil_student_id")||void 0;t.current.timeout(Vi).emit("student:join",{name:o.trim(),roomCode:s.trim(),studentId:v,joinToken:r},(k,w)=>{if(h(!1),k){p("加入課堂逾時，請再試一次。");return}if(!(w!=null&&w.ok)||!w.state){p((w==null?void 0:w.error)||"加入失敗，請確認課堂代碼");return}w.studentId&&localStorage.setItem("soil_student_id",w.studentId),localStorage.setItem("soil_student_name",o.trim()),sessionStorage.setItem("soil_room_code",s.trim()),R.current=w.state.activeQuestion?`${w.state.activeQuestion.question.id}#${w.state.activeQuestion.roundNumber}`:null,fe(w.state.mySubmittedTexts||[]),te(w.state),window.setTimeout(()=>c(!0),jo())})},Us=E.useRef(null),Bt=l?(W==null?void 0:W.activeQuestion)??null:null;E.useEffect(()=>{const g=Us.current;if(Us.current=Bt,!Bt)return;const{question:v,roundNumber:S,status:k,showCorrectAnswer:w}=Bt;(g==null?void 0:g.question.id)!==v.id?$s(Po(v),"換你了！","hero"):g.roundNumber!==S?$s(`第 ${S} 輪`,"再選一次！","echo"):!g.showCorrectAnswer&&w&&ae.length?[...v.correctIndices||[]].sort().join()===[...ae].sort().join()?Hs("答對了！","真有你的","grin"):Hs("差一點！","看看正解是哪一個","wink"):g.status==="collecting"&&k==="closed"&&lt("停！","ink")},[Bt,ae]);const Eo=(g,v)=>{le(v?S=>S.includes(g)?S.filter(k=>k!==g):[...S,g]:[g])},So=()=>{!t.current||ae.length===0||t.current.emit("student:submit_mcq",{selectedIndices:ae},g=>{g!=null&&g.ok?(te(v=>v&&{...v,mySubmitted:!0}),lt("收到！"),B("老師停止前都可以改")):B((g==null?void 0:g.error)||"送出失敗")})},Io=g=>{var k;g.preventDefault();const v=Z.trim();if(!t.current||!v)return;if(((k=W==null?void 0:W.activeQuestion)==null?void 0:k.question.type)==="wordcloud"){if(ie.some(w=>w.trim().toLowerCase()===v.toLowerCase())){B("你已送過這個關鍵字，請輸入其他詞彙");return}if(ie.length>=se){B(`本題文字雲最多可送出 ${se} 個關鍵字`);return}}t.current.emit("student:submit_text",{text:v},w=>{w!=null&&w.submittedTexts&&fe(w.submittedTexts),w!=null&&w.ok?(te(U=>U&&{...U,mySubmitted:!0}),w.submittedTexts||fe(U=>[v,...U]),Oe(""),lt("收到！")):B((w==null?void 0:w.error)||"送出失敗")})},xo=()=>{!t.current||!ce||t.current.emit("student:submit_pin",{x:ce.x,y:ce.y},g=>{g!=null&&g.ok?(te(v=>v&&{...v,mySubmitted:!0}),lt("收到！")):B((g==null?void 0:g.error)||"送出失敗")})},To=async g=>{const v=t.current,S=W==null?void 0:W.activeQuestion;if(!S)return"本題已結束。";if(!(v!=null&&v.connected)||!m||u)return"尚未連回課堂，筆跡已保留。";const{question:k,roundNumber:w}=S;try{const U=await v.timeout(sd).emitWithAck("student:submit_drawing",{ink:g,questionId:k.id,roundNumber:w});if(!(U!=null&&U.ok))return(U==null?void 0:U.error)||"傳送失敗，筆跡已保留。";R.current===`${k.id}#${w}`&&(te(V=>V&&{...V,mySubmitted:!0}),lt("收到！"))}catch{return"收件確認逾時，筆跡已保留，可以再送一次。"}};if(me)return f.jsxs("div",{className:"min-h-dvh bg-primary text-white flex flex-col",children:[f.jsx("img",{src:"./img/grin.webp",alt:"真南人笑著指向你",className:"w-full aspect-video max-h-[52vh] object-cover object-[29%_0] border-b-4 border-secondary"}),f.jsxs("div",{className:"w-full max-w-md mx-auto px-5 py-8 space-y-4",children:[f.jsx("p",{className:"slant inline-block bg-go px-5 py-1 font-black",children:"下課囉！"}),f.jsxs("h1",{className:"font-headline text-4xl leading-tight on-ink",children:["謝謝大家，",f.jsx("br",{}),"下次見"]}),f.jsx("p",{className:"leading-relaxed",children:"這堂課的互動已經關閉，可以直接關掉這個網頁。"})]})]});if(!l||!W)return f.jsxs("div",{className:"min-h-dvh bg-primary text-white flex flex-col md:grid md:grid-cols-[1.15fr_1fr]",children:[f.jsx("img",{src:"./img/hero.webp",alt:"真南人從速度線中跳出來，指著你",className:"block w-full bg-white object-cover object-[52%_0] h-[max(56vw,34dvh)] max-h-[46dvh] md:h-full md:max-h-none md:min-h-dvh"}),f.jsxs("form",{onSubmit:Ve,className:"w-full max-w-md mx-auto px-5 pt-5 pb-9 grid gap-4 content-start md:content-center",children:[f.jsxs("div",{children:[f.jsx("h1",{className:"font-headline text-[clamp(2.6rem,12vw,3.6rem)] leading-[1.05] on-ink",children:"真南人的課堂"}),f.jsx("p",{className:"mt-2",children:"不用裝 App，填好就進教室"})]}),!m&&f.jsxs("div",{className:"flex items-center gap-2 bg-white text-primary text-sm font-bold py-2 px-3",children:[f.jsx(Hi,{className:"w-4 h-4 shrink-0"}),f.jsx("span",{children:d?"尚未連上課堂":"正在連線到課堂…"}),d&&f.jsx("button",{type:"button",onClick:ne,className:"ml-auto underline",children:"重新連線"})]}),f.jsxs("div",{className:"grid grid-cols-[1fr_1.7fr] gap-3",children:[f.jsxs("label",{className:"block text-sm font-bold",children:["課堂代碼",f.jsx("input",{type:"text",inputMode:"numeric",maxLength:6,required:!0,value:s,onChange:g=>i(g.target.value),placeholder:"4821",className:"mt-1 h-14 w-full border-[3px] border-primary bg-white px-2 text-center font-code text-3xl text-primary placeholder:text-surface-high"})]}),f.jsxs("label",{className:"block text-sm font-bold",children:["座號或暱稱",f.jsx("input",{type:"text",maxLength:24,required:!0,value:o,onChange:g=>a(g.target.value),placeholder:"例如：12 號",className:"mt-1 h-14 w-full border-[3px] border-primary bg-white px-3 text-lg font-bold text-primary placeholder:font-normal placeholder:text-outline"})]})]}),f.jsx("p",{className:"-mt-2 text-sm",children:"不用寫全名，寫座號老師就認得你。"}),d&&f.jsx("div",{role:"alert",className:"font-bold text-primary-fixed",children:d}),f.jsx("button",{type:"submit",disabled:u||!m,className:"btn-go w-full py-3.5 text-lg",children:u?"加入中…":"進入課堂"})]})]});const b=W.activeQuestion,ye=(b==null?void 0:b.status)==="closed";return f.jsxs("div",{className:"min-h-screen bg-white text-on-surface flex flex-col selection:bg-primary-fixed selection:text-primary",children:[f.jsx("header",{className:"sticky top-0 z-40 w-full bg-primary text-white",children:f.jsxs("div",{className:"flex justify-between items-center w-full max-w-md mx-auto px-4 py-2.5 gap-3 font-bold",children:[f.jsx("h1",{className:"text-sm truncate",children:W.courseName}),f.jsxs("div",{className:"flex items-center gap-3 shrink-0 text-sm",children:[f.jsx("span",{className:"bg-primary-fixed text-primary px-2 py-0.5",children:o}),f.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[f.jsx("span",{className:`w-2 h-2 rounded-full ${m?"bg-primary-fixed":"bg-outline"}`}),f.jsxs("span",{children:[W.participantCount," 人"]})]})]})]})}),f.jsxs("main",{className:"flex-1 w-full max-w-md mx-auto px-4 pt-4 pb-8 flex flex-col gap-5",children:[!m&&f.jsxs("div",{className:"flex items-center justify-center gap-2 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed text-xs font-medium py-2.5 px-3.5",children:[f.jsx(Hi,{className:"w-4 h-4 shrink-0"}),f.jsx("span",{children:d||(L?"與課堂連線中斷，正在重新連線…":"已與課堂斷線")}),d&&f.jsx("button",{type:"button",onClick:ne,className:"ml-auto font-semibold underline",children:"重新連線"})]}),b?f.jsxs(f.Fragment,{children:[f.jsxs("section",{className:"flex flex-col gap-3",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("span",{className:"slant inline-flex items-center px-4 py-1 text-sm font-black bg-go text-white",children:[b.question.type==="mcq"?b.question.isTrueFalse?"是非":b.question.allowMultiple?"多選":"單選":b.question.type==="wordcloud"?"文字雲":b.question.type==="short_answer"?"簡答":b.question.type==="pin"?"點圖":"手繪",b.roundNumber>1?`・第 ${b.roundNumber} 輪`:""]}),ye?f.jsx("span",{className:"text-xs font-medium text-outline",children:"已停止作答"}):f.jsxs("div",{className:"inline-flex items-center gap-1.5 text-xs font-medium text-primary",children:[f.jsxs("span",{className:"relative flex h-2 w-2",children:[f.jsx("span",{className:"animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"}),f.jsx("span",{className:"relative inline-flex rounded-full h-2 w-2 bg-secondary"})]}),f.jsx("span",{children:W.mySubmitted?"已作答・開放中":"開放作答中"})]})]}),f.jsx("h2",{className:"font-headline text-[1.7rem] leading-snug text-on-surface",children:b.question.title}),b.screenshotDataUrl&&b.question.type!=="drawing"&&b.question.type!=="pin"&&f.jsxs("div",{className:"flex flex-col gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>y(!0),className:"group relative w-full aspect-video rounded-lg overflow-hidden border border-outline-variant bg-surface-low focus:outline-none transition-transform active:scale-[0.99]",children:[f.jsx($i,{src:b.screenshotDataUrl,alt:"簡報畫面",className:"w-full h-full object-contain"}),f.jsx("div",{className:"absolute bottom-2 right-2 bg-surface text-on-surface-variant p-1.5 border border-outline-variant",children:f.jsx(Xu,{className:"w-4 h-4"})})]}),f.jsx("p",{className:"text-xs text-on-surface-variant text-center",children:"點擊簡報圖片可放大檢視"})]})]}),b.question.type==="mcq"&&f.jsxs(f.Fragment,{children:[f.jsx("section",{"aria-label":"作答選項",className:"flex flex-col gap-4 px-1",children:(b.question.options||["A","B","C","D"]).map((g,v)=>{var U;const S=Vs[v%Vs.length],k=ae.includes(v),w=b.showCorrectAnswer&&!!((U=b.question.correctIndices)!=null&&U.includes(v));return f.jsxs("button",{type:"button",disabled:ye,"aria-pressed":k,onClick:()=>Eo(v,b.question.allowMultiple),style:{background:S.bg,color:S.fg},className:`w-full min-h-[4.6rem] text-left flex items-center gap-4 border-[3px] border-primary px-4 py-3 transition-transform active:scale-[0.98] ${k?"shadow-[0_0_0_4px_#fff,0_0_0_9px_#0a0a0f]":""} ${b.showCorrectAnswer&&!w?"opacity-35":""}`,children:[f.jsx("span",{className:"font-code text-3xl leading-none w-7 text-center shrink-0",children:b.question.isTrueFalse?nd[v]||v+1:td[v]||v+1}),f.jsx("span",{className:"flex-1 text-xl font-black leading-snug",children:g}),w?f.jsxs("span",{className:"inline-flex items-center gap-1 bg-primary text-white px-2 py-1 text-sm font-black shrink-0",children:[f.jsx(Oo,{className:"w-4 h-4"}),"正解"]}):k&&f.jsx(Mo,{className:"w-7 h-7 shrink-0",strokeWidth:4})]},v)})}),f.jsxs("section",{className:"mt-auto pt-2 flex flex-col items-center gap-2.5",children:[f.jsx("button",{type:"button",disabled:ye||ae.length===0,onClick:So,className:"w-full py-3.5 px-6 btn-go text-base tracking-wide",children:W.mySubmitted?"更新答案":"送出答案"}),f.jsx("p",{className:"text-xs text-on-surface-variant text-center",children:"老師結束作答前皆可隨時修改答案"})]})]}),(b.question.type==="wordcloud"||b.question.type==="short_answer")&&(()=>{const g=b.question.type==="wordcloud",v=g&&ie.length>=se,S=Math.max(0,se-ie.length);return f.jsxs("form",{onSubmit:Io,className:"flex flex-col gap-3 flex-1",children:[g?f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex items-center justify-between text-xs",children:[f.jsx("span",{className:"text-on-surface-variant",children:v?`已達本題上限（${se}/${se}）`:`還可送出 ${S} 個不同關鍵字`}),f.jsxs("span",{className:` px-2.5 py-0.5 font-semibold ${v?"bg-surface-container text-outline":"bg-primary-fixed text-primary"}`,children:[ie.length," / ",se]})]}),f.jsx("input",{type:"text",maxLength:40,disabled:ye||v,value:Z,onChange:k=>Oe(k.target.value),placeholder:v?`已達本題上限（${se}/${se}）`:"輸入 1–2 個關鍵字（每人最多 3 次）",className:"w-full rounded-xl bg-surface-lowest border border-outline-variant focus:border-primary focus:outline-none disabled:bg-surface-low disabled:text-outline px-4 py-3.5 text-base text-on-surface"})]}):f.jsx("textarea",{rows:4,maxLength:300,disabled:ye,value:Z,onChange:k=>Oe(k.target.value),placeholder:"寫下你的想法、疑問或實務案例...",className:"w-full rounded-xl bg-surface-lowest border border-outline-variant focus:border-primary focus:outline-none p-4 text-base text-on-surface resize-none"}),ie.length>0&&f.jsxs("div",{className:"rounded-xl bg-surface-low border border-outline-variant p-3.5",children:[f.jsx("div",{className:"text-xs text-on-surface-variant mb-2",children:g?`你已送出的關鍵字（${ie.length}/${se}）：`:"你剛才送出的內容："}),f.jsx("div",{className:"flex flex-wrap gap-1.5",children:ie.map((k,w)=>f.jsx("span",{className:" bg-primary-fixed text-primary px-3 py-1 text-xs font-medium",children:k},`${k}-${w}`))})]}),f.jsxs("div",{className:"mt-auto pt-2 flex flex-col items-center gap-2",children:[f.jsx("button",{type:"submit",disabled:ye||v||!Z.trim(),className:"w-full py-3.5 px-6 btn-go text-base tracking-wide",children:v?`已達送出上限（${se}/${se}）`:"送出回答"}),f.jsx("p",{className:"text-xs text-on-surface-variant text-center",children:g?`每人最多可送出 ${se} 個不同關鍵字，送出後將即時顯示於課堂投影畫面`:"送出後將即時顯示於課堂投影畫面"})]})]})})(),b.question.type==="pin"&&f.jsxs("div",{className:"space-y-4",children:[f.jsxs("div",{onClick:g=>{if(ye)return;const v=g.currentTarget.getBoundingClientRect(),S=Math.max(0,Math.min(1,(g.clientX-v.left)/v.width)),k=Math.max(0,Math.min(1,(g.clientY-v.top)/v.height));jt({x:S,y:k})},className:"relative w-full rounded-xl overflow-hidden border-2 border-outline-variant bg-surface-lowest cursor-crosshair select-none",children:[b.screenshotDataUrl?f.jsx($i,{src:b.screenshotDataUrl,alt:"點擊圖片標記位置",draggable:!1,className:"w-full block select-none"}):f.jsx("div",{className:"aspect-video flex items-center justify-center text-xs text-outline",children:"無底圖"}),ce&&f.jsx("div",{style:{left:`${ce.x*100}%`,top:`${ce.y*100}%`},className:"absolute -translate-x-1/2 -translate-y-full pointer-events-none",children:f.jsx(Lo,{className:"w-8 h-8 text-primary fill-[#d4000a] drop-shadow-md"})})]}),f.jsx("p",{className:"text-xs text-on-surface-variant text-center",children:ce?"可再點其他位置調整標點，確認後按下方送出":"請直接點擊上方圖片標記你的答案位置"}),f.jsx("button",{type:"button",disabled:ye||!ce,onClick:xo,className:"w-full py-3.5 px-6 btn-go text-base tracking-wide",children:W.mySubmitted?"更新標點位置":"送出標點位置"})]}),b.question.type==="drawing"&&f.jsx(ed,{draftKey:`zhennanren-ink:${n.room}:${b.question.id}:${b.roundNumber}`,backgroundDataUrl:b.screenshotDataUrl,disabled:!!ye,submitted:!!W.mySubmitted,onSubmit:To},`${b.question.id}#${b.roundNumber}#${b.screenshotDataUrl||""}`)]}):f.jsxs("div",{className:"-mx-4 -mt-4 flex-1",children:[f.jsx("img",{src:"./img/wink.webp",alt:"真南人指著你",className:"block w-full aspect-video object-cover border-b-4 border-primary"}),f.jsxs("div",{className:"lines px-5 py-12 text-center space-y-3",children:[f.jsx("h2",{className:"font-headline text-3xl leading-tight",children:m?"收到，你進教室了！":"連線中斷中…"}),f.jsx("p",{className:"inline-block bg-white px-2 leading-relaxed",children:m?"先看投影片，題目來了，這裡會自動跳出來。":"正在重新連線。老師如果已經下課，這裡會自動換成下課畫面。"})]})]})]}),bn&&(b==null?void 0:b.screenshotDataUrl)&&f.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-on-surface/75 p-4",onClick:()=>y(!1),children:f.jsxs("div",{className:"relative w-full max-w-2xl bg-surface rounded-xl overflow-hidden border border-outline-variant",onClick:g=>g.stopPropagation(),children:[f.jsx("button",{type:"button",onClick:()=>y(!1),className:"absolute top-3 right-3 z-10 bg-surface text-on-surface p-1.5 border border-outline-variant hover:bg-surface-container",children:f.jsx(Fo,{className:"w-5 h-5"})}),f.jsx("img",{src:b.screenshotDataUrl,alt:"放大簡報畫面",className:"w-full max-h-[82vh] object-contain bg-surface-low"})]})}),Wt&&f.jsx("div",{className:"fixed bottom-24 left-1/2 -translate-x-1/2 z-50 w-max max-w-[92vw] border-[3px] border-primary-fixed bg-primary text-white font-bold px-5 py-2.5",children:Wt})]})};export{ld as StudentPage};
