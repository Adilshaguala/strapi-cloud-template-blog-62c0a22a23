import{r as m,fk as xe,j as d,fl as ue,fm as ra,fn as Bi,fo as le,fp as Ne,fq as Bt,fr as It,fs as ia,cc as tn,ft as oa,fu as sa,fv as cc,fw as dc,fx as aa,dd as la,fy as Ni,fz as Fi,fA as ha,fB as uc,fC as Gr,fD as ca,fE as Ho,fF as fc,fG as pc,l as $,fH as da,fI as R,fJ as gc,fK as mc,fL as bc,fM as xc,fN as ua,fO as fa,fP as pa,fQ as ga,cU as $e,fR as ma,fS as vc,fT as wc,fU as jt,fV as yc,fW as $c,fX as Cc,fY as Sc,fZ as kc,f_ as Mc,f$ as Ac,g0 as ba,g1 as jc,g2 as Rc,g3 as Dc,g4 as Tc,g5 as Hi,g6 as Oc,g7 as Ec,g8 as Ic,g9 as Pc,ga as Lc,gb as xa,gc as zc,gd as Vc,ge as Bc,gf as Nc,gg as nn,gh as Fc,gi as Hc,gj as Wc,gk as qc,gl as Kc,gm as Uc,gn as Gc,go as Yc,gp as Qc,gq as Yr,gr as Wi,gs as Jc,gt as Qr,gu as Jr,gv as Xc,gw as _c,gx as Zc,gy as ed,gz as td,gA as nd,gB as rd,gC as va,gD as id,gE as wa,gF as od,gG as sd,gH as ad,gI as ld,gJ as hd,gK as cd,gL as dd,gM as ud,gN as fd,gO as pd,gP as gd,gQ as md,gR as bd,gS as xd,gT as vd,gU as wd,gV as yd,gW as $d,gX as Cd,gY as Sd,gZ as kd,g_ as Md,g$ as Ad,h0 as jd,h1 as Rd,h2 as Dd,h3 as Td,h4 as ya,h5 as Od,h6 as Ed,h7 as Id,h8 as Pd,a as On,cR as Ld,h9 as zd,ha as Vd,hb as Bd,hc as Nd,R as Fd,Q as Wo,P as Hd}from"./strapi-BHGBtA4P.js";import{u as Wd}from"./index-w8_l4Ko1.js";var qd=function(n){if(typeof document>"u")return null;var e=Array.isArray(n)?n[0]:n;return e.ownerDocument.body},Lt=new WeakMap,Hn=new WeakMap,Wn={},Er=0,$a=function(n){return n&&(n.host||$a(n.parentNode))},Kd=function(n,e){return e.map(function(t){if(n.contains(t))return t;var r=$a(t);return r&&n.contains(r)?r:(console.error("aria-hidden",t,"in not contained inside",n,". Doing nothing"),null)}).filter(function(t){return!!t})},Ud=function(n,e,t,r){var i=Kd(e,Array.isArray(n)?n:[n]);Wn[t]||(Wn[t]=new WeakMap);var o=Wn[t],s=[],a=new Set,l=new Set(i),c=function(u){!u||a.has(u)||(a.add(u),c(u.parentNode))};i.forEach(c);var h=function(u){!u||l.has(u)||Array.prototype.forEach.call(u.children,function(f){if(a.has(f))h(f);else try{var p=f.getAttribute(r),g=p!==null&&p!=="false",b=(Lt.get(f)||0)+1,x=(o.get(f)||0)+1;Lt.set(f,b),o.set(f,x),s.push(f),b===1&&g&&Hn.set(f,!0),x===1&&f.setAttribute(t,"true"),g||f.setAttribute(r,"true")}catch(v){console.error("aria-hidden: cannot operate on ",f,v)}})};return h(e),a.clear(),Er++,function(){s.forEach(function(u){var f=Lt.get(u)-1,p=o.get(u)-1;Lt.set(u,f),o.set(u,p),f||(Hn.has(u)||u.removeAttribute(r),Hn.delete(u)),p||u.removeAttribute(t)}),Er--,Er||(Lt=new WeakMap,Lt=new WeakMap,Hn=new WeakMap,Wn={})}},Ca=function(n,e,t){t===void 0&&(t="data-aria-hidden");var r=Array.from(Array.isArray(n)?n:[n]),i=qd(n);return i?(r.push.apply(r,Array.from(i.querySelectorAll("[aria-live]"))),Ud(r,i,t,"aria-hidden")):function(){return null}};function Gd(n){const e=`${n}CollectionProvider`,[t,r]=oa(e),[i,o]=t(e,{collectionRef:{current:null},itemMap:new Map,listeners:new Set}),s=p=>{const{scope:g,children:b}=p,x=m.useRef(null),v=m.useRef(new Map).current,w=m.useRef(new Set).current;return d.jsx(i,{scope:g,itemMap:v,collectionRef:x,listeners:w,children:b})};s.displayName=e;const a=`${n}CollectionSlot`,l=m.forwardRef((p,g)=>{const{scope:b,children:x}=p,v=o(a,b),w=xe(g,v.collectionRef);return d.jsx(Gr,{ref:w,children:x})});l.displayName=a;const c=`${n}CollectionItemSlot`,h="data-radix-collection-item",u=m.forwardRef((p,g)=>{const{scope:b,children:x,...v}=p,w=m.useRef(null),y=xe(g,w),C=o(c,b);return m.useEffect(()=>{const k=Array.from(C.itemMap.values());return C.itemMap.set(w,{ref:w,...v}),C.listeners.forEach(S=>S(Array.from(C.itemMap.values()),k)),()=>{const S=Array.from(C.itemMap.values());C.itemMap.delete(w),C.listeners.forEach(A=>A(Array.from(C.itemMap.values()),S))}}),d.jsx(Gr,{[h]:"",ref:y,children:x})});u.displayName=c;function f(p){const g=o(`${n}CollectionConsumer`,p),b=m.useCallback(()=>{const v=g.collectionRef.current;if(!v)return[];const w=Array.from(v.querySelectorAll(`[${h}]`));return Array.from(g.itemMap.values()).sort((y,C)=>w.indexOf(y.ref.current)-w.indexOf(C.ref.current))},[g.collectionRef,g.itemMap]),x=m.useCallback(v=>(g.listeners.add(v),()=>g.listeners.delete(v)),[g.listeners]);return{getItems:b,subscribe:x}}return[{Provider:s,Slot:l,ItemSlot:u},f,r]}const Ir=new Map;function Yd(n,e){const t=n+(e?Object.entries(e).sort((i,o)=>i[0]<o[0]?-1:1).join():"");if(Ir.has(t))return Ir.get(t);const r=new Intl.Collator(n,e);return Ir.set(t,r),r}function qi(n,e){const t=Yd(n,{usage:"search",...e});return{startsWith(r,i){return i.length===0?!0:(r=r.normalize("NFC"),i=i.normalize("NFC"),t.compare(r.slice(0,i.length),i)===0)},endsWith(r,i){return i.length===0?!0:(r=r.normalize("NFC"),i=i.normalize("NFC"),t.compare(r.slice(-i.length),i)===0)},contains(r,i){if(i.length===0)return!0;r=r.normalize("NFC"),i=i.normalize("NFC");let o=0;const s=i.length;for(;o+s<=r.length;o++){const a=r.slice(o,o+s);if(t.compare(i,a)===0)return!0}return!1}}}const Qd=n=>{const e=m.useRef();return m.useEffect(()=>{e.current=n}),e.current},Sa=m.forwardRef(({children:n,estimatedItemSize:e=40,overscan:t=5,getItemCount:r,onViewportChange:i,...o},s)=>{const a=m.useRef(null),l=xe(s,a,i),c=m.useMemo(()=>m.Children.toArray(n),[n]),h=Wd({count:r(),getScrollElement:()=>a.current,estimateSize:()=>e,overscan:t}),u=h.getVirtualItems();return d.jsxs(d.Fragment,{children:[d.jsx("style",{dangerouslySetInnerHTML:{__html:"[data-radix-combobox-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-combobox-viewport]::-webkit-scrollbar{display:none}"}}),d.jsx(ue.div,{"data-radix-combobox-viewport":"",role:"presentation",...o,ref:l,style:{position:"relative",flex:1,overflow:"auto",...o.style},children:d.jsx("div",{style:{height:`${h.getTotalSize()}px`,width:"100%",position:"relative"},children:u.map(f=>{const p=c[f.index];return d.jsx("div",{"data-index":f.index,ref:h.measureElement,style:{position:"absolute",top:0,left:0,width:"100%",transform:`translateY(${f.start}px)`},children:p},f.key)})})})]})});Sa.displayName="VirtualizedViewport";const Jd=[" ","Enter","ArrowUp","ArrowDown"],Xd=["Enter"],_d=n=>!!(n.length===1&&n.match(/\S| /)),ka="Combobox",[Rt,En]=Gd(ka),[Zd,it]=la(ka),eu=({children:n})=>d.jsx(aa,{children:d.jsx(Rt.Provider,{scope:void 0,children:n})}),tu=n=>typeof n=="string"?n==="none"?{type:n,filter:void 0}:{type:n,filter:"startsWith"}:n,nu=n=>{const{allowCustomValue:e=!1,autocomplete:t="none",children:r,open:i,defaultOpen:o,onOpenChange:s,value:a,defaultValue:l,onValueChange:c,disabled:h,required:u=!1,locale:f="en-EN",onTextValueChange:p,textValue:g,defaultTextValue:b,filterValue:x,defaultFilterValue:v,onFilterValueChange:w,isPrintableCharacter:y=_d,visible:C=!1,virtualized:k="auto",estimatedItemSize:S=40,overscan:A=5}=n,[L,z]=m.useState(null),[P,G]=m.useState(null),[V,I]=m.useState(null),[B,_]=m.useState(null),[Z=!1,N]=Bt({prop:i,defaultProp:o,onChange:s}),[W,J]=Bt({prop:a,defaultProp:l,onChange:c}),[X,ge]=Bt({prop:g,defaultProp:e&&!b?a:b,onChange:p}),[ne,me]=Bt({prop:x,defaultProp:v,onChange:w}),be=It(),he=m.useCallback((E,q)=>{var U;const F=q.map(K=>K.ref.current),[Y,...ee]=F,[Ae]=ee.slice(-1),Ee=B??((U=q.find(K=>K.value===W))==null?void 0:U.ref.current);for(const K of E){if(K===Ee)return;if(K?.scrollIntoView({block:"nearest"}),K===Y&&P&&(P.scrollTop=0),K===Ae&&P&&(P.scrollTop=P.scrollHeight),_(K),t==="both"){const Le=q.find($t=>$t.ref.current===K);Le&&ge(Le.textValue)}if(K!==Ee)return}},[t,ge,P,B,W]),Oe=tu(t);return m.useEffect(()=>{t!=="both"&&_(null)},[X,t]),m.useEffect(()=>{if(V&&L)return Ca([V,L])},[V,L]),d.jsx(eu,{children:d.jsx(Zd,{allowCustomValue:e,autocomplete:Oe,required:u,trigger:L,onTriggerChange:z,contentId:be,value:W,onValueChange:J,open:Z,onOpenChange:N,disabled:h,locale:f,focusFirst:he,textValue:X,onTextValueChange:ge,onViewportChange:G,onContentChange:I,visuallyFocussedItem:B,filterValue:ne,onFilterValueChange:me,onVisuallyFocussedItemChange:_,isPrintableCharacter:y,visible:C,virtualized:k,estimatedItemSize:S,overscan:A,children:r})})},Ma="ComboboxTrigger",Aa=m.forwardRef((n,e)=>{const{...t}=n,r=it(Ma),i=()=>{r.disabled||r.onOpenChange(!0)};return d.jsx(ra,{asChild:!0,children:d.jsx(Bi,{asChild:!0,trapped:r.open,onMountAutoFocus:o=>{o.preventDefault()},onUnmountAutoFocus:o=>{var s,a;(s=r.trigger)==null||s.focus({preventScroll:!0}),(a=document.getSelection())==null||a.empty(),o.preventDefault()},children:d.jsx("div",{ref:e,"data-disabled":r.disabled?"":void 0,...t,onClick:le(t.onClick,o=>{var s;if(r.disabled){o.preventDefault();return}(s=r.trigger)==null||s.focus()}),onPointerDown:le(t.onPointerDown,o=>{var s;if(r.disabled){o.preventDefault();return}const a=o.target;a.hasPointerCapture(o.pointerId)&&a.releasePointerCapture(o.pointerId),(a.closest("button")??a.closest("div"))===o.currentTarget&&o.button===0&&o.ctrlKey===!1&&(i(),(s=r.trigger)==null||s.focus())})})})})});Aa.displayName=Ma;const ja="ComboboxInput",Ra=m.forwardRef((n,e)=>{var t;const r=it(ja),i=m.useRef(null),{getItems:o}=En(void 0),{startsWith:s}=qi(r.locale,{sensitivity:"base"}),a=r.disabled,l=xe(i,e,r.onTriggerChange),c=()=>{a||r.onOpenChange(!0)},h=Qd(r.filterValue);return Ne(()=>{const u=setTimeout(()=>{var f;if(r.textValue===""||r.textValue===void 0||r.filterValue===""||r.filterValue===void 0)return;const p=o().find(b=>b.type==="option"&&s(b.textValue,r.textValue)),g=bu(h??"",r.filterValue);p&&!r.visuallyFocussedItem&&g===r.filterValue.length&&((f=i.current)==null||f.setSelectionRange(r.filterValue.length,r.textValue.length))});return()=>clearTimeout(u)},[r.textValue,r.filterValue,s,r.visuallyFocussedItem,o,h]),d.jsx("input",{type:"text",role:"combobox","aria-controls":r.contentId,"aria-expanded":r.open,"aria-required":r.required,"aria-autocomplete":r.autocomplete.type,"data-state":r.open?"open":"closed","aria-disabled":a,"aria-activedescendant":(t=r.visuallyFocussedItem)==null?void 0:t.id,disabled:a,"data-disabled":a?"":void 0,"data-placeholder":r.textValue===void 0?"":void 0,value:r.textValue??"",...n,ref:l,onKeyDown:le(n.onKeyDown,u=>{var f,p;if(["ArrowUp","ArrowDown","Home","End"].includes(u.key))r.open||c(),setTimeout(()=>{var g;let b=o().filter(x=>!x.disabled&&x.isVisible).map(x=>x.ref.current);if(["ArrowUp","End"].includes(u.key)&&(b=b.slice().reverse()),["ArrowUp","ArrowDown"].includes(u.key)){const x=r.visuallyFocussedItem??((g=o().find(v=>v.value===r.value))==null?void 0:g.ref.current);if(x){let v=b.indexOf(x);v===b.length-1&&(v=-1),b=b.slice(v+1)}}if(["ArrowDown"].includes(u.key)&&r.autocomplete.type==="both"&&b.length>1){const[x,...v]=b,w=o().find(y=>y.ref.current===x).textValue;r.textValue===w&&(b=v)}r.focusFirst(b,o())}),u.preventDefault();else if(["Tab"].includes(u.key)&&r.open)u.preventDefault();else if(["Escape"].includes(u.key))r.open?r.onOpenChange(!1):(r.onValueChange(void 0),r.onTextValueChange("")),u.preventDefault();else if(Xd.includes(u.key)){if(r.visuallyFocussedItem){const g=o().find(b=>b.ref.current===r.visuallyFocussedItem);g&&(r.onValueChange(g.value),r.onTextValueChange(g.textValue),r.autocomplete.type==="both"&&r.onFilterValueChange(g.textValue),(f=g.ref.current)==null||f.click())}else{const g=o().find(b=>b.type==="option"&&!b.disabled&&b.textValue===r.textValue);g&&(r.onValueChange(g.value),r.onTextValueChange(g.textValue),r.autocomplete.type==="both"&&r.onFilterValueChange(g.textValue),(p=g.ref.current)==null||p.click())}r.onOpenChange(!1),u.preventDefault()}else r.onVisuallyFocussedItemChange(null)}),onChange:le(n.onChange,u=>{r.onTextValueChange(u.currentTarget.value),r.autocomplete.type==="both"&&r.onFilterValueChange(u.currentTarget.value)}),onKeyUp:le(n.onKeyUp,u=>{var f;if(!r.open&&(r.isPrintableCharacter(u.key)||["Backspace"].includes(u.key))&&c(),setTimeout(()=>{if(r.autocomplete.type==="both"&&r.isPrintableCharacter(u.key)&&r.filterValue!==void 0){const p=r.filterValue,g=o().find(b=>s(b.textValue,p));g&&r.onTextValueChange(g.textValue)}}),r.autocomplete.type==="none"&&r.isPrintableCharacter(u.key)){const p=r.textValue??"",g=o().find(b=>s(b.textValue,p));g&&(r.onVisuallyFocussedItemChange(g.ref.current),(f=g.ref.current)==null||f.scrollIntoView())}}),onBlur:le(n.onBlur,()=>{if(r.open)return;r.onVisuallyFocussedItemChange(null);const[u]=o().filter(p=>p.textValue===r.textValue&&p.type==="option");if(u){r.onValueChange(u.value),r.autocomplete.type==="both"&&r.onFilterValueChange(u.textValue);return}if(r.allowCustomValue){r.onValueChange(r.textValue),r.autocomplete.type==="both"&&r.onFilterValueChange(r.textValue);return}const[f]=o().filter(p=>p.value===r.value&&p.type==="option");f&&r.textValue!==""?(r.onTextValueChange(f.textValue),r.autocomplete.type==="both"&&r.onFilterValueChange(f.textValue)):(r.onValueChange(void 0),r.onTextValueChange(""))})})});Ra.displayName="ComboboxTextInput";const Da=m.forwardRef((n,e)=>{const{children:t,...r}=n,i=it(ja),o=i.disabled,s=()=>{var a;o||(i.onOpenChange(!0),(a=i.trigger)==null||a.focus())};return d.jsx(ue.button,{"aria-hidden":!0,type:"button","aria-disabled":o,"aria-controls":i.contentId,"aria-expanded":i.open,disabled:o,"data-disabled":o?"":void 0,...r,tabIndex:-1,ref:e,onClick:le(r.onClick,()=>{var a;(a=i.trigger)==null||a.focus()}),onPointerDown:le(r.onPointerDown,a=>{a.button===0&&a.ctrlKey===!1&&(s(),a.preventDefault())}),onKeyDown:le(r.onKeyDown,a=>{Jd.includes(a.key)&&(s(),a.preventDefault())}),children:t||"▼"})});Da.displayName="ComboboxIcon";const ru="ComboboxPortal",Ta=n=>d.jsx(ia,{asChild:!0,...n});Ta.displayName=ru;const Ki="ComboboxContent",Oa=m.forwardRef((n,e)=>{const t=it(Ki),{getItems:r}=En(void 0),[i,o]=m.useState();if(Ne(()=>{o(new DocumentFragment)},[]),Ne(()=>{t.open&&t.autocomplete.type==="none"&&setTimeout(()=>{var s;const a=r().find(l=>l.value===t.value);(s=a?.ref.current)==null||s.scrollIntoView({block:"nearest"})})},[r,t.autocomplete,t.value,t.open]),!t.open){const s=i;return s?tn.createPortal(d.jsx(Rt.Slot,{scope:void 0,children:d.jsx("div",{children:n.children})}),s):null}return d.jsx(Ea,{...n,ref:e})});Oa.displayName=Ki;const iu=10,Ea=m.forwardRef((n,e)=>{const{onEscapeKeyDown:t,onPointerDownOutside:r,...i}=n,o=it(Ki),s=xe(e,l=>o.onContentChange(l)),{onOpenChange:a}=o;return Ni(),m.useEffect(()=>{const l=()=>{a(!1)};return window.addEventListener("blur",l),window.addEventListener("resize",l),()=>{window.removeEventListener("blur",l),window.removeEventListener("resize",l)}},[a]),d.jsx(Fi,{allowPinchZoom:!0,children:d.jsx(ha,{asChild:!0,onEscapeKeyDown:t,onPointerDownOutside:r,onFocusOutside:l=>{l.preventDefault()},onDismiss:()=>{var l;o.onOpenChange(!1),(l=o.trigger)==null||l.focus({preventScroll:!0})},children:d.jsx(Ia,{role:"listbox",id:o.contentId,"data-state":o.open?"open":"closed",onContextMenu:l=>l.preventDefault(),...i,ref:s,style:{display:"flex",flexDirection:"column",outline:"none",...i.style}})})})});Ea.displayName="ComboboxContentImpl";const Ia=m.forwardRef((n,e)=>{const{align:t="start",collisionPadding:r=iu,...i}=n;return d.jsx(ca,{...i,ref:e,align:t,collisionPadding:r,style:{boxSizing:"border-box",...i.style,"--radix-combobox-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-combobox-content-available-width":"var(--radix-popper-available-width)","--radix-combobox-content-available-height":"var(--radix-popper-available-height)","--radix-combobox-trigger-width":"var(--radix-popper-anchor-width)","--radix-combobox-trigger-height":"var(--radix-popper-anchor-height)"}})});Ia.displayName="ComboboxPopperPosition";const Pa="ComboboxViewport",La=m.forwardRef((n,e)=>{const t=it(Pa),r=xe(e,t.onViewportChange),i=m.useMemo(()=>m.Children.toArray(n.children),[n.children]).length;return t.virtualized===!0||t.virtualized==="auto"&&i>100?d.jsx(Rt.Slot,{scope:void 0,children:d.jsx(Sa,{...n,ref:r,getItemCount:()=>i,estimatedItemSize:t.estimatedItemSize,overscan:t.overscan,onViewportChange:t.onViewportChange})}):d.jsxs(d.Fragment,{children:[d.jsx("style",{dangerouslySetInnerHTML:{__html:"[data-radix-combobox-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-combobox-viewport]::-webkit-scrollbar{display:none}"}}),d.jsx(Rt.Slot,{scope:void 0,children:d.jsx(ue.div,{"data-radix-combobox-viewport":"",role:"presentation",...n,ref:r,style:{position:"relative",flex:1,overflow:"auto",...n.style}})})]})});La.displayName=Pa;const xr="ComboboxItem",[qo,Ui]=la(xr),Gi=m.forwardRef((n,e)=>{const{value:t,disabled:r=!1,textValue:i,...o}=n,[s,a]=m.useState();Ne(()=>{a(new DocumentFragment)},[]);const{onTextValueChange:l,textValue:c,...h}=it(xr),u=It(),[f,p]=m.useState(i??""),g=h.value===t,{startsWith:b,contains:x}=qi(h.locale,{sensitivity:"base"}),v=m.useCallback(w=>{p(y=>y||(w?.textContent??"").trim())},[]);return m.useEffect(()=>{g&&c===void 0&&f!==""&&l(f)},[f,g,c,l]),h.autocomplete.type==="both"&&f&&h.filterValue&&!b(f,h.filterValue)||h.autocomplete.type==="list"&&h.autocomplete.filter==="startsWith"&&f&&c&&!b(f,c)||h.autocomplete.type==="list"&&h.autocomplete.filter==="contains"&&f&&c&&!x(f,c)?s?tn.createPortal(d.jsx(qo,{textId:u,onTextValueChange:v,isSelected:g,textValue:f,children:d.jsx(Rt.ItemSlot,{scope:void 0,value:t,textValue:f,disabled:r,type:"option",isVisible:!1,children:d.jsx(Xr,{ref:e,value:t,disabled:r,...o})})}),s):null:d.jsx(qo,{textId:u,onTextValueChange:v,isSelected:g,textValue:f,children:d.jsx(Rt.ItemSlot,{scope:void 0,value:t,textValue:f,disabled:r,type:"option",isVisible:!0,children:d.jsx(Xr,{ref:e,value:t,disabled:r,...o})})})});Gi.displayName=xr;const za="ComboboxItemImpl",Xr=m.forwardRef((n,e)=>{const{value:t,disabled:r=!1,...i}=n,o=m.useRef(null),s=xe(e,o),{getItems:a}=En(void 0),{onTextValueChange:l,visuallyFocussedItem:c,...h}=it(xr),{isSelected:u,textValue:f,textId:p}=Ui(za),g=()=>{var v;r||(h.onValueChange(t),l(f),h.onOpenChange(!1),h.autocomplete.type==="both"&&h.onFilterValueChange(f),(v=h.trigger)==null||v.focus({preventScroll:!0}))},b=m.useMemo(()=>{var v;return c===((v=a().find(w=>w.ref.current===o.current))==null?void 0:v.ref.current)},[a,c]),x=It();return d.jsx(ue.div,{role:"option","aria-labelledby":p,"data-highlighted":b?"":void 0,"aria-selected":u&&b,"data-state":u?"checked":"unchecked","aria-disabled":r||void 0,"data-disabled":r?"":void 0,tabIndex:r?void 0:-1,...i,id:x,ref:s,onPointerUp:le(i.onPointerUp,g)})});Xr.displayName=za;const Va="ComboboxItemText",Ba=m.forwardRef((n,e)=>{const{className:t,style:r,...i}=n,o=Ui(Va),s=xe(e,o.onTextValueChange);return d.jsx(ue.span,{id:o.textId,...i,ref:s})});Ba.displayName=Va;const Na="ComboboxItemIndicator",Fa=m.forwardRef((n,e)=>{const{isSelected:t}=Ui(Na);return t?d.jsx(ue.span,{"aria-hidden":!0,...n,ref:e}):null});Fa.displayName=Na;const Yi="ComboboxNoValueFound",Ha=m.forwardRef((n,e)=>{const{textValue:t="",filterValue:r="",visible:i=!1,locale:o,autocomplete:s}=it(Yi),[a,l]=m.useState([]),{subscribe:c}=En(void 0),{startsWith:h,contains:u}=qi(o,{sensitivity:"base"});return m.useEffect(()=>{const f=c(p=>{if(i){const g=p.filter(b=>b.type!=="create");l(g)}else l(p)});return()=>{f()}},[i,c]),s.type==="none"&&a.length>0||s.type==="list"&&s.filter==="startsWith"&&a.some(f=>h(f.textValue,t))||s.type==="both"&&a.some(f=>h(f.textValue,r))||s.type==="list"&&s.filter==="contains"&&a.some(f=>u(f.textValue,t))?null:d.jsx(ue.div,{...n,ref:e})});Ha.displayName=Yi;const Wa=m.forwardRef((n,e)=>{const{disabled:t=!1,...r}=n,i=it(Yi),{textValue:o,visuallyFocussedItem:s}=i,{getItems:a,subscribe:l}=En(void 0),c=m.useRef(null),[h,u]=m.useState(!1),f=xe(e,c),p=m.useMemo(()=>{var x;return s===((x=a().find(v=>v.ref.current===c.current))==null?void 0:x.ref.current)},[a,s]),g=It(),b=()=>{var x;!t&&o&&(i.onValueChange(o),i.onTextValueChange(o),i.onOpenChange(!1),i.autocomplete.type==="both"&&i.onFilterValueChange(o),(x=i.trigger)==null||x.focus({preventScroll:!0}))};return Ne(()=>{const x=l(v=>{u(!v.some(w=>w.textValue===o&&w.type!=="create"))});return a().length===0&&u(!0),()=>{x()}},[o,l,a]),(!o||!h)&&!i.visible?null:d.jsx(Rt.ItemSlot,{scope:void 0,value:o??"",textValue:o??"",disabled:t,isVisible:!0,type:"create",children:d.jsx(ue.div,{role:"option",tabIndex:t?void 0:-1,"aria-disabled":t||void 0,"data-disabled":t?"":void 0,"data-highlighted":p?"":void 0,...r,id:g,ref:f,onPointerUp:le(r.onPointerUp,b)})})});Wa.displayName="ComboboxCreateItem";const ou=nu,su=Aa,au=Ra,lu=Da,hu=Ta,cu=Oa,du=La,uu=Gi,fu=Ba,pu=Fa,gu=Ha,mu=Wa;function bu(n,e){const t=Math.min(n.length,e.length);for(let r=0;r<t;r++)if(n[r]!==e[r])return r;return t}const Ge=Object.freeze(Object.defineProperty({__proto__:null,ComboboxItem:Gi,Content:cu,CreateItem:mu,Icon:lu,Item:uu,ItemIndicator:pu,ItemText:fu,NoValueFound:gu,Portal:hu,Root:ou,TextInput:au,Trigger:su,Viewport:du},Symbol.toStringTag,{value:"Module"}));function Qi(n){const e=m.useRef(n);return m.useEffect(()=>{e.current=n}),m.useMemo(()=>(...t)=>{var r;return(r=e.current)==null?void 0:r.call(e,...t)},[])}const xu=[" ","Enter","ArrowUp","ArrowDown"],vu=[" ","Enter"],In="Select",[vr,Pn,wu]=uc(In),[rn,yu]=oa(In,[wu,sa]),wr=sa(),[$u,pt]=rn(In),[Cu,Su]=rn(In),Ji=n=>{const{__scopeSelect:e,children:t,open:r,defaultOpen:i,onOpenChange:o,value:s,defaultValue:a,onValueChange:l,dir:c,disabled:h,required:u,multi:f=!1}=n,p=wr(e),[g,b]=m.useState(null),[x,v]=m.useState(null),[w,y]=m.useState(!1),C=dc(c),[k=!1,S]=Bt({prop:r,defaultProp:i,onChange:o}),[A,L]=Bt({prop:s,defaultProp:a,onChange(V){l&&l(V)}}),z=m.useRef(null),[P,G]=m.useState(new Set);return d.jsx(aa,{...p,children:d.jsx($u,{required:u,scope:e,trigger:g,onTriggerChange:b,valueNode:x,onValueNodeChange:v,valueNodeHasChildren:w,onValueNodeHasChildrenChange:y,contentId:It(),value:A,onValueChange:L,open:k,onOpenChange:S,dir:C,triggerPointerDownPosRef:z,disabled:h,multi:f,children:d.jsx(vr.Provider,{scope:e,children:d.jsx(Cu,{scope:n.__scopeSelect,onNativeOptionAdd:m.useCallback(V=>{G(I=>new Set(I).add(V))},[]),onNativeOptionRemove:m.useCallback(V=>{G(I=>{const B=new Set(I);return B.delete(V),B})},[]),children:t})})})})};Ji.displayName=In;const qa="SelectTrigger",Xi=m.forwardRef((n,e)=>{const{__scopeSelect:t,...r}=n,i=wr(t),o=pt(qa,t),s=o.disabled,a=xe(e,o.onTriggerChange),l=Pn(t),[c,h,u]=Za(p=>{const g=l().filter(v=>!v.disabled),b=g.find(v=>v.value===o.value),x=el(g,p,b);if(x!==void 0&&!Array.isArray(x.value)){const v=o.multi?[x.value]:x.value;o.onValueChange(v)}}),f=()=>{s||(o.onOpenChange(!0),u())};return d.jsx(ra,{asChild:!0,...i,children:d.jsx(ue.div,{role:"combobox","aria-controls":o.contentId,"aria-expanded":o.open,"aria-required":o.required,"aria-autocomplete":"none",dir:o.dir,"data-state":o.open?"open":"closed","data-disabled":s?"":void 0,"data-placeholder":o.value===void 0?"":void 0,tabIndex:s?void 0:0,...r,ref:a,onClick:le(r.onClick,p=>{p.currentTarget.focus()}),onPointerDown:le(r.onPointerDown,p=>{const g=p.target;g.hasPointerCapture(p.pointerId)&&g.releasePointerCapture(p.pointerId),(g.closest("button")??g.closest("div"))===p.currentTarget&&p.button===0&&p.ctrlKey===!1&&(f(),o.triggerPointerDownPosRef.current={x:Math.round(p.pageX),y:Math.round(p.pageY)},p.preventDefault())}),onKeyDown:le(r.onKeyDown,p=>{const g=c.current!=="",b=p.ctrlKey||p.altKey||p.metaKey,x=p.target;(x.closest("button")??x.closest("div"))===p.currentTarget&&(!b&&p.key.length===1&&h(p.key),!(g&&p.key===" ")&&xu.includes(p.key)&&(f(),p.preventDefault()))})})})});Xi.displayName=qa;const Ka="SelectValue",_i=m.forwardRef((n,e)=>{const{__scopeSelect:t,children:r,placeholder:i,...o}=n,s=pt(Ka,t),{onValueNodeHasChildrenChange:a}=s,l=r!==void 0,c=xe(e,s.onValueNodeChange),[h,u]=m.useState([]),f=Pn(t);Ne(()=>{a(l)},[a,l]),m.useLayoutEffect(()=>{if(Array.isArray(s.value)){const g=new Set(h.map(x=>x.value)),b=new Set(s.value);if(!(g.size===b.size&&Array.from(b).every(x=>g.has(x)))){const x=setTimeout(()=>{const v=f().filter(w=>{var y;return Array.isArray(w.value)?!1:(y=s.value)==null?void 0:y.includes(w.value)});u(v)});return()=>{clearTimeout(x)}}}},[s.value,f,h]);let p;if((s.value===void 0||s.value.length===0)&&i!==void 0)p=d.jsx("span",{children:i});else if(typeof r=="function")if(Array.isArray(s.value)){const g=s.value.map(b=>{const x=h.find(v=>v.value===b);return x?r({value:b,textValue:x?.textValue}):null});p=g.every(b=>b===null)?i:g}else p=r(s.value);else p=r;return d.jsx(ue.span,{...o,ref:c,children:p||null})});_i.displayName=Ka;const ku="SelectIcon",Zi=m.forwardRef((n,e)=>{const{__scopeSelect:t,children:r,...i}=n;return d.jsx(ue.span,{"aria-hidden":!0,...i,ref:e,children:r||"▼"})});Zi.displayName=ku;const Mu="SelectPortal",eo=n=>d.jsx(ia,{asChild:!0,...n});eo.displayName=Mu;const Dt="SelectContent",to=m.forwardRef((n,e)=>{const t=pt(Dt,n.__scopeSelect),[r,i]=m.useState();if(Ne(()=>{i(new DocumentFragment)},[]),!t.open){const o=r;return o?tn.createPortal(d.jsx(Ua,{scope:n.__scopeSelect,children:d.jsx(vr.Slot,{scope:n.__scopeSelect,children:d.jsx("div",{children:n.children})})}),o):null}return d.jsx(Ga,{...n,ref:e})});to.displayName=Dt;const ot=10,[Ua,wt]=rn(Dt),Au="SelectContentImpl",Ga=m.forwardRef((n,e)=>{const{__scopeSelect:t,position:r="item-aligned",onCloseAutoFocus:i,onEscapeKeyDown:o,onPointerDownOutside:s,side:a,sideOffset:l,align:c,alignOffset:h,arrowPadding:u,collisionBoundary:f,collisionPadding:p,sticky:g,hideWhenDetached:b,avoidCollisions:x,...v}=n,w=pt(Dt,t),[y,C]=m.useState(null),[k,S]=m.useState(null),A=xe(e,E=>C(E)),[L,z]=m.useState(null),[P,G]=m.useState(null),V=Pn(t),[I,B]=m.useState(!1),_=m.useRef(!1);m.useEffect(()=>{if(y)return Ca(y)},[y]),Ni();const Z=m.useCallback(E=>{const[q,...U]=V().map(ee=>ee.ref.current),[F]=U.slice(-1),Y=document.activeElement;for(const ee of E)if(ee===Y||(ee?.scrollIntoView({block:"nearest"}),ee===q&&k&&(k.scrollTop=0),ee===F&&k&&(k.scrollTop=k.scrollHeight),ee?.focus(),document.activeElement!==Y))return},[V,k]),N=m.useCallback(()=>Z([L,y]),[Z,L,y]);m.useEffect(()=>{I&&N()},[I,N]);const{onOpenChange:W,triggerPointerDownPosRef:J}=w;m.useEffect(()=>{if(y){let E={x:0,y:0};const q=F=>{var Y,ee;E={x:Math.abs(Math.round(F.pageX)-(((Y=J.current)==null?void 0:Y.x)??0)),y:Math.abs(Math.round(F.pageY)-(((ee=J.current)==null?void 0:ee.y)??0))}},U=F=>{E.x<=10&&E.y<=10?F.preventDefault():y.contains(F.target)||W(!1),document.removeEventListener("pointermove",q),J.current=null};return J.current!==null&&(document.addEventListener("pointermove",q),document.addEventListener("pointerup",U,{capture:!0,once:!0})),()=>{document.removeEventListener("pointermove",q),document.removeEventListener("pointerup",U,{capture:!0})}}},[y,W,J]),m.useEffect(()=>{const E=()=>W(!1);return window.addEventListener("blur",E),window.addEventListener("resize",E),()=>{window.removeEventListener("blur",E),window.removeEventListener("resize",E)}},[W]);const[X,ge]=Za(E=>{const q=V().filter(Y=>!Y.disabled),U=q.find(Y=>Y.ref.current===document.activeElement),F=el(q,E,U);F&&setTimeout(()=>F.ref.current.focus())}),ne=m.useCallback((E,q,U)=>{const F=!_.current&&!U;(w.value!==void 0&&w.value===q||F)&&(z(E),F&&(_.current=!0))},[w.value]),me=m.useCallback(()=>y?.focus(),[y]),be=m.useCallback((E,q,U)=>{const F=!_.current&&!U;(w.value!==void 0&&(Array.isArray(q)?q.every(Y=>{var ee;return(ee=w.value)==null?void 0:ee.includes(Y)}):w.value===q)||F)&&G(E)},[w.value]),he=r==="popper"?_r:Ya,Oe=he===_r?{side:a,sideOffset:l,align:c,alignOffset:h,arrowPadding:u,collisionBoundary:f,collisionPadding:p,sticky:g,hideWhenDetached:b,avoidCollisions:x}:{};return d.jsx(Ua,{scope:t,content:y,viewport:k,onViewportChange:S,itemRefCallback:ne,selectedItem:L,onItemLeave:me,itemTextRefCallback:be,focusSelectedItem:N,selectedItemText:P,position:r,isPositioned:I,searchRef:X,children:d.jsx(Fi,{as:Gr,allowPinchZoom:!0,children:d.jsx(Bi,{asChild:!0,trapped:w.open,onMountAutoFocus:E=>{E.preventDefault()},onUnmountAutoFocus:le(i,E=>{var q,U;(q=w.trigger)==null||q.focus({preventScroll:!0}),(U=document.getSelection())==null||U.empty(),E.preventDefault()}),children:d.jsx(ha,{asChild:!0,disableOutsidePointerEvents:!0,onEscapeKeyDown:o,onPointerDownOutside:s,onFocusOutside:E=>E.preventDefault(),onDismiss:()=>w.onOpenChange(!1),children:d.jsx(he,{role:"listbox",id:w.contentId,"data-state":w.open?"open":"closed","aria-multiselectable":w.multi?"true":void 0,dir:w.dir,onContextMenu:E=>E.preventDefault(),...v,...Oe,onPlaced:()=>B(!0),ref:A,style:{display:"flex",flexDirection:"column",outline:"none",...v.style},onKeyDown:le(v.onKeyDown,E=>{const q=E.ctrlKey||E.altKey||E.metaKey;if(E.key==="Tab"&&E.preventDefault(),!q&&E.key.length===1&&ge(E.key),["ArrowUp","ArrowDown","Home","End"].includes(E.key)){let U=V().filter(F=>!F.disabled).map(F=>F.ref.current);if(["ArrowUp","End"].includes(E.key)&&(U=U.slice().reverse()),["ArrowUp","ArrowDown"].includes(E.key)){const F=E.target,Y=U.indexOf(F);U=U.slice(Y+1)}setTimeout(()=>Z(U)),E.preventDefault()}})})})})})})});Ga.displayName=Au;const ju="SelectItemAlignedPosition",Ya=m.forwardRef((n,e)=>{const{__scopeSelect:t,onPlaced:r,...i}=n,o=pt(Dt,t),s=wt(Dt,t),[a,l]=m.useState(null),[c,h]=m.useState(null),u=xe(e,A=>h(A)),f=Pn(t),p=m.useRef(!1),g=m.useRef(!0),{viewport:b,selectedItem:x,selectedItemText:v,focusSelectedItem:w}=s,y=m.useCallback(()=>{if(o.trigger&&o.valueNode&&a&&c&&b&&x&&v){const A=o.trigger.getBoundingClientRect(),L=c.getBoundingClientRect(),z=o.valueNode.getBoundingClientRect(),P=v.getBoundingClientRect();if(o.dir!=="rtl"){const F=P.left-L.left,Y=z.left-F,ee=A.left-Y,Ae=A.width+ee,Ee=Math.max(Ae,L.width),K=window.innerWidth-ot,Le=Ho(Y,[ot,K-Ee]);a.style.minWidth=`${Ae}px`,a.style.left=`${Le}px`}else{const F=L.right-P.right,Y=window.innerWidth-z.right-F,ee=window.innerWidth-A.right-Y,Ae=A.width+ee,Ee=Math.max(Ae,L.width),K=window.innerWidth-ot,Le=Ho(Y,[ot,K-Ee]);a.style.minWidth=`${Ae}px`,a.style.right=`${Le}px`}const G=f(),V=window.innerHeight-ot*2,I=b.scrollHeight,B=window.getComputedStyle(c),_=parseInt(B.borderTopWidth,10),Z=parseInt(B.paddingTop,10),N=parseInt(B.borderBottomWidth,10),W=parseInt(B.paddingBottom,10),J=_+Z+I+W+N,X=Math.min(x.offsetHeight*5,J),ge=window.getComputedStyle(b),ne=parseInt(ge.paddingTop,10),me=parseInt(ge.paddingBottom,10),be=A.top+A.height/2-ot,he=V-be,Oe=x.offsetHeight/2,E=x.offsetTop+Oe,q=_+Z+E,U=J-q;if(q<=be){const F=x===G[G.length-1].ref.current;a.style.bottom="0px";const Y=c.clientHeight-b.offsetTop-b.offsetHeight,ee=Math.max(he,Oe+(F?me:0)+Y+N),Ae=q+ee;a.style.height=`${Ae}px`}else{const F=x===G[0].ref.current;a.style.top="0px";const Y=Math.max(be,_+b.offsetTop+(F?ne:0)+Oe)+U;a.style.height=`${Y}px`,b.scrollTop=q-be+b.offsetTop}a.style.margin=`${ot}px 0`,a.style.minHeight=`${X}px`,a.style.maxHeight=`${V}px`,r?.(),requestAnimationFrame(()=>p.current=!0)}},[f,o.trigger,o.valueNode,a,c,b,x,v,o.dir,r]);Ne(()=>y(),[y]);const[C,k]=m.useState();Ne(()=>{c&&k(window.getComputedStyle(c).zIndex)},[c]);const S=m.useCallback(A=>{A&&g.current===!0&&(y(),w?.(),g.current=!1)},[y,w]);return d.jsx(Du,{scope:t,contentWrapper:a,shouldExpandOnScrollRef:p,onScrollButtonChange:S,children:d.jsx("div",{ref:l,style:{display:"flex",flexDirection:"column",position:"fixed",zIndex:C},children:d.jsx(ue.div,{...i,ref:u,style:{boxSizing:"border-box",maxHeight:"100%",...i.style}})})})});Ya.displayName=ju;const Ru="SelectPopperPosition",_r=m.forwardRef((n,e)=>{const{__scopeSelect:t,align:r="start",collisionPadding:i=ot,...o}=n,s=wr(t);return d.jsx(ca,{...s,...o,ref:e,align:r,collisionPadding:i,style:{boxSizing:"border-box",...o.style,"--radix-select-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-select-content-available-width":"var(--radix-popper-available-width)","--radix-select-content-available-height":"var(--radix-popper-available-height)","--radix-select-trigger-width":"var(--radix-popper-anchor-width)","--radix-select-trigger-height":"var(--radix-popper-anchor-height)"}})});_r.displayName=Ru;const[Du,no]=rn(Dt,{}),Zr="SelectViewport",ro=m.forwardRef((n,e)=>{const{__scopeSelect:t,...r}=n,i=wt(Zr,t),o=no(Zr,t),s=xe(e,i.onViewportChange),a=m.useRef(0);return d.jsxs(d.Fragment,{children:[d.jsx("style",{dangerouslySetInnerHTML:{__html:"[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"}}),d.jsx(vr.Slot,{scope:t,children:d.jsx(ue.div,{"data-radix-select-viewport":"",role:"presentation",...r,ref:s,style:{position:"relative",flex:1,overflow:"auto",...r.style},onScroll:le(r.onScroll,l=>{const c=l.currentTarget,{contentWrapper:h,shouldExpandOnScrollRef:u}=o;if(u!=null&&u.current&&h){const f=Math.abs(a.current-c.scrollTop);if(f>0){const p=window.innerHeight-ot*2,g=parseFloat(h.style.minHeight),b=parseFloat(h.style.height),x=Math.max(g,b);if(x<p){const v=x+f,w=Math.min(p,v),y=v-w;h.style.height=`${w}px`,h.style.bottom==="0px"&&(c.scrollTop=y>0?y:0,h.style.justifyContent="flex-end")}}}a.current=c.scrollTop})})})]})});ro.displayName=Zr;const Qa="SelectGroup",[Tu,Ou]=rn(Qa),io=m.forwardRef((n,e)=>{const{__scopeSelect:t,...r}=n,i=It();return d.jsx(Tu,{scope:t,id:i,children:d.jsx(ue.div,{role:"group","aria-labelledby":i,...r,ref:e})})});io.displayName=Qa;const Ja="SelectLabel",oo=m.forwardRef((n,e)=>{const{__scopeSelect:t,...r}=n,i=Ou(Ja,t);return d.jsx(ue.div,{id:i.id,...r,ref:e})});oo.displayName=Ja;const lr="SelectItem",[Eu,Xa]=rn(lr),so=m.forwardRef((n,e)=>{const{__scopeSelect:t,value:r,disabled:i=!1,textValue:o,...s}=n,a=pt(lr,t),l=wt(lr,t),c=typeof r=="string"?Array.isArray(a.value)?a.value.includes(r):a.value===r:r.every(w=>{var y;return(y=a.value)==null?void 0:y.includes(w)}),h=Array.isArray(a.value)&&Array.isArray(r)&&r.some(w=>{var y;return(y=a.value)==null?void 0:y.includes(w)}),[u,f]=m.useState(o??""),[p,g]=m.useState(!1),b=xe(e,w=>{var y;return(y=l.itemRefCallback)==null?void 0:y.call(l,w,r,i)}),x=It(),v=()=>{if(!i){let w=a.multi&&typeof r=="string"?[r]:r;h&&!c?a.onValueChange(w):Array.isArray(a.value)&&(w=tl(r,a.value)),a.onValueChange(w),a.multi||a.onOpenChange(!1)}};if(!a.multi&&Array.isArray(r))throw new Error("You can only pass an array of values in multi selects");return d.jsx(Eu,{scope:t,value:r,disabled:i,textId:x,isSelected:c,isIntermediate:h,onItemTextChange:m.useCallback(w=>{f(y=>y||(w?.textContent??"").trim())},[]),children:d.jsx(vr.ItemSlot,{scope:t,value:r,disabled:i,textValue:u,children:d.jsx(ue.div,{role:"option","aria-labelledby":x,"data-highlighted":p?"":void 0,"aria-selected":a.multi?void 0:c&&p,"aria-checked":a.multi?c:void 0,"data-state":c?"checked":"unchecked","aria-disabled":i||void 0,"data-disabled":i?"":void 0,tabIndex:i?void 0:-1,...s,ref:b,onFocus:le(s.onFocus,()=>g(!0)),onBlur:le(s.onBlur,()=>g(!1)),onPointerUp:le(s.onPointerUp,v),onPointerMove:le(s.onPointerMove,w=>{var y;i?(y=l.onItemLeave)==null||y.call(l):w.currentTarget.focus({preventScroll:!0})}),onPointerLeave:le(s.onPointerLeave,w=>{var y;w.currentTarget===document.activeElement&&((y=l.onItemLeave)==null||y.call(l))}),onKeyDown:le(s.onKeyDown,w=>{var y;((y=l.searchRef)==null?void 0:y.current)!==""&&w.key===" "||(vu.includes(w.key)&&v(),w.key===" "&&w.preventDefault())})})})})});so.displayName=lr;const pn="SelectItemText",ao=m.forwardRef((n,e)=>{const{__scopeSelect:t,className:r,style:i,...o}=n,s=pt(pn,t),a=wt(pn,t),l=Xa(pn,t),c=Su(pn,t),[h,u]=m.useState(null),f=xe(e,v=>u(v),l.onItemTextChange,v=>{var w;return(w=a.itemTextRefCallback)==null?void 0:w.call(a,v,l.value,l.disabled)}),p=h?.textContent,g=m.useMemo(()=>d.jsx("option",{value:l.value,disabled:l.disabled,children:p},Array.isArray(l.value)?l.value.join(";"):l.value),[l.disabled,l.value,p]),{onNativeOptionAdd:b,onNativeOptionRemove:x}=c;return Ne(()=>(b(g),()=>x(g)),[b,x,g]),d.jsxs(d.Fragment,{children:[d.jsx(ue.span,{id:l.textId,...o,ref:f}),l.isSelected&&s.valueNode&&!s.valueNodeHasChildren?tn.createPortal(o.children,s.valueNode):null]})});ao.displayName=pn;const _a="SelectItemIndicator",lo=m.forwardRef((n,e)=>{const{__scopeSelect:t,children:r,...i}=n,o=Xa(_a,t);return typeof r=="function"?d.jsx(ue.span,{"aria-hidden":!0,...i,ref:e,children:r({isSelected:o.isSelected,isIntermediate:o.isIntermediate})}):o.isSelected?d.jsx(ue.span,{"aria-hidden":!0,...i,ref:e,children:r}):null});lo.displayName=_a;const ei="SelectScrollUpButton",ho=m.forwardRef((n,e)=>{const t=wt(ei,n.__scopeSelect),r=no(ei,n.__scopeSelect),[i,o]=m.useState(!1),s=xe(e,r.onScrollButtonChange);return Ne(()=>{if(t.viewport&&t.isPositioned){const a=t.viewport,l=()=>{const c=a.scrollTop>0;o(c)};return l(),a.addEventListener("scroll",l),()=>a.removeEventListener("scroll",l)}},[t.viewport,t.isPositioned]),i?d.jsx(uo,{...n,ref:s,onAutoScroll:()=>{const{viewport:a,selectedItem:l}=t;a&&l&&(a.scrollTop-=l.offsetHeight)}}):null});ho.displayName=ei;const ti="SelectScrollDownButton",co=m.forwardRef((n,e)=>{const t=wt(ti,n.__scopeSelect),r=no(ti,n.__scopeSelect),[i,o]=m.useState(!1),s=xe(e,r.onScrollButtonChange);return Ne(()=>{if(t.viewport&&t.isPositioned){const a=t.viewport,l=()=>{const c=a.scrollHeight-a.clientHeight,h=Math.ceil(a.scrollTop)<c;o(h)};return l(),a.addEventListener("scroll",l),()=>a.removeEventListener("scroll",l)}},[t.viewport,t.isPositioned]),i?d.jsx(uo,{...n,ref:s,onAutoScroll:()=>{const{viewport:a,selectedItem:l}=t;a&&l&&(a.scrollTop+=l.offsetHeight)}}):null});co.displayName=ti;const uo=m.forwardRef((n,e)=>{const{__scopeSelect:t,onAutoScroll:r,...i}=n,o=wt("SelectScrollButton",t),s=m.useRef(null),a=Pn(t),l=m.useCallback(()=>{s.current!==null&&(window.clearInterval(s.current),s.current=null)},[]);return m.useEffect(()=>()=>l(),[l]),Ne(()=>{var c;const h=a().find(u=>u.ref.current===document.activeElement);(c=h?.ref.current)==null||c.scrollIntoView({block:"nearest"})},[a]),d.jsx(ue.div,{"aria-hidden":!0,...i,ref:e,style:{flexShrink:0,...i.style},onPointerMove:le(i.onPointerMove,()=>{var c;(c=o.onItemLeave)==null||c.call(o),s.current===null&&(s.current=window.setInterval(r,50))}),onPointerLeave:le(i.onPointerLeave,()=>{l()})})});uo.displayName="SelectScrollButtonImpl";const Iu="SelectSeparator",fo=m.forwardRef((n,e)=>{const{__scopeSelect:t,...r}=n;return d.jsx(ue.div,{"aria-hidden":!0,...r,ref:e})});fo.displayName=Iu;const ni="SelectArrow",po=m.forwardRef((n,e)=>{const{__scopeSelect:t,...r}=n,i=wr(t),o=pt(ni,t),s=wt(ni,t);return o.open&&s.position==="popper"?d.jsx(cc,{...i,...r,ref:e}):null});po.displayName=ni;const Pu="BubbleSelect",Lu=m.forwardRef((n,e)=>{const{value:t,...r}=n,i=m.useRef(null),o=xe(e,i),s=fc(t),a=pt(Pu,void 0);m.useEffect(()=>{const c=i.current,h=window.HTMLSelectElement.prototype,u=Object.getOwnPropertyDescriptor(h,"value").set;if(s!==t&&u){const f=new Event("change",{bubbles:!0});u.call(c,t),c.dispatchEvent(f)}},[s,t]);let l=t;return a.multi&&!Array.isArray(t)&&(l=[]),d.jsx(pc,{asChild:!0,children:d.jsx("select",{...r,multiple:a.multi?!0:void 0,ref:o,defaultValue:l})})});Lu.displayName="BubbleSelect";function Za(n){const e=Qi(n),t=m.useRef(""),r=m.useRef(0),i=m.useCallback(s=>{const a=t.current+s;e(a),function l(c){t.current=c,window.clearTimeout(r.current),c!==""&&(r.current=window.setTimeout(()=>l(""),1e3))}(a)},[e]),o=m.useCallback(()=>{t.current="",window.clearTimeout(r.current)},[]);return m.useEffect(()=>()=>window.clearTimeout(r.current),[]),[t,i,o]}function el(n,e,t){const r=e.length>1&&Array.from(e).every(a=>a===e[0])?e[0]:e,i=t?n.indexOf(t):-1;let o=zu(n,Math.max(i,0));r.length===1&&(o=o.filter(a=>a!==t));const s=o.find(a=>a.textValue.toLowerCase().startsWith(r.toLowerCase()));return s!==t?s:void 0}function zu(n,e){return n.map((t,r)=>n[(e+r)%n.length])}const tl=(n,e=[])=>{if(Array.isArray(n))return n.reduce((r,i)=>tl(i,r),e);const t=e.indexOf(n);return t===-1?[...e,n]:[...e.slice(0,t),...e.slice(t+1)]},Vu=Ji,Bu=Xi,Nu=_i,Fu=Zi,Hu=eo,Wu=to,qu=ro,Ku=io,Uu=oo,Gu=so,Yu=ao,Qu=lo,Ju=ho,Xu=co,_u=fo,Zu=po,Je=Object.freeze(Object.defineProperty({__proto__:null,Arrow:Zu,Content:Wu,Group:Ku,Icon:Fu,Item:Gu,ItemIndicator:Qu,ItemText:Yu,Label:Uu,Portal:Hu,Root:Vu,ScrollDownButton:Xu,ScrollUpButton:Ju,Select:Ji,SelectArrow:po,SelectContent:to,SelectGroup:io,SelectIcon:Zi,SelectItem:so,SelectItemIndicator:lo,SelectItemText:ao,SelectLabel:oo,SelectPortal:eo,SelectScrollDownButton:co,SelectScrollUpButton:ho,SelectSeparator:fo,SelectTrigger:Xi,SelectValue:_i,SelectViewport:ro,Separator:_u,Trigger:Bu,Value:Nu,Viewport:qu,createSelectScope:yu},Symbol.toStringTag,{value:"Module"}));function At(n,e,{checkForDefaultPrevented:t=!0}={}){return function(r){if(n?.(r),t===!1||!r.defaultPrevented)return e?.(r)}}const on=(n,e)=>{const t=m.createContext(e),r=o=>{const{children:s,...a}=o,l=m.useMemo(()=>a,Object.values(a));return d.jsx(t.Provider,{value:l,children:s})};function i(o){const s=m.useContext(t);if(s)return s;if(e!==void 0)return e;throw new Error(`\`${o}\` must be used within \`${n}\``)}return r.displayName=`${n}Provider`,[r,i]};function ef(n,e){return typeof n=="string"?!1:e in n}function tr(n,e,t){return n&&e&&ef(n,e)?n[e]:t}const Ko={padding:["padding-block-start","padding-inline-end","padding-block-end","padding-inline-start"],paddingTop:"padding-block-start",paddingRight:"padding-inline-end",paddingBottom:"padding-block-end",paddingLeft:"padding-inline-start",margin:["margin-block-start","margin-inline-end","margin-block-end","margin-inline-start"],marginLeft:"margin-inline-start",marginRight:"margin-inline-end",marginTop:"margin-block-start",marginBottom:"margin-block-end",borderRadius:"border-radius",borderStyle:"border-style",borderWidth:"border-width",borderColor:"border-color",fontSize:"font-size",fontWeight:"font-weight",lineHeight:"line-height",zIndex:"z-index",boxShadow:"box-shadow",pointerEvents:"pointer-events",textAlign:"text-align",textTransform:"text-transform",textDecoration:"text-decoration",flexGrow:"flex-grow",flexShrink:"flex-shrink",flexBasis:"flex-basis",minWidth:"min-width",maxWidth:"max-width",minHeight:"min-height",maxHeight:"max-height",order:"order",flexDirection:"flex-direction",flexWrap:"flex-wrap",justifyContent:"justify-content",alignItems:"align-items"},tf=n=>{const[e,t,r,i]=n,o=t??e;return[e,o,r??e,i??o]};function nf(n,e){switch(n){case"gap":case"padding":case"margin":case"paddingTop":case"paddingLeft":case"paddingRight":case"paddingBottom":case"marginTop":case"marginLeft":case"marginRight":case"marginBottom":case"left":case"right":case"top":case"bottom":case"width":case"maxWidth":case"minWidth":case"height":case"maxHeight":case"minHeight":case"borderRadius":case"borderWidth":return e.spaces;case"color":case"background":case"borderColor":return e.colors;case"fontSize":return e.fontSizes;case"fontWeight":return e.fontWeights;case"lineHeight":return e.lineHeights;case"zIndex":return e.zIndices;case"boxShadow":return e.shadows;default:return null}}const qt=(n,e)=>{const t=Object.entries(n).reduce((r,i)=>{const[o,s]=i,a=nf(o,e),l=Object.prototype.hasOwnProperty.call(Ko,o)?Ko[o]:o;return l&&(s||s===0)&&(typeof s=="object"&&!Array.isArray(s)?Object.entries(s).forEach(([c,h])=>{r[c]={...r[c],...Uo(l,h,a)}}):r.initial={...r.initial,...Uo(l,s,a)}),r},{initial:{},small:{},medium:{},large:{}});return Object.entries(t).reduce((r,[i,o])=>{if(o&&Object.keys(o).length>0){const s=Object.entries(o).reduce((a,[l,c])=>(a.push(`${l}: ${c};`),a),[]).join(`
`);i==="initial"?r.push(s):r.push(`${e.breakpoints[i]}{ ${s} }`)}return r},[]).join(`
`)},Uo=(n,e,t)=>{if(Array.isArray(n)&&Array.isArray(e)){const r=tf(e);return n.reduce((i,o,s)=>(i[o]=tr(t,r[s],r[s]),i),{})}else return Array.isArray(n)&&!Array.isArray(e)?n.reduce((r,i)=>(r[i]=tr(t,e,e),r),{}):!Array.isArray(n)&&!Array.isArray(e)?{[n]:tr(t,e,e)}:(console.warn("You've passed an array of values to a property that does not support it. Please check the property and value you're passing."),{})},Te=m.forwardRef,M=Te((n,e)=>{const{animation:t,background:r,basis:i,borderColor:o,borderRadius:s,borderStyle:a,borderWidth:l,bottom:c,color:h,cursor:u,display:f,flex:p,fontSize:g,fontWeight:b,grow:x,hasRadius:v,height:w,left:y,lineHeight:C,margin:k,marginBottom:S,marginLeft:A,marginRight:L,marginTop:z,maxHeight:P,maxWidth:G,minHeight:V,minWidth:I,order:B,overflow:_,padding:Z,paddingBottom:N,paddingLeft:W,paddingRight:J,paddingTop:X,pointerEvents:ge,position:ne,right:me,shadow:be,shrink:he,tag:Oe,textAlign:E,textTransform:q,top:U,transform:F,transition:Y,width:ee,zIndex:Ae,...Ee}=n;return d.jsx(rf,{as:Oe||"div",ref:e,$animation:t,$background:r,$basis:i,$borderColor:o,$borderRadius:s,$borderStyle:a,$borderWidth:l,$bottom:c,$color:h,$cursor:u,$display:f,$flex:p,$fontSize:g,$fontWeight:b,$grow:x,$hasRadius:v,$height:w,$left:y,$lineHeight:C,$margin:k,$marginBottom:S,$marginLeft:A,$marginRight:L,$marginTop:z,$maxHeight:P,$maxWidth:G,$minHeight:V,$minWidth:I,$order:B,$overflow:_,$padding:Z,$paddingBottom:N,$paddingLeft:W,$paddingRight:J,$paddingTop:X,$pointerEvents:ge,$position:ne,$right:me,$shadow:be,$shrink:he,$textAlign:E,$textTransform:q,$top:U,$transform:F,$transition:Y,$width:ee,$zIndex:Ae,...Ee})}),rf=$.div`
  ${({theme:n,...e})=>qt({animation:e.$animation,background:e.$background,borderColor:e.$borderColor,borderRadius:e.$hasRadius?n.borderRadius:e.$borderRadius,borderStyle:e.$borderColor&&!e.$borderStyle?"solid":e.$borderStyle,borderWidth:e.$borderColor&&!e.$borderWidth?"1px":e.$borderWidth,bottom:e.$bottom,boxShadow:e.$shadow,color:e.$color,cursor:e.$cursor,display:e.$display,flex:e.$flex,flexBasis:e.$basis,flexGrow:e.$grow,flexShrink:e.$shrink,fontSize:e.$fontSize,fontWeight:e.$fontWeight,height:e.$height,left:e.$left,lineHeight:e.$lineHeight,margin:e.$margin,marginBottom:e.$marginBottom,marginLeft:e.$marginLeft,marginRight:e.$marginRight,marginTop:e.$marginTop,maxHeight:e.$maxHeight,maxWidth:e.$maxWidth,minHeight:e.$minHeight,minWidth:e.$minWidth,order:e.$order,overflow:e.$overflow,padding:e.$padding,paddingBottom:e.$paddingBottom,paddingLeft:e.$paddingLeft,paddingRight:e.$paddingRight,paddingTop:e.$paddingTop,pointerEvents:e.$pointerEvents,position:e.$position,right:e.$right,textAlign:e.$textAlign,textTransform:e.$textTransform,top:e.$top,transform:e.$transform,transition:e.$transition,width:e.$width,zIndex:e.$zIndex},n)};
`,j=Te((n,e)=>{const{className:t,alignItems:r,direction:i,inline:o,gap:s,justifyContent:a,wrap:l,...c}=n;return d.jsx(of,{className:t,ref:e,$alignItems:r,$direction:i,$gap:s,$justifyContent:a,$wrap:l,$inline:o,...c})}),of=$(M)`
  ${({theme:n,$display:e="flex",$alignItems:t="center",$direction:r="row",...i})=>qt({gap:i.$gap,alignItems:t,justifyContent:i.$justifyContent,flexWrap:i.$wrap,flexDirection:r,display:i.$inline?"inline-flex":e},n)};
`,sf="alpha",af="beta",lf="delta",hf="epsilon",Go="omega",cf="pi",df="sigma",nl=R`
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,uf=({$variant:n=Go,theme:e,$fontSize:t,$lineHeight:r})=>{const i=t&&qt({fontSize:t},e),o=r&&qt({lineHeight:r},e);switch(n){case sf:return R`
        font-weight: ${e.fontWeights.bold};

        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* Mobile: 2.8rem */
          font-size: ${e.fontSizes[6]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 3.2rem */
            font-size: ${e.fontSizes[7]};
          }
        `}

        /* -------------------------------------------------------------
         * Line Height
         * -------------------------------------------------------------*/
        ${o||R`
          /* Mobile: 3.2rem */
          line-height: ${e.lineHeights[0]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 4rem */
            line-height: ${e.lineHeights[2]};
          }
        `}
      `;case af:return R`
        font-weight: ${e.fontWeights.bold};

        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* Mobile: 2rem */
          font-size: ${e.fontSizes[5]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 1.8rem */
            font-size: ${e.fontSizes[4]};
          }
        `}

        /* -------------------------------------------------------------
         * Line Height
         * -------------------------------------------------------------*/
        ${o||R`
          /* Mobile: 2.4rem */
          line-height: ${e.lineHeights[1]};
        `}
      `;case lf:return R`
        font-weight: ${e.fontWeights.semiBold};

        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* Mobile: 1.8rem */
          font-size: ${e.fontSizes[4]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 1.6rem */
            font-size: ${e.fontSizes[3]};
          }
        `}

        /* -------------------------------------------------------------
         * Line Height
         * -------------------------------------------------------------*/
        ${o||R`
          /* Mobile: 2.4rem */
          line-height: ${e.lineHeights[3]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 2rem */
            line-height: ${e.lineHeights[2]};
          }
        `}
      `;case hf:return R`
        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* Mobile: 1.8rem */
          font-size: ${e.fontSizes[4]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 1.6rem */
            font-size: ${e.fontSizes[3]};
          }
        `}

        /* -------------------------------------------------------------
         * Line Height
         * -------------------------------------------------------------*/
        ${o||R`
          /* Mobile: 2.4rem */
          line-height: ${e.lineHeights[3]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 2.4rem */
            line-height: ${e.lineHeights[6]};
          }
        `}
      `;case Go:return R`
        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* Mobile: 1.6rem */
          font-size: ${e.fontSizes[3]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 1.4rem */
            font-size: ${e.fontSizes[2]};
          }
        `}

        /* -------------------------------------------------------------
         * Line Height
         * -------------------------------------------------------------*/
        ${o||R`
          /* Mobile: 2.4rem */
          line-height: ${e.lineHeights[6]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 2.0rem */
            line-height: ${e.lineHeights[4]};
          }
        `}
      `;case cf:return R`
        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* All: 1.2rem */
          font-size: ${e.fontSizes[1]};
        `}

        /* -------------------------------------------------------------
         * Line Height
         * -------------------------------------------------------------*/
        ${o||R`
          /* All: 1.6rem */
          line-height: ${e.lineHeights[3]};
        `}
      `;case df:return R`
        font-weight: ${e.fontWeights.bold};
        text-transform: uppercase;

        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* All: 1.1rem */
          font-size: ${e.fontSizes[0]};
        `}

        /* -------------------------------------------------------------
         * Line Height
         * -------------------------------------------------------------*/
        ${o||R`
          /* All: 1.6rem */
          line-height: ${e.lineHeights[5]};
        `}
      `;default:return R`
        /* -------------------------------------------------------------
         * Font Size
         * -------------------------------------------------------------*/
        ${i||R`
          /* Mobile: 1.6rem */
          font-size: ${e.fontSizes[3]};

          ${e.breakpoints.medium} {
            /* Tablet + Desktop: 1.4rem */
            font-size: ${e.fontSizes[2]};
          }
        `}
      `}},O=Te((n,e)=>{const{ellipsis:t,textColor:r="currentcolor",textDecoration:i,textTransform:o,variant:s,lineHeight:a,fontWeight:l,fontSize:c,...h}=n;return d.jsx(ff,{ref:e,tag:"span",$ellipsis:t,$textColor:r,$textDecoration:i,$textTransform:o,$variant:s,$lineHeight:a,$fontWeight:l,$fontSize:c,...h})}),ff=$(M)`
  ${({$variant:n,$fontSize:e,$lineHeight:t,theme:r})=>uf({$variant:n,theme:r,$fontSize:e,$lineHeight:t})}
  ${({$ellipsis:n})=>n?nl:""}

  ${({theme:n,...e})=>qt({color:e.$textColor,textDecoration:e.$textDecoration,textTransform:e.$textTransform,lineHeight:e.$lineHeight,fontWeight:e.$fontWeight,fontSize:e.$fontSize},n)}
`,[pf,go]=on("Accordion");m.forwardRef(({children:n,size:e="S",...t},r)=>d.jsx(gf,{ref:r,$size:e,collapsible:!0,...t,type:"single",children:d.jsx(pf,{size:e,children:n})}));const gf=$(vc)`
  background-color: ${n=>n.theme.colors.neutral0};

  ${n=>n.$size==="S"?R`
        border-radius: ${e=>e.theme.borderRadius};
        border: solid 1px ${e=>e.theme.colors.neutral200};
      `:R`
        
      `}
`;m.forwardRef((n,e)=>{const{size:t}=go("Item");return d.jsx(mf,{$size:t,"data-size":t,ref:e,...n})});const mf=$(wc)`
  overflow: hidden;
  margin: 1px 0;

  &:first-child {
    border-top-left-radius: 0.3rem;
    border-top-right-radius: 0.3rem;
    margin-top: 0;
  }

  &:last-child {
    border-bottom-left-radius: 0.3rem;
    border-bottom-right-radius: 0.3rem;
    margin-bottom: 0;
  }

  &[data-size='S'] {
    & + & {
      border-top: solid 1px ${n=>n.theme.colors.neutral200};
    }
  }

  &[data-state='open'] {
    box-shadow: 0 0 0 1px ${n=>n.theme.colors.primary600};
  }

  &:not([data-disabled]):hover {
    box-shadow: 0 0 0 1px ${n=>n.theme.colors.primary600};
  }

  /* This applies our desired focus effect correctly. */
  &:focus-within {
    position: relative;
    z-index: 1;
    box-shadow: 0 0 0 1px ${n=>n.theme.colors.primary600};
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: box-shadow ${n=>n.theme.motion.timings[120]}
      ${n=>n.theme.motion.easings.easeOutQuad};
  }
`;m.forwardRef(({caretPosition:n="left",description:e,icon:t,iconProps:r,children:i,...o},s)=>{const{size:a}=go("Trigger");return d.jsxs(il,{$caretPosition:n,$size:a,ref:s,...o,children:[n==="left"?d.jsx(hr,{$size:a,children:d.jsx(jt,{width:a==="S"?"1.2rem":"1.6rem",height:a==="S"?"1.2rem":"1.6rem"})}):null,d.jsxs(j,{tag:"span",gap:2,overflow:"hidden",children:[t&&a==="S"?d.jsx(rl,{children:d.jsx(t,{...r})}):null,d.jsxs(j,{alignItems:"flex-start",direction:"column",tag:"span",ref:s,overflow:"hidden",children:[d.jsx(O,{fontWeight:a==="S"?"bold":void 0,ellipsis:!0,variant:a==="M"?"delta":void 0,textAlign:"left",width:"100%",children:i}),e&&a==="M"?d.jsx(O,{textAlign:"left",children:e}):null]})]}),n==="right"?d.jsx(hr,{$size:a,children:d.jsx(jt,{width:a==="S"?"1.2rem":"1.6rem",height:a==="S"?"1.2rem":"1.6rem"})}):null]})});const rl=$(M)`
  color: ${n=>n.theme.colors.neutral500};
  display: flex;

  @media (prefers-reduced-motion: no-preference) {
    transition: ${n=>n.theme.transitions.color};
  }
`,hr=$(j).attrs(n=>({...n,tag:"span"}))`
  background-color: ${n=>n.theme.colors.neutral200};
  width: ${n=>n.$size==="S"?"2.4rem":"3.2rem"};
  height: ${n=>n.$size==="S"?"2.4rem":"3.2rem"};
  flex: ${n=>n.$size==="S"?"0 0 2.4rem":"0 0 3.2rem"};
  border-radius: 50%;
  justify-content: center;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      transform ${n=>n.theme.motion.timings[200]} ${n=>n.theme.motion.easings.authenticMotion},
      ${n=>n.theme.transitions.backgroundColor};
  }
`,il=$(yc)`
  display: flex;
  align-items: center;
  justify-content: ${n=>n.$caretPosition==="left"?"flex-start":"space-between"};
  width: 100%;
  gap: ${n=>n.theme.spaces[4]};
  padding-inline: ${n=>n.$size==="S"?n.theme.spaces[4]:n.theme.spaces[6]};
  padding-block: ${n=>n.$size==="S"?n.theme.spaces[3]:n.theme.spaces[6]};
  cursor: pointer;
  color: ${n=>n.theme.colors.neutral800};
  overflow: hidden;

  &[data-disabled] {
    cursor: default;
    color: ${n=>n.theme.colors.neutral600};
  }

  &[data-state='open'] > ${hr} {
    transform: rotate(180deg);
  }

  /* we remove the default focus because the entire item should have the focus style and the default would be hidden. */
  &:focus-visible {
    outline: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: ${n=>n.theme.transitions.color};
  }
`;m.forwardRef((n,e)=>{const{size:t}=go("Trigger");return d.jsx(ol,{$size:t,...n,ref:e})});const ol=$(j).attrs(n=>({...n,tag:"span"}))`
  padding-inline: ${n=>n.$size==="S"?n.theme.spaces[2]:n.theme.spaces[6]};
  padding-block: ${n=>n.$size==="S"?n.theme.spaces[2]:n.theme.spaces[6]};

  // Remove default IconButton styles so there are no backgrounds or borders.
  & > button {
    border: none;
    background: none;
    color: ${n=>n.theme.colors.neutral600};

    @media (prefers-reduced-motion: no-preference) {
      transition: ${n=>n.theme.transitions.color};
    }
  }
`;m.forwardRef(({variant:n="primary",...e},t)=>d.jsx(bf,{$variant:n,ref:t,...e}));const bf=$($c)`
  display: flex;
  align-items: center;
  background-color: ${n=>n.$variant==="primary"?n.theme.colors.neutral0:n.theme.colors.neutral100};

  &[data-disabled] {
    background-color: ${n=>n.theme.colors.neutral150};
  }

  &:not([data-disabled]) {
    &:hover,
    &[data-state='open'] {
      background-color: ${n=>n.theme.colors.primary100};

      & > ${il} {
        color: ${n=>n.theme.colors.primary600};

        & ${rl} {
          color: ${n=>n.theme.colors.primary600};
        }

        & ${hr} {
          background-color: ${n=>n.theme.colors.primary200};
        }
      }

      & > ${ol} > button {
        color: ${n=>n.theme.colors.primary600};
      }
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: ${n=>n.theme.transitions.backgroundColor};
  }
`;m.forwardRef((n,e)=>d.jsx(wf,{ref:e,...n}));const xf=$e`
  from {
    height: 0;
  }
  to {
    height: var(--radix-accordion-content-height);
  }
`,vf=$e`
  from {
    height: var(--radix-accordion-content-height);
  }
  to {
    height: 0;
  }
`,wf=$(Cc)`
  overflow: hidden;

  @media (prefers-reduced-motion: no-preference) {
    &[data-state='open'] {
      animation: ${xf} ${n=>n.theme.motion.timings[320]}
        ${n=>n.theme.motion.easings.authenticMotion};
    }

    &[data-state='closed'] {
      animation: ${vf} ${n=>n.theme.motion.timings[320]}
        ${n=>n.theme.motion.easings.authenticMotion};
    }
  }
`,yr=R`
  position: relative;
  outline: none;

  &:after {
    transition-property: all;
    transition-duration: 0.2s;
    border-radius: 8px;
    content: '';
    position: absolute;
    top: -4px;
    bottom: -4px;
    left: -4px;
    right: -4px;
    border: 2px solid transparent;
  }

  &:focus-visible {
    outline: none;

    &:after {
      border-radius: 8px;
      content: '';
      position: absolute;
      top: -5px;
      bottom: -5px;
      left: -5px;
      right: -5px;
      border: 2px solid ${n=>n.theme.colors.primary600};
    }
  }
`,sn=({tag:n,...e})=>d.jsx(yf,{...e,as:n||"span"}),yf=$.span`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
`,Cn=({children:n,label:e})=>{const t=m.Children.only(n);return d.jsxs(d.Fragment,{children:[m.cloneElement(t,{"aria-hidden":"true",focusable:"false"}),d.jsx(sn,{children:e})]})};Cn.displayName="AccessibleIcon";const ri=({theme:n,$variant:e})=>e==="danger"?n.colors.danger700:e==="success"?n.colors.success700:e==="warning"?n.colors.warning700:n.colors.primary700;$(M)`
  ${yr};
`;$(j)`
  svg {
    height: 100%;
    width: 100%;

    path {
      fill: ${ri};
    }
  }
`;$(M)`
  & a > span {
    color: ${ri};
  }

  svg path {
    fill: ${ri};
  }
`;function tt({prop:n,defaultProp:e,onChange:t=()=>{}}){const[r,i]=sl({defaultProp:e,onChange:t}),o=n!==void 0,s=o?n:r,a=ya(t),l=m.useCallback(c=>{if(o){const h=typeof c=="function"?c(n):c;h!==n&&a(h)}else i(c)},[o,n,i,a]);return[s,l]}function sl({defaultProp:n,onChange:e}){const t=m.useState(n),[r]=t,i=m.useRef(r),o=ya(e);return m.useEffect(()=>{i.current!==r&&(o(r),i.current=r)},[r,i,o]),t}const Yo={easeOutQuad:"cubic-bezier(0.25, 0.46, 0.45, 0.94)"},Qo={120:"120ms"};`${Qo[120]}${Yo.easeOutQuad}`,`${Qo[120]}${Yo.easeOutQuad}`;const de={overlayFadeIn:$e`
    from {
      opacity: 0;
    }
    to {
      opacity: 0.2;
    }
  `,modalPopIn:$e`
    from {
      transform:translate(-50%, -50%)  scale(0.8);
      opacity: 0;
    }
    to {
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
  `,modalPopOut:$e`
    from {
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
    to {
      transform:translate(-50%, -50%)  scale(0.8);
      opacity: 0;
    }
  `,popIn:$e`
    from {
      transform: scale(0.8);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  `,popOut:$e`
    from {
      transform: scale(1);
      opacity: 1;
    }
    to {
      transform: scale(0.8);
      opacity: 0;
    }
  `,slideDownIn:$e`
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `,slideDownOut:$e`
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  `,slideUpIn:$e`
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `,slideUpOut:$e`
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(10px);
    }
  `,fadeIn:$e`
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  `,fadeOut:$e`
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  `},Sn=32,Jo=2;m.forwardRef(({onLoadingStatusChange:n,delayMs:e=600,src:t,alt:r,fallback:i,preview:o=!1,...s},a)=>{const[l,c]=tt({onChange:n}),[h,u]=m.useState(!1),f=o&&l==="loaded",p=g=>{f&&u(g)};return d.jsxs(fa,{onOpenChange:p,children:[d.jsx(pa,{asChild:!0,children:d.jsxs(ii,{ref:a,...s,children:[f?d.jsx($f,{width:"100%",height:"100%",position:"absolute",background:"neutral0",zIndex:"overlay",style:{opacity:h?.4:0}}):null,d.jsx(Cf,{src:t,alt:r,onLoadingStatusChange:c}),d.jsx(Sc,{delayMs:e,children:d.jsx(O,{fontWeight:"bold",textTransform:"uppercase",children:i})})]})}),f?d.jsx(ga,{children:d.jsx(Sf,{side:"top",sideOffset:4,children:d.jsx(kf,{src:t,alt:r})})}):null]})});const al=R`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  overflow: hidden;
  user-select: none;
  overflow: hidden;
  border-radius: 50%;
`,ll=R`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
`,ii=$(kc)`
  position: relative;
  z-index: 0;
  ${al}
  width: ${Sn/10}rem;
  height: ${Sn/10}rem;
  /* TODO: we should get the user email & hash it to turn it into a hex-value so different emails can consistently get a different background */
  background-color: ${n=>n.theme.colors.primary600};
  color: ${n=>n.theme.colors.neutral0};
`,$f=$(M)`
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity ${n=>n.theme.motion.timings[200]}
      ${n=>n.theme.motion.easings.authenticMotion};
  }
`,Cf=$(Mc)`
  ${ll}
`,Sf=$(ma)`
  ${al}
  width: ${Sn*Jo/10}rem;
  height: ${Sn*Jo/10}rem;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${de.fadeIn} ${n=>n.theme.motion.timings[200]}
      ${n=>n.theme.motion.easings.authenticMotion};
  }
`,kf=$.img`
  ${ll}
`;m.forwardRef((n,e)=>d.jsx(Mf,{...n,ref:e,tag:"div"}));const Mf=$(j)`
  & > ${ii} + ${ii} {
    margin-left: -${Sn/10/2}rem;
  }
`,hl=({active:n=!1,size:e="M",textColor:t="neutral600",backgroundColor:r="neutral150",variant:i,children:o,minWidth:s=5,...a})=>{const l=e==="S"?1:2,c=i?{backgroundColor:`${i}200`,textColor:`${i}700`}:{backgroundColor:r,textColor:t};return d.jsx(Af,{inline:!0,alignItems:"center",justifyContent:"center",minWidth:s,paddingLeft:l,paddingRight:l,background:n?"primary200":c.backgroundColor,$size:e,...a,children:d.jsx(O,{variant:"sigma",textColor:n?"primary600":c.textColor,lineHeight:"1rem",children:o})})},Af=$(j)`
  border-radius: ${({theme:n,$size:e})=>e==="S"?"2px":n.borderRadius};
  ${({$size:n,theme:e})=>n==="S"?R`
        padding-block: 0.3rem;
        padding-inline ${e.spaces[1]}
      `:R`
      padding-block: 0.7rem;
      padding-inline ${e.spaces[2]}
    `};
`,jf=$(M)`
  text-decoration: none;

  &:visited {
    color: inherit;
  }
`,an=Te(({href:n,disabled:e=!1,isExternal:t=!1,...r},i)=>d.jsx(jf,{tag:"a",ref:i,target:t?"_blank":void 0,rel:t?"noreferrer noopener":void 0,href:n,tabIndex:e?-1:void 0,"aria-disabled":e,pointerEvents:e?"none":void 0,cursor:e?void 0:"pointer",...r})),cl=()=>d.jsx(M,{"aria-hidden":!0,paddingLeft:1,paddingRight:1,children:d.jsx(O,{variant:"pi",textColor:"neutral500",children:"/"})});cl.displayName="Divider";const Rf=$(j)`
  // CrumbLinks do have padding-x, because they need to have a
  // interaction effect, which mis-aligns the breadcrumbs on the left.
  // This normalizes the behavior by moving the first item to left by
  // the same amount it has inner padding
  & > *:first-child {
    margin-left: ${({theme:n})=>`calc(-1*${n.spaces[2]})`};
  }
`,Df=m.forwardRef(({label:n,children:e,...t},r)=>{const i=m.Children.toArray(e);return d.jsx(M,{"aria-label":n,tag:"nav",...t,ref:r,children:d.jsx(Rf,{tag:"ol",children:m.Children.map(i,(o,s)=>{const a=i.length>1&&s+1<i.length;return d.jsxs(j,{inline:!0,tag:"li",children:[o,a&&d.jsx(cl,{})]})})})})});Df.displayName="Breadcrumbs";const Tf=m.forwardRef(({children:n,isCurrent:e=!1,...t},r)=>d.jsx(M,{paddingLeft:2,paddingRight:2,paddingTop:1,paddingBottom:1,ref:r,children:d.jsx(O,{variant:"pi",textColor:"neutral800",fontWeight:e?"bold":"regular","aria-current":e,...t,children:n})}));Tf.displayName="Crumb";const Of=$(an)`
  border-radius: ${({theme:n})=>n.borderRadius};
  color: ${({theme:n})=>n.colors.neutral600};
  font-size: ${({theme:n})=>n.fontSizes[1]};
  line-height: ${({theme:n})=>n.lineHeights[4]};
  padding: ${({theme:n})=>`${n.spaces[1]} ${n.spaces[2]}`};
  text-decoration: none;

  :hover,
  :focus {
    background-color: ${({theme:n})=>n.colors.neutral200};
    color: ${({theme:n})=>n.colors.neutral700};
  }
`,Ef=m.forwardRef(({children:n,...e},t)=>d.jsx(Of,{ref:t,...e,children:n}));Ef.displayName="CrumbLink";const Kt=n=>n.replaceAll(":","");function If(n,e){typeof n=="function"?n(e):n!=null&&(n.current=e)}function dl(...n){return e=>n.forEach(t=>If(t,e))}function Pe(...n){return m.useCallback(dl(...n),n)}const Pf=()=>typeof window>"u"||!window.navigator||/ServerSideRendering|^Deno\//.test(window.navigator.userAgent),bt=Pf()?m.useEffect:m.useLayoutEffect,Lf=m.useId||(()=>{});let zf=0;const Xe=n=>{const[e,t]=m.useState(Lf());return bt(()=>{n||t(r=>r??String(zf++))},[n]),n?.toString()??(e||"")},Ln=(n,e,{selectorToWatch:t,skipWhen:r=!1})=>{const i=Qi(e);m.useEffect(()=>{if(r||!n.current)return;const o={root:n.current,rootMargin:"0px"},s=c=>{c.forEach(h=>{h.isIntersecting&&n.current&&n.current.scrollHeight>n.current.clientHeight&&i(h)})},a=new IntersectionObserver(s,o),l=n.current.querySelector(t);return l&&a.observe(l),()=>{a.disconnect()}},[r,i,t,n])},mo="success-light",bo="danger-light",$r="default",zn="tertiary",Vn="secondary",ul="danger",fl="success",Cr="ghost",xo=[mo,bo],Vf=[$r,zn,Vn,ul,fl,Cr,...xo],Bf=["XS","S","M","L"],Ue=n=>n===mo||n===bo?`${n.substring(0,n.lastIndexOf("-"))}`:n===zn?"neutral":n===$r||n===Vn||Vf.every(e=>e!==n)?"primary":`${n}`,pl=({theme:n})=>R`
    border: 1px solid ${n.colors.neutral200};
    background: ${n.colors.neutral150};
    color: ${n.colors.neutral600};
    cursor: default;
  `,gl=({theme:n,$variant:e})=>[...xo,Vn].includes(e)?R`
      background-color: ${n.colors.neutral0};
    `:e===zn?R`
      background-color: ${n.colors.neutral100};
    `:e===Cr?R`
      background-color: ${n.colors.neutral100};
    `:e===$r?R`
      border: 1px solid ${n.colors.buttonPrimary500};
      background: ${n.colors.buttonPrimary500};
    `:R`
    border: 1px solid ${n.colors[`${Ue(e)}500`]};
    background: ${n.colors[`${Ue(e)}500`]};
  `,ml=({theme:n,$variant:e})=>[...xo,Vn].includes(e)?R`
      background-color: ${n.colors.neutral0};
      border: 1px solid ${n.colors[`${Ue(e)}600`]};
      color: ${n.colors[`${Ue(e)}600`]};
    `:e===zn||e===Cr?R`
      background-color: ${n.colors.neutral150};
    `:R`
    border: 1px solid ${n.colors[`${Ue(e)}600`]};
    background: ${n.colors[`${Ue(e)}600`]};
  `,bl=({theme:n,$variant:e})=>{switch(e){case bo:case mo:case Vn:return R`
        border: 1px solid ${n.colors[`${Ue(e)}200`]};
        background: ${n.colors[`${Ue(e)}100`]};
        color: ${n.colors[`${Ue(e)}700`]};
      `;case zn:return R`
        border: 1px solid ${n.colors.neutral200};
        background: ${n.colors.neutral0};
        color: ${n.colors.neutral800};
      `;case Cr:return R`
        border: 1px solid transparent;
        background: transparent;
        color: ${n.colors.neutral800};

        svg {
          fill: ${n.colors.neutral500};
        }
      `;case fl:case ul:return R`
        border: 1px solid ${n.colors[`${Ue(e)}600`]};
        background: ${n.colors[`${Ue(e)}600`]};
        color: ${n.colors.neutral0};
      `;default:return R`
        border: 1px solid ${n.colors.buttonPrimary600};
        background: ${n.colors.buttonPrimary600};
        color: ${n.colors.buttonNeutral0};
      `}},oi=Te(({variant:n=$r,startIcon:e,endIcon:t,disabled:r=!1,children:i,onClick:o,size:s=Bf[1],loading:a=!1,fullWidth:l=!1,type:c="button",...h},u)=>{const f=r||a,p=b=>{!f&&o&&o(b)},g=h.tag??"button";return d.jsxs(Hf,{ref:u,"aria-disabled":f,disabled:f,$size:s,$variant:n,tag:"button",onClick:p,hasRadius:!0,gap:2,inline:!0,alignItems:"center",justifyContent:"center",width:l?"100%":void 0,paddingLeft:4,paddingRight:4,cursor:"pointer",type:g==="button"||g==="input"?c:void 0,...h,children:[(e||a)&&d.jsx(j,{tag:"span","aria-hidden":!0,children:a?d.jsx(Ff,{}):e}),d.jsx(O,{variant:s==="S"?"pi":void 0,fontWeight:"bold",children:i}),t&&d.jsx(j,{tag:"span","aria-hidden":!0,children:t})]})}),Nf=$e`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
`,Ff=$(ua)`
  animation: ${Nf} 2s infinite linear;
  will-change: transform;
`,Hf=$(j)`
  ${({theme:n,$size:e})=>{const t=n.sizes.button[e];if(typeof t=="string")return`height: ${t};`;const r=[];return Object.entries(t).forEach(([i,o])=>{if(o){if(i==="initial")r.push(`height: ${o};`);else if(i in n.breakpoints){const s=n.breakpoints[i];r.push(`${s} { height: ${o}; }`)}}}),r.join(`
`)}}
  text-decoration: none;
  ${bl}

  &:hover {
    ${gl}
  }

  &:active {
    ${ml}
  }

  &[aria-disabled='true'] {
    ${pl}
  }

  @media (prefers-reduced-motion: no-preference) {
    transition:
      ${n=>n.theme.transitions.backgroundColor},
      ${n=>n.theme.transitions.color},
      border-color ${n=>n.theme.motion.timings[200]} ${n=>n.theme.motion.easings.easeOutQuad};
  }
`,vo=m.forwardRef(({children:n,description:e,label:t,defaultOpen:r,open:i,onOpenChange:o,delayDuration:s=500,disableHoverableContent:a,...l},c)=>!t&&!e?n:d.jsxs(fa,{defaultOpen:r,open:i,onOpenChange:o,delayDuration:s,disableHoverableContent:a,children:[d.jsx(pa,{asChild:!0,children:n}),d.jsx(ga,{children:d.jsx(Wf,{ref:c,sideOffset:8,...l,children:d.jsx(O,{variant:"pi",fontWeight:"bold",children:t||e})})})]})),Wf=$(ma)`
  background-color: ${n=>n.theme.colors.neutral900};
  color: ${n=>n.theme.colors.neutral0};
  padding-inline: ${n=>n.theme.spaces[2]};
  padding-block: ${n=>n.theme.spaces[2]};
  border-radius: ${n=>n.theme.borderRadius};
  z-index: ${n=>n.theme.zIndices.tooltip};
  will-change: opacity;
  transform-origin: var(--radix-tooltip-content-transform-origin);

  @media (prefers-reduced-motion: no-preference) {
    animation: ${de.fadeIn} ${n=>n.theme.motion.timings[200]}
      ${n=>n.theme.motion.easings.authenticMotion};
  }
`,xt=Te(({label:n,background:e,children:t,disabled:r=!1,onClick:i,size:o="S",variant:s="tertiary",withTooltip:a=!0,type:l="button",...c},h)=>{const u=d.jsx(gn,{"aria-disabled":r,background:r?"neutral150":e,tag:"button",display:"inline-flex",justifyContent:"center",hasRadius:!0,cursor:"pointer",...c,ref:h,$size:o,onClick:f=>{!r&&i&&i(f)},$variant:s,type:l,children:d.jsx(Cn,{label:n,children:t})});return a?d.jsx(vo,{label:n,children:u}):u}),gn=$(j)`
  text-decoration: none;

  ${n=>{switch(n.$size){case"XS":return R`
          padding-block: 0.7rem;
          padding-inline: 0.7rem;

          ${({theme:e})=>e.breakpoints.medium} {
            padding-block: 0.2rem;
            padding-inline: 0.2rem;
          }
        `;case"S":return R`
          padding-block: 1.1rem;
          padding-inline: 1.1rem;

          ${({theme:e})=>e.breakpoints.medium} {
            padding-block: 0.7rem;
            padding-inline: 0.7rem;
          }
        `;case"M":return R`
          padding-block: 1.1rem;
          padding-inline: 1.1rem;

          ${({theme:e})=>e.breakpoints.medium} {
            padding-block: 0.9rem;
            padding-inline: 0.9rem;
          }
        `;case"L":return R`
          padding-block: 1.5rem;
          padding-inline: 1.5rem;

          ${({theme:e})=>e.breakpoints.medium} {
            padding-block: 1.1rem;
            padding-inline: 1.1rem;
          }
        `}}}
  ${bl}
  ${n=>n.$variant==="tertiary"?R`
          color: ${n.theme.colors.neutral500};
        `:""}

  &:hover {
    ${gl}
    ${n=>n.$variant==="tertiary"?R`
            color: ${n.theme.colors.neutral600};
          `:""}
  }

  &:active {
    ${ml}
  }

  &[aria-disabled='true'] {
    ${pl}
  }

  @media (prefers-reduced-motion: no-preference) {
    transition:
      ${n=>n.theme.transitions.backgroundColor},
      ${n=>n.theme.transitions.color},
      border-color ${n=>n.theme.motion.timings[200]} ${n=>n.theme.motion.easings.easeOutQuad};
  }
`;$(j)`
  & ${gn}:first-child {
    border-radius: ${({theme:n})=>`${n.borderRadius} 0 0 ${n.borderRadius}`};
  }

  & ${gn}:last-child {
    border-radius: ${({theme:n})=>`0 ${n.borderRadius} ${n.borderRadius} 0`};
  }

  & ${gn} {
    border-radius: 0;

    & + ${gn} {
      border-left: none;
    }
  }
`;const si=Te(({children:n,href:e,disabled:t=!1,startIcon:r,endIcon:i,isExternal:o=!1,color:s="primary600",activeColor:a="primary700",...l},c)=>d.jsxs(qf,{ref:c,href:e,disabled:t,isExternal:o,$activeColor:a,$color:s,...l,children:[r,d.jsx(O,{textColor:t?"neutral600":s,children:n}),i,e&&!i&&o&&d.jsx(da,{fill:s})]})),qf=$(an)`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  gap: ${({theme:n})=>n.spaces[2]};
  pointer-events: ${({disabled:n})=>n?"none":void 0};

  svg {
    font-size: 1rem;

    path {
      fill: ${({disabled:n,$color:e,theme:t})=>n?t.colors.neutral600:t.colors[e||"primary600"]};
    }
  }

  &:hover {
    & > span {
      color: ${({theme:n,$color:e})=>n.colors[e||"primary600"]};
    }

    svg path {
      fill: ${({theme:n,$color:e})=>n.colors[e||"primary600"]};
    }
  }

  &:active {
    color: ${({theme:n,$activeColor:e})=>n.colors[e||"primary700"]};
  }

  ${yr};
`,Kf=n=>{switch(n){case"danger":return"danger100";default:return"primary100"}},Uf=(n,e)=>{switch(n){case"danger":return"danger700";default:return"neutral800"}},Pr=(n,e)=>{switch(n){case"danger":return e?"danger500":"danger700";default:return e?"neutral300":"neutral500"}},Gf=Ec,Yf=m.forwardRef(({label:n,endIcon:e=d.jsx(jt,{width:"1.2rem",height:"1.2rem","aria-hidden":!0}),tag:t=oi,icon:r,...i},o)=>{const s={...i,ref:o,type:"button"};return d.jsx(Ac,{asChild:!0,disabled:s.disabled,children:t===xt?d.jsx(xt,{label:n,variant:"tertiary",...s,children:r}):d.jsx(oi,{endIcon:e,variant:"ghost",...s})})}),Qf=m.forwardRef(({children:n,intersectionId:e,onCloseAutoFocus:t,popoverPlacement:r="bottom-start",...i},o)=>{const[s,a]=r.split("-");return d.jsx(ba,{children:d.jsx(Jf,{align:a,side:s,loop:!0,onCloseAutoFocus:t,asChild:!0,children:d.jsxs(xl,{ref:o,direction:"column",borderColor:"neutral150",hasRadius:!0,background:"neutral0",shadow:"filterShadow",maxHeight:"15rem",padding:1,marginTop:1,marginBottom:1,alignItems:"flex-start",position:"relative",overflow:"auto",...i,children:[n,d.jsx(M,{id:e,width:"100%",height:"1px"})]})})})}),xl=$(j)`
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch;
  z-index: ${n=>n.theme.zIndices.popover};

  &::-webkit-scrollbar {
    display: none;
  }
`,Jf=$(jc)`
  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${n=>n.theme.motion.timings[200]};

    &[data-state='open'] {
      animation-timing-function: ${n=>n.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${de.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${de.slideDownIn};
      }
    }
  }
`,vl=({theme:n,$variant:e})=>R`
  text-align: left;
  width: 100%;
  border-radius: ${n.borderRadius};
  padding: ${n.spaces[2]} ${n.spaces[4]};

  &[aria-disabled='true'] {
    cursor: not-allowed;
  }

  &[data-highlighted] {
    background-color: ${n.colors[Kf(e)]};
  }

  &:focus-visible {
    outline: none;

    &:after {
      content: none;
    }
  }

  color: ${n.colors[Uf(e)]};
`,Xf=$(j)`
  ${({theme:n,$variant:e})=>vl({theme:n,$variant:e})}
`;$(si)`
  /* We include this here again because typically when people use OptionLink they provide an as prop which cancels the Box props */
  color: ${({theme:n,color:e})=>tr(n.colors,e,void 0)};
  text-decoration: none;

  &:hover {
    color: unset;

    > svg {
      path {
        fill: ${({theme:n,$variant:e})=>n.colors[Pr(e,!1)]};
      }
    }
  }
  > svg {
    path {
      fill: ${({theme:n,$variant:e})=>n.colors[Pr(e,!1)]};
    }
  }
  &[aria-disabled='true'] {
    pointer-events: none;

    > svg {
      path {
        fill: ${({theme:n,$variant:e})=>n.colors[Pr(e,!0)]};
      }
    }
  }

  ${({theme:n,$variant:e})=>vl({theme:n,$variant:e})}
`;const _f=$(M)`
  /* Negative horizontal margin to compensate Menu.Content's padding */
  margin: ${({theme:n})=>n.spaces[1]} -${({theme:n})=>n.spaces[1]};
  width: calc(100% + ${({theme:n})=>n.spaces[2]});
  /* Hide separator if there's nothing above in the menu */
  &:first-child {
    display: none;
  }
`;m.forwardRef((n,e)=>d.jsx(Rc,{...n,asChild:!0,children:d.jsx(_f,{height:"1px",shrink:0,background:"neutral150",ref:e})}));m.forwardRef((n,e)=>d.jsx(Dc,{asChild:!0,children:d.jsx(Zf,{ref:e,variant:"sigma",textColor:"neutral600",...n})}));const Zf=$(O)`
  padding: ${({theme:n})=>n.spaces[2]} ${({theme:n})=>n.spaces[4]};
`;m.forwardRef(({disabled:n=!1,...e},t)=>d.jsx(Tc,{asChild:!0,disabled:n,children:d.jsxs(ep,{ref:t,color:"neutral800",tag:"button",type:"button",background:"transparent",borderStyle:"none",gap:5,...e,children:[d.jsx(O,{children:e.children}),d.jsx(Hi,{fill:"neutral500",height:"1.2rem",width:"1.2rem"})]})}));const ep=$(Xf)`
  &[data-state='open'] {
    background-color: ${({theme:n})=>n.colors.primary100};
  }
`;m.forwardRef((n,e)=>d.jsx(ba,{children:d.jsx(Oc,{sideOffset:8,asChild:!0,children:d.jsx(xl,{ref:e,direction:"column",borderStyle:"solid",borderWidth:"1px",borderColor:"neutral150",hasRadius:!0,background:"neutral0",shadow:"filterShadow",maxHeight:"15rem",padding:1,alignItems:"flex-start",overflow:"auto",...n})})}));const tp=Gf,np=Yf,rp=Qf,ip=m.forwardRef(({children:n,onOpen:e,onClose:t,popoverPlacement:r,onReachEnd:i,...o},s)=>{const a=m.useRef(null),l=Pe(s,a),c=m.useRef(null),[h,u]=m.useState(!1),f=x=>{i&&i(x)},p=x=>{x&&typeof e=="function"?e():!x&&typeof t=="function"&&t(),u(x)},g=Xe(),b=`intersection-${Kt(g)}`;return Ln(c,f,{selectorToWatch:`#${b}`,skipWhen:!h}),d.jsxs(tp,{onOpenChange:p,children:[d.jsx(np,{ref:l,...o,children:o.label}),d.jsx(rp,{ref:c,intersectionId:b,popoverPlacement:r,children:n})]})}),op=$(ip)`
  padding: ${({theme:n})=>`${n.spaces[1]} ${n.spaces[2]}`};
  height: unset;

  :hover,
  :focus {
    background-color: ${({theme:n})=>n.colors.neutral200};
  }
`,sp=m.forwardRef(({children:n,...e},t)=>d.jsx(op,{ref:t,endIcon:null,size:"S",...e,children:n}));sp.displayName="CrumbSimpleMenu";const wl=m.createContext({id:""}),ap=()=>m.useContext(wl);m.forwardRef(({id:n,...e},t)=>{const r=Xe(n),i=m.useMemo(()=>({id:r}),[r]);return d.jsx(wl.Provider,{value:i,children:d.jsx(M,{ref:t,id:n,tabIndex:0,hasRadius:!0,background:"neutral0",borderStyle:"solid",borderWidth:"1px",borderColor:"neutral150",shadow:"tableShadow",tag:"article","aria-labelledby":`${r}-title`,...e})})});const lp=m.forwardRef(({position:n,...e},t)=>d.jsx(hp,{ref:t,$position:n,...e,direction:"row",gap:2})),hp=$(j)`
  position: absolute;
  top: ${({theme:n})=>n.spaces[3]};
  right: ${({$position:n,theme:e})=>{if(n==="end")return e.spaces[3]}};
  left: ${({$position:n,theme:e})=>{if(n==="start")return e.spaces[3]}};
`;$.img`
  // inline flows is based on typography and displays an extra white space below the image
  // switch to block is required in order to make the img stick the bottom of the container
  // addition infos: https://stackoverflow.com/questions/5804256/image-inside-div-has-extra-space-below-the-image
  margin: 0;
  padding: 0;
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
`;$.div`
  display: flex;
  justify-content: center;
  height: ${({$size:n})=>n==="S"?"8.8rem":"16.4rem"};
  width: 100%;
  background: repeating-conic-gradient(${({theme:n})=>n.colors.neutral100} 0% 25%, transparent 0% 50%) 50% / 20px
    20px;
  border-top-left-radius: ${({theme:n})=>n.borderRadius};
  border-top-right-radius: ${({theme:n})=>n.borderRadius};
`;$.div`
  margin-left: auto;
  flex-shrink: 0;
`;$(hl)`
  margin-left: ${({theme:n})=>n.spaces[1]};
`;const cp=({fill:n,...e})=>{const{colors:t}=Od();return d.jsx(M,{tag:"svg",viewBox:"0 0 32 32",xmlns:"http://www.w3.org/2000/svg",fill:n?t[n]:void 0,...e,children:d.jsx("path",{d:"M29.0613 10.0613L13.0613 26.0613C12.9219 26.2011 12.7563 26.3121 12.574 26.3878C12.3917 26.4635 12.1962 26.5024 11.9988 26.5024C11.8013 26.5024 11.6059 26.4635 11.4235 26.3878C11.2412 26.3121 11.0756 26.2011 10.9363 26.0613L3.93626 19.0613C3.79673 18.9217 3.68605 18.7561 3.61053 18.5738C3.53502 18.3915 3.49615 18.1961 3.49615 17.9988C3.49615 17.8014 3.53502 17.606 3.61053 17.4237C3.68605 17.2414 3.79673 17.0758 3.93626 16.9363C4.07579 16.7967 4.24143 16.686 4.42374 16.6105C4.60604 16.535 4.80143 16.4962 4.99876 16.4962C5.19608 16.4962 5.39147 16.535 5.57378 16.6105C5.75608 16.686 5.92173 16.7967 6.06126 16.9363L12 22.875L26.9388 7.93876C27.2205 7.65697 27.6027 7.49866 28.0013 7.49866C28.3998 7.49866 28.782 7.65697 29.0638 7.93876C29.3455 8.22055 29.5039 8.60274 29.5039 9.00126C29.5039 9.39977 29.3455 9.78197 29.0638 10.0638L29.0613 10.0613Z"})})},Xo=m.forwardRef(({defaultChecked:n,checked:e,onCheckedChange:t,...r},i)=>{const o=m.useRef(null),[s,a]=tt({defaultProp:n,prop:e,onChange:t}),l=Pe(o,i);return d.jsx(dp,{ref:l,checked:s,onCheckedChange:a,...r,children:d.jsxs(up,{forceMount:!0,children:[s===!0?d.jsx(cp,{width:"1.6rem",fill:"neutral0"}):null,s==="indeterminate"?d.jsx(Ic,{fill:"neutral0"}):null]})})}),dp=$(Pc)`
  background: ${n=>n.theme.colors.neutral0};
  width: 2rem;
  height: 2rem;
  border-radius: ${n=>n.theme.borderRadius};
  border: 1px solid ${n=>n.theme.colors.neutral300};
  position: relative;
  z-index: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  // this ensures the checkbox is always a square even in flex-containers.
  flex: 0 0 2rem;

  &[data-state='checked']:not([data-disabled]),
  &[data-state='indeterminate']:not([data-disabled]) {
    border: 1px solid ${n=>n.theme.colors.primary600};
    background-color: ${n=>n.theme.colors.primary600};
  }

  &[data-disabled] {
    background-color: ${n=>n.theme.colors.neutral200};
  }

  /* increase target size for touch devices https://www.w3.org/WAI/WCAG21/Understanding/target-size.html */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    z-index: -1;
    min-width: 44px;
    min-height: 44px;
  }
`,up=$(Lc)`
  display: inline-flex;
  pointer-events: auto !important;
  width: 100%;
  height: 100%;
  cursor: pointer;
  justify-content: center;
  align-items: center;

  &[data-disabled] {
    cursor: not-allowed;
  }
`,wo=m.forwardRef(({children:n,...e},t)=>{const r=Xe(e.id);return n?d.jsxs(j,{gap:2,children:[d.jsx(Xo,{id:r,...e}),d.jsx(O,{tag:"label",textColor:"neutral800",htmlFor:r,children:n})]}):d.jsx(Xo,{ref:t,...e})});m.forwardRef((n,e)=>{const{id:t}=ap();return d.jsx(lp,{position:"start",children:d.jsx(wo,{"aria-labelledby":`${t}-title`,...n,ref:e})})});$(M)`
  word-break: break-all;
`;$(j)`
  border-bottom: 1px solid ${({theme:n})=>n.colors.neutral150};
`;const Ce={DOWN:"ArrowDown",UP:"ArrowUp",RIGHT:"ArrowRight",LEFT:"ArrowLeft",ESCAPE:"Escape",ENTER:"Enter",END:"End",HOME:"Home",PAGE_UP:"PageUp",PAGE_DOWN:"PageDown"},fp=$(M)`
  grid-template-columns: auto 1fr auto;
  grid-template-areas: 'startAction slides endAction';
`,pp=$(j)`
  grid-area: slides;
`,_o=$(M)`
  grid-area: ${({$area:n})=>n};

  &:focus svg path,
  &:hover svg path {
    fill: ${({theme:n})=>n.colors.neutral900};
  }
`,gp=m.forwardRef(({actions:n,children:e,label:t,nextLabel:r,onNext:i,onPrevious:o,previousLabel:s,secondaryLabel:a,selectedSlide:l,...c},h)=>{const u=m.useRef(null),f=m.useRef(null),p=m.Children.map(e,(g,b)=>m.cloneElement(g,{selected:b===l}));return d.jsx(M,{ref:h,...c,onKeyDown:g=>{switch(g.key){case Ce.RIGHT:{g.preventDefault(),f!=null&&f.current&&f.current.focus(),i&&i();break}case Ce.LEFT:{g.preventDefault(),u!=null&&u.current&&u.current.focus(),o&&o();break}}},children:d.jsxs(M,{padding:2,borderColor:"neutral200",hasRadius:!0,background:"neutral100",children:[d.jsxs(fp,{tag:"section","aria-roledescription":"carousel","aria-label":t,display:"grid",position:"relative",children:[p&&p.length>1&&d.jsxs(d.Fragment,{children:[d.jsx(_o,{tag:"button",onClick:o,$area:"startAction",ref:u,type:"button",children:d.jsx(Cn,{label:s,children:d.jsx(xa,{width:"1.6rem",height:"1.6rem",fill:"neutral600"})})}),d.jsx(_o,{tag:"button",onClick:i,$area:"endAction",ref:f,type:"button",children:d.jsx(Cn,{label:r,children:d.jsx(Hi,{width:"1.6rem",height:"1.6rem",fill:"neutral600"})})})]}),d.jsx(pp,{"aria-live":"polite",paddingLeft:2,paddingRight:2,width:"100%",overflow:"hidden",children:p}),n]}),a&&d.jsx(M,{paddingTop:2,paddingLeft:4,paddingRight:4,children:d.jsx(vo,{label:a,children:d.jsx(j,{justifyContent:"center",children:d.jsx(O,{variant:"pi",textColor:"neutral600",ellipsis:!0,children:a})})})})]})})}),yt=(n="&")=>({theme:e,$hasError:t=!1})=>R`
    outline: none;
    box-shadow: none;
    transition-property: border-color, box-shadow, fill;
    transition-duration: 0.2s;

    ${n}:focus-within {
      border: 1px solid ${t?e.colors.danger600:e.colors.primary600};
      box-shadow: ${t?e.colors.danger600:e.colors.primary600} 0px 0px 0px 2px;
    }
  `,[mp,Fe]=on("Field",{}),Ut=m.forwardRef(({children:n,name:e,error:t=!1,hint:r,id:i,required:o=!1,...s},a)=>{const l=Xe(i),[c,h]=m.useState();return d.jsx(mp,{name:e,id:l,error:t,hint:r,required:o,labelNode:c,setLabelNode:h,children:d.jsx(j,{direction:"column",alignItems:"stretch",gap:1,ref:a,...s,children:n})})}),yl=m.forwardRef(({children:n,action:e,...t},r)=>{const{id:i,required:o,setLabelNode:s}=Fe("Label"),a=Pe(r,s);return n?d.jsxs(j,{alignItems:"center",children:[d.jsxs(bp,{ref:a,variant:"pi",textColor:"neutral800",fontWeight:"bold",...t,id:`${i}-label`,htmlFor:i,tag:"label",ellipsis:!0,children:[n,o&&d.jsx(O,{"aria-hidden":!0,lineHeight:"1em",textColor:"danger600",children:"*"})]}),e&&d.jsx(xp,{marginLeft:1,children:e})]}):null}),bp=$(O)`
  display: block;
`,xp=$(j)`
  line-height: 0;
  color: ${({theme:n})=>n.colors.neutral500};
`,yo=m.forwardRef(({endAction:n,startAction:e,disabled:t=!1,onChange:r,hasError:i,required:o,className:s,size:a="M",...l},c)=>{const{id:h,error:u,hint:f,name:p,required:g}=Fe("Input");let b;u?b=`${h}-error`:f&&(b=`${h}-hint`);const x=!!u,v=m.useRef(null),w=m.useRef(null),y=Pe(w,c),C=k=>{!t&&r&&r(k)};return m.useLayoutEffect(()=>{if(v.current&&w.current){const k=v.current.offsetWidth,S=w.current;if(S){const A=k+8+16;S.style.paddingRight=`${A}px`}}},[n]),d.jsxs(yp,{gap:2,justifyContent:"space-between",$hasError:x||i,$disabled:t,$size:a,$hasLeftAction:!!e,$hasRightAction:!!n,className:s,children:[e,d.jsx(vp,{id:h,name:p,ref:y,$size:a,"aria-describedby":b,"aria-invalid":x||i,"aria-disabled":t,disabled:t,"data-disabled":t?"":void 0,onChange:C,"aria-required":g||o,$hasLeftAction:!!e,$hasRightAction:!!n,...l}),n&&d.jsx(wp,{ref:v,children:n})]})}),vp=$.input`
  border: none;
  border-radius: ${({theme:n})=>n.borderRadius};
  cursor: ${n=>n["aria-disabled"]?"not-allowed":void 0};

  color: ${({theme:n})=>n.colors.neutral800};
  font-weight: 400;
  font-size: ${n=>n.theme.fontSizes[3]};
  line-height: 2.4rem;
  display: block;
  width: 100%;
  background: inherit;

  ${({theme:n})=>n.breakpoints.medium} {
    font-size: ${({theme:n})=>n.fontSizes[2]};
    line-height: 2.2rem;
  }

  &::placeholder {
    color: ${({theme:n})=>n.colors.neutral600};
    opacity: 1;
  }

  &[aria-disabled='true'] {
    color: inherit;
  }

  //focus managed by InputWrapper
  &:focus {
    outline: none;
    box-shadow: none;
  }

  ${n=>{switch(n.$size){case"S":return R`
          padding-inline-start: ${n.$hasLeftAction?0:n.theme.spaces[4]};
          padding-inline-end: ${n.$hasRightAction?0:n.theme.spaces[4]};
          padding-block: ${n.theme.spaces[2]};

          ${({theme:e})=>e.breakpoints.medium} {
            padding-block: ${n.theme.spaces[1]};
          }
        `;default:return R`
          padding-inline-start: ${n.$hasLeftAction?0:n.theme.spaces[4]};
          padding-inline-end: ${n.$hasRightAction?0:n.theme.spaces[4]};
          padding-block: ${n.theme.spaces[3]};

          ${({theme:e})=>e.breakpoints.medium} {
            padding-block: ${n.theme.spaces[2]};
          }
        `}}}
`,wp=$(j)`
  position: absolute;
  right: ${({theme:n})=>n.spaces[4]};
  top: 50%;
  transform: translateY(-50%);
`,yp=$(j)`
  border: 1px solid ${({theme:n,$hasError:e})=>e?n.colors.danger600:n.colors.neutral200};
  border-radius: ${({theme:n})=>n.borderRadius};
  background: ${({theme:n})=>n.colors.neutral0};
  padding-inline-start: ${({$hasLeftAction:n,theme:e})=>n?e.spaces[4]:0};
  position: relative;

  ${yt()}
  ${({theme:n,$disabled:e})=>e?R`
          color: ${n.colors.neutral600};
          background: ${n.colors.neutral150};
        `:void 0};
`,$p=()=>{const{id:n,hint:e,error:t}=Fe("Hint");return!e||t?null:d.jsx(O,{variant:"pi",tag:"p",id:`${n}-hint`,textColor:"neutral600",children:e})},Cp=()=>{const{id:n,error:e}=Fe("Error");return!e||typeof e!="string"?null:d.jsx(O,{variant:"pi",tag:"p",id:`${n}-error`,textColor:"danger600","data-strapi-field-error":!0,children:e})};m.forwardRef(({label:n,children:e,...t},r)=>d.jsx(Sp,{justifyContent:"unset",background:"transparent",borderStyle:"none",...t,type:"button",tag:"button",ref:r,children:d.jsx(Cn,{label:n,children:e})}));const Sp=$(j)`
  font-size: 1.6rem;
  padding: 0;
`;m.forwardRef(({actions:n,children:e,error:t,hint:r,label:i,labelAction:o,nextLabel:s,onNext:a,onPrevious:l,previousLabel:c,required:h,secondaryLabel:u,selectedSlide:f,id:p,...g},b)=>{const x=Xe(p);return d.jsx(Ut,{hint:r,error:t,id:x,required:h,children:d.jsxs(j,{direction:"column",alignItems:"stretch",gap:1,children:[i&&d.jsx(yl,{action:o,children:i}),d.jsx(gp,{ref:b,actions:n,label:i,nextLabel:s,onNext:a,onPrevious:l,previousLabel:c,secondaryLabel:u,selectedSlide:f,id:x,...g,children:e}),d.jsx($p,{}),d.jsx(Cp,{})]})})});$(M)`
  ${nl}
`;$(j)`
  display: ${({$selected:n})=>n?"flex":"none"};
`;const $l=R`
  font-size: 1.6rem;
  line-height: 2.4rem;

  ${({theme:n})=>n.breakpoints.medium} {
    font-size: 1.4rem;
    line-height: 2.2rem;
  }
`,$o=({$size:n="M",$hasValue:e=!1,$hasClear:t=!1,theme:r})=>{switch(n){case"S":return R`
        padding-block: calc(
          ${e&&t?r.spaces[1]:r.spaces[2]} - 1px
        ); // 1px to compensate for the border

        ${r.breakpoints.medium} {
          padding-block: ${r.spaces[1]};
        }
      `;default:return R`
        padding-block: calc(
          ${e&&t?r.spaces[2]:r.spaces[3]} - 1px
        ); // 1px to compensate for the border

        ${r.breakpoints.medium} {
          padding-block: ${r.spaces[2]};
        }
      `}},Sr=m.forwardRef(({children:n,viewportRef:e,...t},r)=>d.jsxs(kp,{ref:r,...t,children:[d.jsx(Mp,{ref:e,children:n}),d.jsx(Zo,{orientation:"vertical",children:d.jsx(es,{})}),d.jsx(Zo,{orientation:"horizontal",children:d.jsx(es,{})})]})),kp=$(zc)`
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
`,Mp=$(Vc)`
  min-width: 100%;
`,Zo=$(Bc)`
  display: flex;
  /* ensures no selection */
  user-select: none;
  /* disable browser handling of all panning and zooming gestures on touch devices */
  touch-action: none;

  &[data-orientation='vertical'] {
    width: 0.4rem;
    margin: 0.4rem;
  }

  &[data-orientation='horizontal'] {
    flex-direction: column;
    height: 0.4rem;
    margin: 0.4rem;
  }
`,es=$(Nc)`
  position: relative;
  flex: 1;
  background-color: ${n=>n.theme.colors.neutral150};
  border-radius: 0.4rem;

  /* increase target size for touch devices https://www.w3.org/WAI/WCAG21/Understanding/target-size.html */
  @media (hover: none), (pointer: coarse) {
    &::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100%;
      height: 100%;
      min-width: 44px;
      min-height: 44px;
    }
  }
`,Ap="data:image/svg+xml,%3csvg%20width='63'%20height='63'%20viewBox='0%200%2063%2063'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M42.5563%2011.9816C39.484%2010.3071%2035.8575%209.29097%2032.3354%209.13521C28.6443%208.92888%2024.8295%209.72318%2021.3336%2011.4129C20.9123%2011.5901%2020.5376%2011.8101%2020.1722%2012.0249L20.0108%2012.1179C19.8774%2012.1951%2019.7441%2012.2724%2019.608%2012.3536C19.3253%2012.5146%2019.0492%2012.6744%2018.7544%2012.8792C18.5463%2013.0329%2018.3395%2013.1759%2018.1301%2013.323C17.5658%2013.7208%2016.9868%2014.1317%2016.4983%2014.5979C14.8476%2015.9524%2013.5571%2017.6075%2012.6071%2018.9214C10.4365%2022.1566%209.08622%2025.9567%208.80702%2029.6143L8.7764%2030.1588C8.73328%2030.9196%208.68476%2031.7057%208.75353%2032.4555C8.76648%2032.6084%208.7661%2032.7638%208.77506%2032.914C8.78895%2033.229%208.80152%2033.5373%208.846%2033.8672L9.07396%2035.4221C9.09756%2035.5764%209.1198%2035.7413%209.1633%2035.9263L9.65919%2037.9272L10.138%2039.2823C10.2729%2039.6673%2010.4158%2040.0751%2010.6%2040.43C12.0292%2043.637%2014.1425%2046.4578%2016.7063%2048.585C19.0508%2050.5296%2021.824%2052.0023%2024.7491%2052.8452L26.2371%2053.2376C26.3781%2053.2693%2026.4926%2053.2889%2026.6031%2053.3058L26.7775%2053.3311C27.0052%2053.3636%2027.2195%2053.3986%2027.4445%2053.435C27.8598%2053.5076%2028.2672%2053.5748%2028.7079%2053.6183L30.5641%2053.7229C30.9516%2053.7249%2031.3352%2053.7068%2031.7081%2053.6874C31.9039%2053.681%2032.0984%2053.6681%2032.3288%2053.662C34.5253%2053.4772%2036.5106%2053.0634%2038.0516%2052.4652C38.1769%2052.4171%2038.3008%2052.3796%2038.4234%2052.3355C38.6727%2052.2499%2038.9259%2052.167%2039.1432%2052.0599L40.8591%2051.2626L42.5702%2050.266C42.9009%2050.0682%2043.0205%2049.6414%2042.8282%2049.2984C42.632%2048.9526%2042.2034%2048.8308%2041.8634%2049.0166L40.1792%2049.9218L38.4995%2050.6224C38.3169%2050.6953%2038.121%2050.7534%2037.9224%2050.8155C37.7838%2050.8489%2037.6518%2050.8983%2037.5012%2050.9408C36.0711%2051.435%2034.2445%2051.7425%2032.244%2051.8346C32.0442%2051.8383%2031.8471%2051.8379%2031.654%2051.8403C31.3051%2051.8414%2030.9602%2051.8451%2030.6392%2051.8305L28.9177%2051.6725C28.5476%2051.619%2028.1695%2051.5427%2027.7848%2051.4678C27.5639%2051.4167%2027.3376%2051.3737%2027.1299%2051.3374L26.9529%2051.2987C26.8704%2051.2834%2026.7772%2051.2667%2026.7333%2051.2543L25.3466%2050.8322C22.7651%2049.9789%2020.33%2048.5729%2018.2942%2046.7557C16.1056%2044.7951%2014.3339%2042.2335%2013.1742%2039.3582C12.0276%2036.6013%2011.5988%2033.2792%2011.9716%2030.0076C12.3145%2027.0213%2013.3948%2024.1635%2015.1858%2021.5083C15.3034%2021.3339%2015.421%2021.1596%2015.5212%2021.0196C16.4309%2019.8688%2017.5408%2018.5589%2018.9483%2017.496C19.3367%2017.1525%2019.7862%2016.856%2020.2611%2016.5478C20.4878%2016.4009%2020.7079%2016.2553%2020.8907%2016.1306C21.0974%2016.0048%2021.3188%2015.8831%2021.5348%2015.7694C21.6761%2015.6975%2021.8162%2015.619%2021.9388%2015.5576L22.1002%2015.4646C22.4002%2015.3037%2022.6749%2015.1546%2022.9908%2015.039L24.1186%2014.5715C24.3399%2014.4844%2024.5718%2014.4159%2024.7997%2014.3447C24.953%2014.2982%2025.0982%2014.2635%2025.2635%2014.2078C25.786%2014.0182%2026.3283%2013.9112%2026.9105%2013.7965C27.117%2013.7571%2027.3302%2013.7163%2027.5608%2013.6585C27.7553%2013.611%2027.9737%2013.5969%2028.2082%2013.5762C28.364%2013.5603%2028.5172%2013.5483%2028.6318%2013.5333C28.7876%2013.5173%2028.9342%2013.5066%2029.0927%2013.4867C29.3285%2013.4555%2029.5456%2013.4347%2029.7494%2013.4337C30.0237%2013.44%2030.2994%2013.4357%2030.5777%2013.4274C31.0811%2013.421%2031.5579%2013.4197%2032.0318%2013.4914C34.9664%2013.7352%2037.7144%2014.6085%2040.2052%2016.0868C42.3489%2017.3655%2044.2716%2019.1525%2045.7607%2021.264C47.0255%2023.0628%2047.9756%2025.0528%2048.4928%2027.0393C48.572%2027.3176%2048.6299%2027.5931%2048.6839%2027.8659C48.7154%2028.0428%2048.7563%2028.2145%2048.7892%2028.3636C48.8037%2028.4541%2048.8208%2028.5406%2048.8445%2028.6258C48.8749%2028.7443%2048.8986%2028.864%2048.9116%2028.9651L48.9793%2029.6047C48.9922%2029.7748%2049.0132%2029.9331%2049.0301%2030.0887C49.0668%2030.3268%2049.0889%2030.5608%2049.0964%2030.7561L49.1083%2031.9001C49.1312%2032.3307%2049.089%2032.7116%2049.0522%2033.0673C49.0384%2033.2598%2049.0126%2033.4443%2049.0123%2033.5824C48.9961%2033.6926%2048.9918%2033.7935%2048.9836%2033.8917C48.9753%2034.0072%2048.9724%2034.1148%2048.9414%2034.2554L48.5449%2036.3059C48.3134%2037.8623%2049.3793%2039.3365%2050.9488%2039.5822C52.0417%2039.7601%2053.1536%2039.2819%2053.7711%2038.3664C54.0063%2038.0176%2054.1604%2037.6257%2054.2227%2037.2064L54.5217%2035.2574C54.5514%2035.0756%2054.572%2034.83%2054.5846%2034.5791L54.6028%2034.2338C54.6098%2034.0598%2054.6223%2033.8779%2054.6347%2033.6788C54.6734%2033.1052%2054.7163%2032.4479%2054.6619%2031.8058L54.5867%2030.4289C54.5622%2030.0952%2054.5097%2029.76%2054.4559%2029.4181C54.431%2029.2572%2054.4048%2029.0896%2054.3826%2028.9074L54.2687%2028.104C54.2332%2027.9244%2054.1804%2027.7273%2054.1329%2027.5396L54.0643%2027.2454C54.0195%2027.071%2053.9773%2026.8927%2053.9338%2026.7076C53.8455%2026.3309%2053.7479%2025.9422%2053.613%2025.5571C52.84%2023.0292%2051.5383%2020.5194%2049.8338%2018.2799C47.8544%2015.682%2045.3333%2013.5087%2042.5563%2011.9816Z'%20fill='%234945FF'/%3e%3c/svg%3e",jp=m.forwardRef(({children:n,small:e=!1,...t},r)=>d.jsxs("div",{role:"alert","aria-live":"assertive",ref:r,...t,children:[d.jsx(sn,{children:n}),d.jsx(Dp,{src:Ap,"aria-hidden":!0,$small:e})]})),Rp=$e`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
`,Dp=$.img`
  animation: ${Rp} 1s infinite linear;
  will-change: transform;
  ${({$small:n,theme:e})=>n&&`width: ${e.spaces[6]}; height: ${e.spaces[6]};`}
`;function zt(n,e,t){let r=t.initialDeps??[],i;function o(){var s,a,l,c;let h;t.key&&(s=t.debug)!=null&&s.call(t)&&(h=Date.now());const u=n();if(!(u.length!==r.length||u.some((p,g)=>r[g]!==p)))return i;r=u;let f;if(t.key&&(a=t.debug)!=null&&a.call(t)&&(f=Date.now()),i=e(...u),t.key&&(l=t.debug)!=null&&l.call(t)){const p=Math.round((Date.now()-h)*100)/100,g=Math.round((Date.now()-f)*100)/100,b=g/16,x=(v,w)=>{for(v=String(v);v.length<w;)v=" "+v;return v};console.info(`%c⏱ ${x(g,5)} /${x(p,5)} ms`,`
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0,Math.min(120-120*b,120))}deg 100% 31%);`,t?.key)}return(c=t?.onChange)==null||c.call(t,i),i}return o.updateDeps=s=>{r=s},o}function ts(n,e){if(n===void 0)throw new Error("Unexpected undefined");return n}const Tp=(n,e)=>Math.abs(n-e)<1.01,Op=(n,e,t)=>{let r;return function(...i){n.clearTimeout(r),r=n.setTimeout(()=>e.apply(this,i),t)}},ns=n=>{const{offsetWidth:e,offsetHeight:t}=n;return{width:e,height:t}},Ep=n=>n,Ip=n=>{const e=Math.max(n.startIndex-n.overscan,0),t=Math.min(n.endIndex+n.overscan,n.count-1),r=[];for(let i=e;i<=t;i++)r.push(i);return r},Pp=(n,e)=>{const t=n.scrollElement;if(!t)return;const r=n.targetWindow;if(!r)return;const i=s=>{const{width:a,height:l}=s;e({width:Math.round(a),height:Math.round(l)})};if(i(ns(t)),!r.ResizeObserver)return()=>{};const o=new r.ResizeObserver(s=>{const a=()=>{const l=s[0];if(l!=null&&l.borderBoxSize){const c=l.borderBoxSize[0];if(c){i({width:c.inlineSize,height:c.blockSize});return}}i(ns(t))};n.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(a):a()});return o.observe(t,{box:"border-box"}),()=>{o.unobserve(t)}},rs={passive:!0},is=typeof window>"u"?!0:"onscrollend"in window,Lp=(n,e)=>{const t=n.scrollElement;if(!t)return;const r=n.targetWindow;if(!r)return;let i=0;const o=n.options.useScrollendEvent&&is?()=>{}:Op(r,()=>{e(i,!1)},n.options.isScrollingResetDelay),s=h=>()=>{const{horizontal:u,isRtl:f}=n.options;i=u?t.scrollLeft*(f&&-1||1):t.scrollTop,o(),e(i,h)},a=s(!0),l=s(!1);l(),t.addEventListener("scroll",a,rs);const c=n.options.useScrollendEvent&&is;return c&&t.addEventListener("scrollend",l,rs),()=>{t.removeEventListener("scroll",a),c&&t.removeEventListener("scrollend",l)}},zp=(n,e,t)=>{if(e!=null&&e.borderBoxSize){const r=e.borderBoxSize[0];if(r)return Math.round(r[t.options.horizontal?"inlineSize":"blockSize"])}return n[t.options.horizontal?"offsetWidth":"offsetHeight"]},Vp=(n,{adjustments:e=0,behavior:t},r)=>{var i,o;const s=n+e;(o=(i=r.scrollElement)==null?void 0:i.scrollTo)==null||o.call(i,{[r.options.horizontal?"left":"top"]:s,behavior:t})};class Bp{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this.measurementsCache=[],this.itemSizeCache=new Map,this.pendingMeasuredCacheIndexes=[],this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this.scrollAdjustments=0,this.elementsCache=new Map,this.observer=(()=>{let t=null;const r=()=>t||(!this.targetWindow||!this.targetWindow.ResizeObserver?null:t=new this.targetWindow.ResizeObserver(i=>{i.forEach(o=>{const s=()=>{this._measureElement(o.target,o)};this.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(s):s()})}));return{disconnect:()=>{var i;(i=r())==null||i.disconnect(),t=null},observe:i=>{var o;return(o=r())==null?void 0:o.observe(i,{box:"border-box"})},unobserve:i=>{var o;return(o=r())==null?void 0:o.unobserve(i)}}})(),this.range=null,this.setOptions=t=>{Object.entries(t).forEach(([r,i])=>{typeof i>"u"&&delete t[r]}),this.options={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:Ep,rangeExtractor:Ip,onChange:()=>{},measureElement:zp,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:"data-index",initialMeasurementsCache:[],lanes:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,...t}},this.notify=t=>{var r,i;(i=(r=this.options).onChange)==null||i.call(r,this,t)},this.maybeNotify=zt(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),t=>{this.notify(t)},{key:"maybeNotify",debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{this.unsubs.filter(Boolean).forEach(t=>t()),this.unsubs=[],this.observer.disconnect(),this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{var t;const r=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==r){if(this.cleanup(),!r){this.maybeNotify();return}this.scrollElement=r,this.scrollElement&&"ownerDocument"in this.scrollElement?this.targetWindow=this.scrollElement.ownerDocument.defaultView:this.targetWindow=((t=this.scrollElement)==null?void 0:t.window)??null,this.elementsCache.forEach(i=>{this.observer.observe(i)}),this._scrollToOffset(this.getScrollOffset(),{adjustments:void 0,behavior:void 0}),this.unsubs.push(this.options.observeElementRect(this,i=>{this.scrollRect=i,this.maybeNotify()})),this.unsubs.push(this.options.observeElementOffset(this,(i,o)=>{this.scrollAdjustments=0,this.scrollDirection=o?this.getScrollOffset()<i?"forward":"backward":null,this.scrollOffset=i,this.isScrolling=o,this.maybeNotify()}))}},this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?"width":"height"]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??(typeof this.options.initialOffset=="function"?this.options.initialOffset():this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getFurthestMeasurement=(t,r)=>{const i=new Map,o=new Map;for(let s=r-1;s>=0;s--){const a=t[s];if(i.has(a.lane))continue;const l=o.get(a.lane);if(l==null||a.end>l.end?o.set(a.lane,a):a.end<l.end&&i.set(a.lane,!0),i.size===this.options.lanes)break}return o.size===this.options.lanes?Array.from(o.values()).sort((s,a)=>s.end===a.end?s.index-a.index:s.end-a.end)[0]:void 0},this.getMeasurementOptions=zt(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled],(t,r,i,o,s)=>(this.pendingMeasuredCacheIndexes=[],{count:t,paddingStart:r,scrollMargin:i,getItemKey:o,enabled:s}),{key:!1}),this.getMeasurements=zt(()=>[this.getMeasurementOptions(),this.itemSizeCache],({count:t,paddingStart:r,scrollMargin:i,getItemKey:o,enabled:s},a)=>{if(!s)return this.measurementsCache=[],this.itemSizeCache.clear(),[];this.measurementsCache.length===0&&(this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(h=>{this.itemSizeCache.set(h.key,h.size)}));const l=this.pendingMeasuredCacheIndexes.length>0?Math.min(...this.pendingMeasuredCacheIndexes):0;this.pendingMeasuredCacheIndexes=[];const c=this.measurementsCache.slice(0,l);for(let h=l;h<t;h++){const u=o(h),f=this.options.lanes===1?c[h-1]:this.getFurthestMeasurement(c,h),p=f?f.end+this.options.gap:r+i,g=a.get(u),b=typeof g=="number"?g:this.options.estimateSize(h),x=p+b,v=f?f.lane:h%this.options.lanes;c[h]={index:h,start:p,size:b,end:x,key:u,lane:v}}return this.measurementsCache=c,c},{key:"getMeasurements",debug:()=>this.options.debug}),this.calculateRange=zt(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes],(t,r,i,o)=>this.range=t.length>0&&r>0?Np({measurements:t,outerSize:r,scrollOffset:i,lanes:o}):null,{key:"calculateRange",debug:()=>this.options.debug}),this.getVirtualIndexes=zt(()=>{let t=null,r=null;const i=this.calculateRange();return i&&(t=i.startIndex,r=i.endIndex),this.maybeNotify.updateDeps([this.isScrolling,t,r]),[this.options.rangeExtractor,this.options.overscan,this.options.count,t,r]},(t,r,i,o,s)=>o===null||s===null?[]:t({startIndex:o,endIndex:s,overscan:r,count:i}),{key:"getVirtualIndexes",debug:()=>this.options.debug}),this.indexFromElement=t=>{const r=this.options.indexAttribute,i=t.getAttribute(r);return i?parseInt(i,10):(console.warn(`Missing attribute name '${r}={index}' on measured element.`),-1)},this._measureElement=(t,r)=>{const i=this.indexFromElement(t),o=this.measurementsCache[i];if(!o)return;const s=o.key,a=this.elementsCache.get(s);a!==t&&(a&&this.observer.unobserve(a),this.observer.observe(t),this.elementsCache.set(s,t)),t.isConnected&&this.resizeItem(i,this.options.measureElement(t,r,this))},this.resizeItem=(t,r)=>{const i=this.measurementsCache[t];if(!i)return;const o=this.itemSizeCache.get(i.key)??i.size,s=r-o;s!==0&&((this.shouldAdjustScrollPositionOnItemSizeChange!==void 0?this.shouldAdjustScrollPositionOnItemSizeChange(i,s,this):i.start<this.getScrollOffset()+this.scrollAdjustments)&&(this.options.debug&&console.info("correction",s),this._scrollToOffset(this.getScrollOffset(),{adjustments:this.scrollAdjustments+=s,behavior:void 0})),this.pendingMeasuredCacheIndexes.push(i.index),this.itemSizeCache=new Map(this.itemSizeCache.set(i.key,r)),this.notify(!1))},this.measureElement=t=>{if(!t){this.elementsCache.forEach((r,i)=>{r.isConnected||(this.observer.unobserve(r),this.elementsCache.delete(i))});return}this._measureElement(t,void 0)},this.getVirtualItems=zt(()=>[this.getVirtualIndexes(),this.getMeasurements()],(t,r)=>{const i=[];for(let o=0,s=t.length;o<s;o++){const a=t[o],l=r[a];i.push(l)}return i},{key:"getVirtualItems",debug:()=>this.options.debug}),this.getVirtualItemForOffset=t=>{const r=this.getMeasurements();if(r.length!==0)return ts(r[Cl(0,r.length-1,i=>ts(r[i]).start,t)])},this.getOffsetForAlignment=(t,r,i=0)=>{const o=this.getSize(),s=this.getScrollOffset();r==="auto"&&(r=t>=s+o?"end":"start"),r==="center"?t+=(i-o)/2:r==="end"&&(t-=o);const a=this.getTotalSize()+this.options.scrollMargin-o;return Math.max(Math.min(a,t),0)},this.getOffsetForIndex=(t,r="auto")=>{t=Math.max(0,Math.min(t,this.options.count-1));const i=this.measurementsCache[t];if(!i)return;const o=this.getSize(),s=this.getScrollOffset();if(r==="auto")if(i.end>=s+o-this.options.scrollPaddingEnd)r="end";else if(i.start<=s+this.options.scrollPaddingStart)r="start";else return[s,r];const a=r==="end"?i.end+this.options.scrollPaddingEnd:i.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(a,r,i.size),r]},this.isDynamicMode=()=>this.elementsCache.size>0,this.scrollToOffset=(t,{align:r="start",behavior:i}={})=>{i==="smooth"&&this.isDynamicMode()&&console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."),this._scrollToOffset(this.getOffsetForAlignment(t,r),{adjustments:void 0,behavior:i})},this.scrollToIndex=(t,{align:r="auto",behavior:i}={})=>{i==="smooth"&&this.isDynamicMode()&&console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."),t=Math.max(0,Math.min(t,this.options.count-1));let o=0;const s=10,a=c=>{if(!this.targetWindow)return;const h=this.getOffsetForIndex(t,c);if(!h){console.warn("Failed to get offset for index:",t);return}const[u,f]=h;this._scrollToOffset(u,{adjustments:void 0,behavior:i}),this.targetWindow.requestAnimationFrame(()=>{const p=this.getScrollOffset(),g=this.getOffsetForIndex(t,f);if(!g){console.warn("Failed to get offset for index:",t);return}Tp(g[0],p)||l(f)})},l=c=>{this.targetWindow&&(o++,o<s?(this.options.debug&&console.info("Schedule retry",o,s),this.targetWindow.requestAnimationFrame(()=>a(c))):console.warn(`Failed to scroll to index ${t} after ${s} attempts.`))};a(r)},this.scrollBy=(t,{behavior:r}={})=>{r==="smooth"&&this.isDynamicMode()&&console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."),this._scrollToOffset(this.getScrollOffset()+t,{adjustments:void 0,behavior:r})},this.getTotalSize=()=>{var t;const r=this.getMeasurements();let i;if(r.length===0)i=this.options.paddingStart;else if(this.options.lanes===1)i=((t=r[r.length-1])==null?void 0:t.end)??0;else{const o=Array(this.options.lanes).fill(null);let s=r.length-1;for(;s>=0&&o.some(a=>a===null);){const a=r[s];o[a.lane]===null&&(o[a.lane]=a.end),s--}i=Math.max(...o.filter(a=>a!==null))}return Math.max(i-this.options.scrollMargin+this.options.paddingEnd,0)},this._scrollToOffset=(t,{adjustments:r,behavior:i})=>{this.options.scrollToFn(t,{behavior:i,adjustments:r},this)},this.measure=()=>{this.itemSizeCache=new Map,this.notify(!1)},this.setOptions(e)}}const Cl=(n,e,t,r)=>{for(;n<=e;){const i=(n+e)/2|0,o=t(i);if(o<r)n=i+1;else if(o>r)e=i-1;else return i}return n>0?n-1:0};function Np({measurements:n,outerSize:e,scrollOffset:t,lanes:r}){const i=n.length-1,o=l=>n[l].start;if(n.length<=r)return{startIndex:0,endIndex:i};let s=Cl(0,i,o,t),a=s;if(r===1)for(;a<i&&n[a].end<t+e;)a++;else if(r>1){const l=Array(r).fill(0);for(;a<i&&l.some(h=>h<t+e);){const h=n[a];l[h.lane]=h.end,a++}const c=Array(r).fill(t+e);for(;s>=0&&c.some(h=>h>=t);){const h=n[s];c[h.lane]=h.start,s--}s=Math.max(0,s-s%r),a=Math.min(i,a+(r-1-a%r))}return{startIndex:s,endIndex:a}}const os=typeof document<"u"?m.useLayoutEffect:m.useEffect;function Fp(n){const e=m.useReducer(()=>({}),{})[1],t={...n,onChange:(i,o)=>{var s;o?tn.flushSync(e):e(),(s=n.onChange)==null||s.call(n,i,o)}},[r]=m.useState(()=>new Bp(t));return r.setOptions(t),os(()=>r._didMount(),[]),os(()=>r._willUpdate()),r}function Hp(n){return Fp({observeElementRect:Pp,observeElementOffset:Lp,scrollToFn:Vp,...n})}Te((n,e)=>{const{gap:t=0,gridCols:r=12,...i}=n;return d.jsx(Wp,{ref:e,$gap:t,$gridCols:r,...i})});const Wp=$(M)`
  display: grid;
  grid-template-columns: repeat(${({$gridCols:n})=>n}, 1fr);
  ${({theme:n,$gap:e})=>qt({gap:e},n)}
`;Te(({col:n,s:e,xs:t,m:r,...i},o)=>d.jsx(qp,{ref:o,$col:n,$s:e,$xs:t,$m:r,...i}));const qp=$(j)`
  grid-column: span ${({$xs:n,$col:e})=>n??e??12};
  max-width: 100%;

  ${({theme:n})=>n.breakpoints.small} {
    grid-column: span ${({$s:n,$xs:e,$col:t})=>n??e??t??12};
  }

  ${({theme:n})=>n.breakpoints.medium} {
    grid-column: span ${({$m:n,$s:e,$xs:t,$col:r})=>n??e??t??r??12};
  }

  ${({theme:n})=>n.breakpoints.large} {
    grid-column: span ${({$col:n,$m:e,$s:t,$xs:r})=>n??e??t??r??12};
  }
`,Kp=({children:n,estimatedItemSize:e=40,overscan:t=10,itemCount:r,renderItem:i})=>{const o=m.useRef(null),[s,a]=m.useState(!1),l=m.useRef(!0);m.useEffect(()=>(l.current=!0,typeof m.startTransition=="function"&&m.startTransition(()=>{l.current&&a(!0)}),()=>{l.current=!1}),[]);const c=m.useMemo(()=>i&&r!==void 0?[]:m.Children.toArray(n),[n,i,r]),h=r??c.length,u=Hp({count:h,getScrollElement:()=>o.current??null,estimateSize:m.useCallback(()=>e,[e]),overscan:t,scrollMargin:0,measureElement:void 0,lanes:1}),f=s&&l.current?u.getVirtualItems():[];return s?d.jsx(M,{ref:o,height:`${u.getTotalSize()>0?u.getTotalSize():0}px`,width:"100%",position:"relative","data-testid":"virtualized-list",style:{willChange:"transform"},children:f.map(p=>{const g=i?i(p.index):c[p.index];return d.jsx(M,{"data-index":p.index,style:{position:"absolute",top:0,left:0,width:"100%",transform:`translate3d(0, ${p.start}px, 0)`},children:g},p.key)})}):d.jsx(M,{ref:o,height:"40px",width:"100%",position:"relative"})},Up=m.forwardRef(({allowCustomValue:n,autocomplete:e,children:t,className:r,clearLabel:i="Clear",creatable:o=!1,creatableDisabled:s=!1,creatableStartIcon:a,createMessage:l=me=>`Create "${me}"`,defaultFilterValue:c,defaultTextValue:h,defaultOpen:u=!1,open:f,onOpenChange:p,disabled:g=!1,hasError:b,id:x,filterValue:v,hasMoreItems:w=!1,isPrintableCharacter:y,loading:C=!1,loadingMessage:k="Loading content...",name:S,noOptionsMessage:A=()=>"No results found",onChange:L,onClear:z,onCreateOption:P,onFilterValueChange:G,onInputChange:V,onTextValueChange:I,onLoadMore:B,placeholder:_="Select or enter a value",required:Z=!1,size:N="M",startIcon:W,textValue:J,value:X,...ge},ne)=>{const[me,be]=tt({prop:f,defaultProp:u,onChange:p}),[he,Oe]=tt({prop:J,defaultProp:n&&!h?X:h,onChange:I}),[E,q]=tt({prop:v,defaultProp:c,onChange:G}),U=m.useRef(null),F=m.useRef(null),Y=Pe(F,ne),ee=m.useRef(null),Ae=ze=>{z&&!g&&(Oe(""),q(""),z(ze),F.current.focus())},Ee=ze=>{be(ze)},K=ze=>{Oe(ze)},Le=ze=>{q(ze)},$t=ze=>{V&&V(ze)},rc=ze=>{L&&L(ze)},ic=ze=>{B&&w&&!C&&B(ze)},Bo=()=>{P&&he&&o!=="visible"?P(he):P&&o==="visible"&&(P(),be(!1))},oc=Xe(),No=`intersection-${Kt(oc)}`;Ln(U,ic,{selectorToWatch:`#${No}`,skipWhen:!me});const{error:Dr,...Fn}=Fe("Combobox"),sc=!!Dr||b,Tr=Fn.id??x,ac=Fn.name??S,lc=Fn.required||Z,Fo=m.Children.toArray(t).filter(Boolean).length,hc=!(he&&he!==""||E&&E!=="")&&Fo>100;let Or;return Dr?Or=`${Tr}-error`:Fn.hint&&(Or=`${Tr}-hint`),d.jsxs(Ge.Root,{autocomplete:e||(o===!0?"list":"both"),onOpenChange:Ee,open:me,onTextValueChange:K,textValue:he,allowCustomValue:!!o||n,disabled:g,required:lc,value:X,onValueChange:rc,filterValue:E,onFilterValueChange:Le,isPrintableCharacter:y,visible:o==="visible",children:[d.jsxs(Gp,{$hasError:sc,$size:N,$hasTextValue:!!he,$hasClear:!!(he&&z),className:r,children:[d.jsxs(j,{flex:"1",tag:"span",gap:3,children:[W?d.jsx(j,{flex:"0 0 1.6rem",tag:"span","aria-hidden":!0,children:W}):null,d.jsx(Yp,{placeholder:_,id:Tr,"aria-invalid":!!Dr,onChange:$t,ref:Y,name:ac,"aria-describedby":Or,...ge})]}),d.jsxs(j,{tag:"span",gap:3,children:[he&&z?d.jsx(xt,{size:"XS",variant:"ghost",onClick:Ae,"aria-disabled":g,"aria-label":i,label:i,ref:ee,children:d.jsx(nn,{})}):null,d.jsx(Qp,{children:d.jsx(jt,{fill:"neutral500"})})]})]}),d.jsx(Ge.Portal,{children:d.jsxs(Jp,{sideOffset:4,children:[d.jsx(Sr,{children:d.jsx(Ge.Viewport,{ref:U,children:d.jsxs(M,{padding:1,children:[hc?d.jsx(Kp,{itemCount:Fo,children:t}):t,o!==!0&&!C?d.jsx(Ge.NoValueFound,{asChild:!0,children:d.jsx(ai,{$hasHover:!1,children:d.jsx(O,{children:A(he??"")})})}):null,C?d.jsx(j,{justifyContent:"center",alignItems:"center",paddingTop:2,paddingBottom:2,children:d.jsx(jp,{small:!0,children:k})}):null,d.jsx(M,{id:No,width:"100%",height:"1px"})]})})}),o?d.jsx(Xp,{onPointerUp:Bo,onClick:Bo,disabled:s,asChild:!0,children:d.jsx(ai,{children:d.jsxs(j,{gap:2,children:[a&&d.jsx(M,{tag:"span","aria-hidden":!0,display:"inline-flex",children:a}),d.jsx(O,{children:l(he??"")})]})})}):null]})})]})}),Gp=$(Ge.Trigger)`
  position: relative;
  border: 1px solid ${({theme:n,$hasError:e})=>e?n.colors.danger600:n.colors.neutral200};
  border-radius: ${({theme:n})=>n.borderRadius};
  background: ${({theme:n})=>n.colors.neutral0};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({theme:n})=>n.spaces[4]};
  padding-inline-start: ${({theme:n})=>n.spaces[4]};
  padding-inline-end: ${({theme:n})=>n.spaces[3]};
  ${({$size:n,$hasTextValue:e,$hasClear:t,theme:r})=>$o({$size:n||"M",$hasValue:e||!1,$hasClear:t||!1,theme:r})}

  &[data-disabled] {
    color: ${({theme:n})=>n.colors.neutral600};
    background: ${({theme:n})=>n.colors.neutral150};
    cursor: not-allowed;
  }

  /* Required to ensure the below inputFocusStyles are adhered too */
  &:focus-visible {
    outline: none;
  }

  ${({theme:n,$hasError:e})=>yt()({theme:n,$hasError:e})};
`,Yp=$(Ge.TextInput)`
  width: 100%;
  ${$l}
  color: ${({theme:n})=>n.colors.neutral800};
  padding: 0;
  border: none;
  background-color: transparent;
  text-overflow: ellipsis;

  &:focus-visible {
    outline: none;
  }

  &::placeholder {
    color: ${({theme:n})=>n.colors.neutral600};
    opacity: 1;
  }

  &[aria-disabled='true'] {
    cursor: inherit;
  }
`,Qp=$(Ge.Icon)`
  border: none;
  background: transparent;
  padding: 0;
  color: ${({theme:n})=>n.colors.neutral600};
  display: flex;

  &[aria-disabled='true'] {
    cursor: inherit;
  }
`,Jp=$(Ge.Content)`
  background: ${({theme:n})=>n.colors.neutral0};
  box-shadow: ${({theme:n})=>n.shadows.filterShadow};
  border: 1px solid ${({theme:n})=>n.colors.neutral150};
  border-radius: ${({theme:n})=>n.borderRadius};
  width: var(--radix-combobox-trigger-width);
  /* This is from the design-system figma file. */
  max-height: 15rem;
  z-index: ${({theme:n})=>n.zIndices.popover};

  &:focus-visible {
    outline: ${({theme:n})=>`2px solid ${n.colors.primary600}`};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${n=>n.theme.motion.timings[200]};

    /* The select can't animate out yet, watch https://github.com/radix-ui/primitives/issues/1893, or take a look and solve it yourself. */
    &[data-state='open'] {
      animation-timing-function: ${n=>n.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${de.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${de.slideDownIn};
      }
    }
  }
`,Xp=$(Ge.CreateItem)`
  && {
    border-top: 1px solid ${({theme:n})=>n.colors.neutral150};
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    background: ${({theme:n})=>n.colors.neutral0};
    cursor: pointer;
    padding: ${({theme:n})=>n.spaces[1]};
    position: sticky;
    bottom: 0;
    left: 0;
  }
  &&:hover,
  &&[data-highlighted] {
    background: ${({theme:n})=>n.colors.neutral0};
  }
  &&[data-disabled] {
    color: ${({theme:n})=>n.colors.neutral600};
    cursor: not-allowed;
  }
  &&[data-disabled] svg {
    fill: ${({theme:n})=>n.colors.neutral300};
  }
  && > div {
    padding: ${({theme:n})=>n.spaces[2]} ${({theme:n})=>n.spaces[4]};
  }
  && > div:hover,
  &&[data-highlighted] > div {
    background-color: ${({theme:n})=>n.colors.primary100};
    border-radius: ${({theme:n})=>n.borderRadius};
  }
  &&[data-disabled] > div {
    background-color: inherit;
  }
`,_p=m.forwardRef(({children:n,value:e,disabled:t,textValue:r,...i},o)=>d.jsx(Ge.ComboboxItem,{asChild:!0,value:e,disabled:t,textValue:r,children:d.jsx(ai,{ref:o,...i,children:d.jsx(Ge.ItemText,{asChild:!0,children:d.jsx(O,{children:n})})})})),ai=$.div`
  width: 100%;
  border: none;
  text-align: left;
  outline-offset: -3px;
  padding: ${({theme:n})=>n.spaces[2]} ${({theme:n})=>n.spaces[4]};
  background-color: ${({theme:n})=>n.colors.neutral0};
  border-radius: ${({theme:n})=>n.borderRadius};
  user-select: none;

  &[data-state='checked'] {
    background-color: ${({theme:n})=>n.colors.primary100};
    color: ${({theme:n})=>n.colors.primary600};
    font-weight: bold;
  }

  &:hover,
  &[data-highlighted] {
    outline: none;
    background-color: ${({theme:n,$hasHover:e=!0})=>e?n.colors.primary100:n.colors.neutral0};
  }

  &[data-highlighted] {
    color: ${({theme:n})=>n.colors.primary600};
    font-weight: bold;
  }
`,Sl=(n,e)=>`${n}${Math.floor(e*255).toString(16).padStart(2,"0")}`;m.forwardRef((n,e)=>d.jsx(Fc,{...n,asChild:!0,ref:e}));m.forwardRef((n,e)=>d.jsx(Hc,{children:d.jsx(Zp,{children:d.jsx(eg,{ref:e,...n})})}));const Zp=$(Wc)`
  background: ${n=>Sl(n.theme.colors.neutral800,.2)};
  position: fixed;
  inset: 0;
  z-index: ${n=>n.theme.zIndices.overlay};
  will-change: opacity;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${de.overlayFadeIn} ${n=>n.theme.motion.timings[200]}
      ${n=>n.theme.motion.easings.authenticMotion};
  }
`,eg=$(qc)`
  max-width: 42rem;
  height: min-content;
  width: calc(100% - ${({theme:n})=>n.spaces[8]});
  overflow: hidden;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  border-radius: ${n=>n.theme.borderRadius};
  background-color: ${n=>n.theme.colors.neutral0};
  box-shadow: ${n=>n.theme.shadows.popupShadow};
  z-index: ${n=>n.theme.zIndices.modal};

  @media (prefers-reduced-motion: no-preference) {
    &[data-state='open'] {
      animation-duration: ${n=>n.theme.motion.timings[200]};
      animation-timing-function: ${n=>n.theme.motion.easings.authenticMotion};
      animation-name: ${de.modalPopIn};
    }

    &[data-state='closed'] {
      animation-duration: ${n=>n.theme.motion.timings[120]};
      animation-timing-function: ${n=>n.theme.motion.easings.easeOutQuad};
      animation-name: ${de.modalPopOut};
    }
  }
`;m.forwardRef(({children:n,...e},t)=>d.jsx(Kc,{asChild:!0,children:d.jsx(tg,{tag:"h2",variant:"beta",ref:t,padding:6,fontWeight:"bold",...e,children:n})}));const tg=$(O)`
  display: flex;
  justify-content: center;
  border-bottom: solid 1px ${n=>n.theme.colors.neutral150};
`;m.forwardRef(({children:n,icon:e,...t},r)=>d.jsx(j,{ref:r,gap:2,direction:"column",paddingTop:8,paddingBottom:8,paddingLeft:6,paddingRight:6,...t,children:typeof n=="string"?d.jsxs(d.Fragment,{children:[e?m.cloneElement(e,{width:24,height:24}):null,d.jsx(ng,{children:n})]}):n}));const ng=m.forwardRef((n,e)=>d.jsx(Uc,{asChild:!0,children:d.jsx(O,{ref:e,variant:"omega",...n,tag:"p"})}));m.forwardRef((n,e)=>d.jsx(rg,{ref:e,gap:2,padding:4,justifyContent:"space-between",...n,tag:"footer"}));const rg=$(j)`
  border-top: solid 1px ${n=>n.theme.colors.neutral150};
  flex: 1;
`;m.forwardRef((n,e)=>d.jsx(Gc,{...n,asChild:!0,ref:e}));m.forwardRef((n,e)=>d.jsx(Yc,{...n,asChild:!0,ref:e}));function st(n,e){const t=m.useRef(null);return e&&t.current&&ig(e,t.current)&&(e=t.current),t.current=e??null,m.useMemo(()=>new Ed(n,e),[n,e])}function ig(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);if(t.length!==r.length)return!1;for(const i of t)if(e[i]!==n[i])return!1;return!0}Qc`
${R`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
  }

  html {
    /* Sets 1rem === 10px */
    font-size: 62.5%;
  }

  body {
    height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans',
      'Helvetica Neue', sans-serif;
    color: ${({theme:n})=>n.colors.neutral800};
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  img,
  picture,
  video,
  canvas {
    display: block;
    max-width: 100%;
  }

  input,
  button,
  textarea,
  select {
    padding: 0;
    font: inherit;
  }

  button {
    border: unset;
    background: unset;
    padding: unset;
    margin: unset;
  }

  p,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    overflow-wrap: break-word;
    font: unset;
  }

  #root {
    isolation: isolate;
  }

  ol,
  ul {
    list-style: none;
    padding: unset;
    margin: unset;
  }

  table {
    border-collapse: collapse;
    border-spacing: 0;
  }

  *:focus-visible {
    outline: 2px solid ${({theme:n})=>n.colors.primary600};
    outline-offset: 2px;
  }

  *:has(> :disabled:not(button)) {
    cursor: not-allowed !important;
  }

  [aria-disabled='true']:not(button) {
    cursor: not-allowed !important;
  }

  /* Focusing the button with a mouse, touch, or stylus will show a subtle drop shadow. */
  *:focus:not(:focus-visible) {
    outline: none;
  }

  .lock-body-scroll {
    height: 100vh;
    overflow-y: hidden;
  }
`}
`;const ss="en-EN",og=()=>typeof navigator>"u"?ss:navigator.language?navigator.language:ss,[h1,kr]=on("StrapiDesignSystem",{locale:og()}),sg=nd,kl=m.forwardRef(({container:n=(r=>(r=globalThis?.document)==null?void 0:r.body)(),...e},t)=>n?tn.createPortal(d.jsx(M,{ref:t,...e}),n):null);kl.displayName="Portal";const ag=m.forwardRef(({onClear:n,clearLabel:e="Clear",startIcon:t,disabled:r,hasError:i,children:o,id:s,size:a="M",withTags:l,...c},h)=>{const u=m.useRef(null),f=b=>{n&&!r&&(n(b),u.current.focus())},{labelNode:p}=Fe("SelectTrigger"),g=Pe(u,h);return d.jsx(Je.Trigger,{asChild:!0,children:d.jsxs(lg,{"aria-disabled":r,$hasError:i,ref:g,alignItems:"center",justifyContent:"space-between",position:"relative",overflow:"hidden",hasRadius:!0,background:r?"neutral150":"neutral0",gap:4,cursor:"default","aria-labelledby":p?`${s}-label`:void 0,$size:a,$withTags:l,$hasClear:!!n,...c,children:[d.jsxs(j,{flex:"1",tag:"span",gap:3,overflow:"hidden",children:[t&&d.jsx(j,{tag:"span","aria-hidden":!0,children:t}),o]}),d.jsxs(j,{tag:"span",gap:3,children:[n?d.jsx(xt,{size:"XS",variant:"ghost",onClick:f,"aria-disabled":r,"aria-label":e,label:e,children:d.jsx(nn,{})}):null,d.jsx(hg,{children:d.jsx(jt,{})})]})]})})}),lg=$(j)`
  border: 1px solid ${({theme:n,$hasError:e})=>e?n.colors.danger600:n.colors.neutral200};
  padding-inline-start: ${({theme:n})=>n.spaces[4]};
  padding-inline-end: ${({theme:n})=>n.spaces[3]};

  ${({$size:n,$hasClear:e,$withTags:t,theme:r})=>t?R`
        padding-inline-start: calc(${r.spaces[2]} - 1px);
        padding-block: calc(${r.spaces[2]} - 1px);

        ${r.breakpoints.medium} {
          padding-inline-start: 0.3rem;
          padding-block: 0.3rem;
        }
      `:$o({$size:n||"M",$hasValue:e,$hasClear:e,theme:r})}
  cursor: pointer;

  &[aria-disabled='true'] {
    color: ${n=>n.theme.colors.neutral500};
  }

  /* Required to ensure the below inputFocusStyles are adhered too */
  &:focus-visible {
    outline: none;
  }

  ${({theme:n,$hasError:e})=>yt()({theme:n,$hasError:e})};
`,hg=$(Je.Icon)`
  display: flex;
  & > svg {
    fill: ${({theme:n})=>n.colors.neutral500};
  }
`,cg=m.forwardRef(({children:n,placeholder:e,withTags:t,...r},i)=>d.jsx(dg,{ref:i,ellipsis:!0,...r,children:d.jsx(ug,{placeholder:e,$withTags:t,children:n})})),dg=$(O)`
  flex: 1;
  min-height: 2.4rem;

  ${({theme:n})=>n.breakpoints.medium} {
    min-height: 2.2rem;
  }
`,ug=$(Je.Value)`
  ${({$withTags:n})=>n?R`
          display: flex;
          flex-wrap: wrap;
          gap: ${({theme:e})=>e.spaces[1]};
        `:null};
`,fg=m.forwardRef((n,e)=>d.jsx(pg,{ref:e,...n,children:d.jsx(Sr,{children:n.children})})),pg=$(Je.Content)`
  background: ${({theme:n})=>n.colors.neutral0};
  box-shadow: ${({theme:n})=>n.shadows.filterShadow};
  border: 1px solid ${({theme:n})=>n.colors.neutral150};
  border-radius: ${({theme:n})=>n.borderRadius};
  min-width: var(--radix-select-trigger-width);
  max-height: 15.6rem;
  z-index: ${({theme:n})=>n.zIndices.popover};

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${n=>n.theme.motion.timings[200]};

    /* The select can't animate out yet, watch https://github.com/radix-ui/primitives/issues/1893, or take a look and solve it yourself. */
    &[data-state='open'] {
      animation-timing-function: ${n=>n.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${de.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${de.slideDownIn};
      }
    }
  }
`,gg=$(Je.Viewport)`
  padding: ${({theme:n})=>n.spaces[1]};
`,mg=m.forwardRef((n,e)=>d.jsx(xg,{ref:e,...n})),bg=R`
  width: 100%;
  border: none;
  text-align: left;
  outline-offset: -3px;
  border-radius: ${n=>n.theme.borderRadius};
  padding: ${n=>`${n.theme.spaces[2]} ${n.theme.spaces[4]}`};
  padding-left: ${({theme:n})=>n.spaces[4]};
  background-color: ${({theme:n})=>n.colors.neutral0};
  display: flex;
  align-items: center;
  gap: ${({theme:n})=>n.spaces[2]};
  white-space: nowrap;
  user-select: none;
  color: ${({theme:n})=>n.colors.neutral800};

  &:focus-visible {
    outline: none;
    background-color: ${({theme:n})=>n.colors.primary100};
    cursor: pointer;
  }
`,xg=$(Je.Item)`
  ${bg}

  &:hover {
    background-color: ${({theme:n})=>n.colors.primary100};
    cursor: pointer;
  }
`,Ml=Je.Root,Al=ag,jl=cg,Rl=Je.Portal,Dl=fg,Tl=gg,Co=mg,Ol=Je.ItemIndicator,El=Je.ItemText,vg=Je.Group,as=m.forwardRef(({children:n,clearLabel:e="Clear",customizeContent:t,disabled:r,hasError:i,id:o,name:s,onChange:a,onClear:l,onCloseAutoFocus:c,onReachEnd:h,placeholder:u,required:f,size:p,startIcon:g,value:b,...x},v)=>{const[w,y]=m.useState(),[C,k]=m.useState(!1),S=X=>{k(X)},A=X=>{l&&l(X),a||y("")},L=X=>{a?a(typeof b=="number"?Number(X):X):y(X)},z=m.useRef(null),P=Xe(),G=`intersection-${Kt(P)}`;Ln(z,X=>{h&&h(X)},{selectorToWatch:`#${G}`,skipWhen:!C});const{error:V,required:I,...B}=Fe("SingleSelect"),_=!!V||i,Z=B.id??o,N=B.name??s;let W;V?W=`${Z}-error`:B.hint&&(W=`${Z}-hint`);const J=(typeof b<"u"&&b!==null?b.toString():w)??"";return d.jsxs(Ml,{onOpenChange:S,disabled:r,required:I??f,onValueChange:L,value:J,...x,children:[d.jsx(Al,{ref:v,id:Z,name:N,startIcon:g,hasError:_,disabled:r,clearLabel:e,onClear:J&&l?A:void 0,"aria-label":x["aria-label"],"aria-describedby":W??x["aria-describedby"],size:p,children:d.jsx(jl,{placeholder:u,textColor:J?"neutral800":"neutral600",children:J&&t?t(J):void 0})}),d.jsx(Rl,{children:d.jsx(Dl,{position:"popper",sideOffset:4,onCloseAutoFocus:c,children:d.jsxs(Tl,{ref:z,children:[n,d.jsx(M,{id:G,width:"100%",height:"1px"})]})})})]})}),ls=m.forwardRef(({value:n,startIcon:e,children:t,...r},i)=>d.jsxs(Co,{ref:i,value:n.toString(),...r,children:[e&&d.jsx(j,{tag:"span","aria-hidden":!0,children:e}),d.jsx(O,{lineHeight:"20px",width:"100%",children:d.jsx(El,{children:t})})]})),wg=200,hs=15,[yg,ln]=on("DatePicker"),$g=m.forwardRef(({calendarLabel:n,className:e,initialDate:t,locale:r,maxDate:i,minDate:o,monthSelectLabel:s="Month",onChange:a,value:l,yearSelectLabel:c="Year",hasError:h,id:u,name:f,disabled:p=!1,required:g=!1,onClear:b,clearLabel:x="Clear",size:v="M",...w},y)=>{const C=Yr(),k=kr("DatePicker"),S=r??k.locale,A=st(S,{day:"2-digit",month:"2-digit",year:"numeric"}),[L,z]=m.useState(!1),[P,G]=m.useState(null),[V,I]=m.useState(null),[B,_]=m.useState(null),[Z,N]=m.useState(),[W,J]=tt({defaultProp:t?Ct(t):void 0,prop:l?Ct(l):void 0,onChange(K){a&&a(K?.toDate(C))}}),[X,ge]=m.useMemo(()=>{const K=t?Ct(t):Wi("UTC"),Le=o?Ct(o):K.set({day:1,month:1,year:K.year-wg});let $t=i?Ct(i):K.set({day:31,month:12,year:K.year+hs});return $t.compare(Le)<0&&($t=Le.set({day:31,month:12,year:Le.year+hs})),[Le,$t]},[o,i,t]),[ne,me]=m.useState(Cg({currentValue:W,minDate:X,maxDate:ge})),be=Xe(),he=m.useRef(null),Oe=K=>{b&&!p&&(N(""),J(void 0),b(K),V?.focus())},E=m.useCallback(K=>{K&&W&&me(W),z(K)},[W]);bt(()=>{if(l){const K=Ct(l);N(A.format(K.toDate(C))),me(K)}else N("")},[l,A,C]),bt(()=>{if(t&&Z===void 0){const K=Ct(t);N(A.format(K.toDate(C)))}},[t,Z,A,C]);const{error:q,...U}=Fe("Combobox"),F=!!q||h,Y=U.id??u,ee=U.name??f,Ae=U.required||g;let Ee;return q?Ee=`${Y}-error`:U.hint&&(Ee=`${Y}-hint`),d.jsxs(yg,{calendarDate:ne,content:B,contentId:be,disabled:p,locale:S,minDate:X,maxDate:ge,open:L,onCalendarDateChange:me,onContentChange:_,onOpenChange:E,onTextInputChange:I,onTextValueChange:N,onTriggerChange:G,onValueChange:J,onClear:b,required:Ae,textInput:V,textValue:Z,timeZone:C,trigger:P,value:W,children:[d.jsxs(kg,{className:e,hasError:F,size:v,children:[d.jsx(Jc,{fill:"neutral500","aria-hidden":!0}),d.jsx(jg,{ref:y,"aria-describedby":Ee,id:Y,name:ee,...w}),Z&&b?d.jsx(xt,{size:"XS",variant:"ghost",onClick:Oe,"aria-disabled":p,"aria-label":x,label:x,ref:he,children:d.jsx(nn,{})}):null]}),d.jsx(kl,{children:d.jsx(Og,{label:n,children:d.jsx(Bg,{monthSelectLabel:s,yearSelectLabel:c})})})]})}),cs=n=>!!n.match(/^[^a-zA-Z]*$/),Cg=({currentValue:n,minDate:e,maxDate:t})=>{const r=Wi("UTC");return n||(Qr(e,r)===e&&Jr(t,r)===t?r:Qr(e,r)===r?e:Jr(t,r)===r?t:r)},Sg="DatePickerTrigger",kg=m.forwardRef(({hasError:n,size:e,...t},r)=>{const i=ln(Sg),o=Pe(r,a=>i.onTriggerChange(a)),s=()=>{i.disabled||i.onOpenChange(!0)};return d.jsx(Bi,{asChild:!0,trapped:i.open,onMountAutoFocus:a=>{a.preventDefault()},onUnmountAutoFocus:a=>{var l;(l=document.getSelection())==null||l.empty(),a.preventDefault()},children:d.jsx(Mg,{ref:o,$hasError:n,$hasTextValue:!!i.textValue,$size:e,$hasOnClear:!!i.onClear,...t,hasRadius:!0,gap:3,overflow:"hidden",background:i.disabled?"neutral150":"neutral0",onClick:At(t.onClick,()=>{var a;(a=i.textInput)==null||a.focus()}),onPointerDown:At(t.onPointerDown,a=>{var l;const c=a.target;c.hasPointerCapture(a.pointerId)&&c.releasePointerCapture(a.pointerId),(c.closest("button")??c.closest("div"))===a.currentTarget&&a.button===0&&a.ctrlKey===!1&&(s(),(l=i.textInput)==null||l.focus())})})})}),Mg=$(j)`
  min-width: ${({$hasOnClear:n})=>n?"160px":"130px"};
  border: 1px solid ${({theme:n,$hasError:e})=>e?n.colors.danger600:n.colors.neutral200};
  padding-inline: ${({theme:n})=>n.spaces[3]};
  ${({$size:n,$hasTextValue:e,$hasOnClear:t,theme:r})=>$o({$size:n||"M",$hasValue:e||!1,$hasClear:t||!1,theme:r})}

  & > svg {
    flex: 1 0 auto;
  }

  &[data-disabled] {
    color: ${({theme:n})=>n.colors.neutral600};
    background: ${({theme:n})=>n.colors.neutral150};
    cursor: not-allowed;
  }

  /* Required to ensure the below inputFocusStyles are adhered too */
  &:focus-visible {
    outline: none;
  }

  ${({theme:n,$hasError:e})=>yt()({theme:n,$hasError:e})};
`,Ag="DatePickerTextInput",jg=m.forwardRef(({placeholder:n,...e},t)=>{const r=ln(Ag),{onTextValueChange:i,textValue:o,onTextInputChange:s,onOpenChange:a,disabled:l,locale:c}=r,h=Pe(t,v=>s(v)),u=()=>{l||a(!0)},f=st(c,{year:"numeric",month:"2-digit",day:"2-digit"}),[p,g,b]=m.useMemo(()=>{var v;const w=f.formatToParts(new Date),y=w.filter(S=>S.type==="year"||S.type==="month"||S.type==="day"),C=y.map(S=>{switch(S.type){case"day":return"DD";case"month":return"MM";case"year":return"YYYY";default:return""}}),k=((v=w.find(S=>S.type==="literal"))==null?void 0:v.value)??"";return[C,k,y]},[f]),x=p.map(v=>`\\d{${v.length}}`).join(`\\${g}`);return d.jsx(Dg,{role:"combobox",type:"text",inputMode:"numeric",ref:h,"aria-autocomplete":"none","aria-controls":r.contentId,"aria-disabled":r.disabled,"aria-expanded":r.open,"aria-required":r.required,"aria-haspopup":"dialog","data-state":r.open?"open":"closed",disabled:l,"data-disabled":l?"":void 0,pattern:x,placeholder:n??p.join(g),...e,value:o??"",onBlur:At(e.onBlur,()=>{if(!r.textValue){r.onValueChange(void 0);return}r.onTextValueChange(f.format(r.calendarDate.toDate(r.timeZone))),r.onValueChange(r.calendarDate)}),onChange:At(e.onChange,v=>{if(cs(v.target.value)){const w=v.target.value.split(g),[y,C,k]=b.map((I,B)=>{const _=w[B];return{...I,value:_}}).sort((I,B)=>I.type==="year"?1:B.type==="year"?-1:I.type==="month"?1:B.type==="month"?-1:0).map(I=>I.value),S=r.calendarDate.year;let A=r.calendarDate.year;if(k){const I=k.length===1?`0${k}`:k;A=k.length<3?Number(`${S}`.slice(0,4-I.length)+I):Number(I)}k&&k.length<3&&A>r.maxDate.year&&(A-=100);const L=r.calendarDate.set({year:A}),z=L.calendar.getMonthsInYear(L),P=L.set({month:C&&Number(C)<=z?Number(C):void 0}),G=P.calendar.getDaysInMonth(P),V=P.set({day:y&&Number(y)<=G?Number(y):void 0});r.onCalendarDateChange(Rg(V,r.minDate,r.maxDate)),r.onTextValueChange(v.target.value)}}),onKeyDown:At(e.onKeyDown,v=>{if(!r.open&&(cs(v.key)||["ArrowDown","Backspace"].includes(v.key)))u();else if(["Tab"].includes(v.key)&&r.open)v.preventDefault();else if(["Escape"].includes(v.key))r.open?r.onOpenChange(!1):(r.onValueChange(void 0),r.onTextValueChange("")),v.preventDefault();else if(r.open&&["ArrowDown","ArrowUp","ArrowLeft","ArrowRight"].includes(v.key))switch(v.preventDefault(),v.key){case"ArrowDown":{const w=r.calendarDate.add({weeks:1});if(r.maxDate&&w.compare(r.maxDate)>0)return;r.onCalendarDateChange(w);return}case"ArrowRight":{const w=r.calendarDate.add({days:1});if(r.maxDate&&w.compare(r.maxDate)>0)return;r.onCalendarDateChange(w);return}case"ArrowUp":{const w=r.calendarDate.subtract({weeks:1});if(r.minDate&&w.compare(r.minDate)<0)return;r.onCalendarDateChange(w);return}case"ArrowLeft":{const w=r.calendarDate.subtract({days:1});if(r.minDate&&w.compare(r.minDate)<0)return;r.onCalendarDateChange(w)}}else r.open&&["Enter"].includes(v.key)&&(v.preventDefault(),i(f.format(r.calendarDate.toDate(r.timeZone))),r.onValueChange(r.calendarDate),r.onOpenChange(!1))})})});function Rg(n,e,t){return e&&(n=Jr(n,e)),t&&(n=Qr(n,t)),n}const Dg=$.input`
  width: 100%;
  ${$l}
  color: ${({theme:n})=>n.colors.neutral800};
  border: none;
  background-color: transparent;

  &:focus-visible {
    outline: none;
  }

  &::placeholder {
    color: ${({theme:n})=>n.colors.neutral600};
    opacity: 1;
  }

  &[aria-disabled='true'] {
    cursor: inherit;
  }
`,Tg="DatePickerContent",Og=m.forwardRef((n,e)=>{const t=ln(Tg),[r,i]=m.useState(!1);return m.useEffect(()=>{t.open&&!r&&i(!0)},[t.open,r]),!t.open&&!r||!t.open?null:d.jsx(Ig,{...n,ref:e})}),Eg="DatePickerContent",Ig=m.forwardRef((n,e)=>{const{label:t="Choose date",...r}=n,{onOpenChange:i,...o}=ln(Eg),{x:s,y:a,refs:l,strategy:c,placement:h}=Xc({strategy:"fixed",placement:"bottom-start",middleware:[Zc({mainAxis:4}),ed(),td()],elements:{reference:o.trigger},whileElementsMounted:_c});m.useEffect(()=>{const f=()=>{i(!1)};return window.addEventListener("blur",f),window.addEventListener("resize",f),()=>{window.removeEventListener("blur",f),window.removeEventListener("resize",f)}},[i]);const u=Pe(e,f=>o.onContentChange(f),l.setFloating);return Ni(),d.jsx(Fi,{allowPinchZoom:!0,children:d.jsx(sg,{asChild:!0,onFocusOutside:f=>{f.preventDefault()},onDismiss:()=>{i(!1)},children:d.jsx(Pg,{ref:u,"data-state":o.open?"open":"closed","data-side":h.includes("top")?"top":"bottom",onContextMenu:f=>f.preventDefault(),id:o.contentId,role:"dialog","aria-modal":"true","aria-label":t,style:{left:s,top:a,position:c},hasRadius:!0,background:"neutral0",padding:1,...r})})})}),Pg=$(M)`
  box-shadow: ${({theme:n})=>n.shadows.filterShadow};
  z-index: ${({theme:n})=>n.zIndices.popover};
  border: 1px solid ${({theme:n})=>n.colors.neutral150};

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${n=>n.theme.motion.timings[200]};

    &[data-state='open'] {
      animation-timing-function: ${n=>n.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${de.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${de.slideDownIn};
      }
    }
  }
`,Lg="DatePickerCalendar",[zg,Vg]=on("DateFormatters"),Bg=m.forwardRef(({monthSelectLabel:n,yearSelectLabel:e,...t},r)=>{const{locale:i,timeZone:o,minDate:s,maxDate:a,calendarDate:l,onCalendarDateChange:c}=ln(Lg),h=rd(l),u=m.useMemo(()=>{const S=s.year,A=a.year;return[...Array(A-S+1).keys()].map(L=>(S+L).toString())},[s,a]),f=st(i,{month:"long"}),p=m.useMemo(()=>[...Array(l.calendar.getMonthsInYear(l)).keys()].map(S=>f.format(l.set({month:S+1}).toDate(o))),[l,f,o]),g=st(i,{weekday:"short"}),b=m.useMemo(()=>{const S=va(Wi(o),i);return[...new Array(7).keys()].map(A=>{const L=S.add({days:A}).toDate(o);return g.format(L)})},[o,i,g]),x=st(i,{weekday:"long",day:"numeric",month:"long",year:"numeric"}),v=st(i,{day:"numeric",calendar:l.calendar.identifier}),w=st(i,{day:"2-digit",month:"2-digit",year:"numeric"}),y=S=>{if(typeof S=="number")return;const A=l.set({month:p.indexOf(S)+1});c(A)},C=S=>{if(typeof S=="number")return;const A=l.set({year:parseInt(S,10)});c(A)},k=Ng(h,i);return d.jsx(zg,{dateFormatter:x,cellDateFormatter:v,textValueFormatter:w,children:d.jsxs(j,{ref:r,direction:"column",alignItems:"stretch",padding:4,...t,children:[d.jsxs(Fg,{justifyContent:"flex-start",paddingBottom:4,paddingLeft:2,paddingRight:2,gap:2,children:[d.jsx(Ut,{children:d.jsx(as,{"aria-label":n,value:p[l.month-1],onChange:y,children:p.map(S=>d.jsx(ls,{value:S,children:S},S))})}),d.jsx(Ut,{children:d.jsx(as,{value:l.year.toString(),"aria-label":e,onChange:C,children:u.map(S=>d.jsx(ls,{value:S,children:S},S))})})]}),d.jsxs("table",{role:"grid",children:[d.jsx("thead",{"aria-hidden":!0,children:d.jsx("tr",{"aria-rowindex":0,children:b.map((S,A)=>d.jsx(Hg,{"aria-colindex":A,children:S},S))})}),d.jsx("tbody",{children:[...new Array(6).keys()].map(S=>d.jsx("tr",{"aria-rowindex":S+2,children:k(S).map((A,L)=>A?d.jsx(Kg,{"aria-colindex":L+1,date:A,startDate:h,disabled:s.compare(A)>0||A.compare(a)>0},A.toString()):d.jsx(Il,{"aria-colindex":L+1},L+1))},S))})]})]})})}),Ng=(n,e)=>t=>{let r=n.add({weeks:t});const i=[];r=va(r,e);const o=id(r,e);for(let s=0;s<o;s++)i.push(null);for(;i.length<7;){i.push(r);const s=r.add({days:1});if(wa(r,s))break;r=s}for(;i.length<7;)i.push(null);return i},Fg=$(j)`
  div[role='combobox'] {
    border: 1px solid transparent;
    background: transparent;
    font-weight: ${n=>n.theme.fontWeights.bold};

    svg {
      fill: ${({theme:n})=>n.colors.neutral500};
    }

    &:hover {
      background-color: ${({theme:n})=>n.colors.neutral100};
    }
  }
`,Hg=m.forwardRef(({children:n,...e},t)=>d.jsx(Wg,{tag:"th",role:"gridcell",ref:t,...e,height:"2.4rem",width:"3.2rem",children:d.jsx(O,{variant:"pi",fontWeight:"bold",color:"neutral800",children:n.slice(0,2)})})),Wg=$(M)`
  border-radius: ${({theme:n})=>n.borderRadius};
  text-transform: capitalize;
`,qg="DatePickerCalendarCell",Kg=m.forwardRef(({date:n,startDate:e,disabled:t,...r},i)=>{const{timeZone:o,calendarDate:s,onValueChange:a,onOpenChange:l,onTextValueChange:c,onCalendarDateChange:h}=ln(qg),{dateFormatter:u,cellDateFormatter:f,textValueFormatter:p}=Vg("DatePickerCalendarCell"),g=wa(s,n),b=m.useMemo(()=>u.format(n.toDate(o)),[u,n,o]),x=m.useMemo(()=>f.formatToParts(n.toDate(o)).find(C=>C.type==="day").value,[f,n,o]),v=od(e),w=n.compare(e)<0||n.compare(v)>0;let y="neutral900";return g?y="primary600":w&&(y="neutral600"),d.jsx(Il,{tag:"td",role:"gridcell",ref:i,"aria-selected":g,...r,hasRadius:!0,"aria-label":b,tabIndex:g?0:-1,background:g?"primary100":"neutral0",cursor:"pointer",onPointerDown:At(r.onPointerDown,C=>{C.preventDefault(),h(n),a(n),c(p.format(n.toDate(o))),l(!1)}),"aria-disabled":t,children:d.jsx(O,{variant:"pi",textColor:y,children:x})})}),Il=$(M)`
  text-align: center;
  padding: 0.7rem;
  // Trick to prevent the outline from overflowing because of the general outline-offset
  outline-offset: -2px !important;
  &[aria-disabled='true'] {
    pointer-events: none;
    opacity: 0.5;
  }

  &[aria-disabled='false'] {
    &:hover {
      background: ${({theme:n})=>n.colors.primary100};
      color: ${({theme:n})=>n.colors.primary600};
    }
  }
`,Ct=n=>{const e=n.toISOString(),t=sd(e,"UTC");return ad(t)},Ug=m.memo($g),Lr=n=>!!n.match(/^[^a-zA-Z]*$/);function Gg(n=""){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Yg=$(Up)`
  min-width: ${({onClear:n})=>n?"160px":"130px"};
`,Qg=m.forwardRef(({step:n=15,value:e,defaultValue:t,onChange:r,...i},o)=>{const s=kr("TimePicker"),[a,l]=m.useState(""),[c,h]=tt({prop:e,defaultProp:t,onChange:r}),u=st(s.locale,{hour:"2-digit",minute:"2-digit",hour12:!1}),f=m.useMemo(()=>{const y=u.formatToParts(new Date),{value:C}=y.find(k=>k.type==="literal");return C},[u]),p=m.useMemo(()=>{const y=60/n;return[...Array(24).keys()].flatMap(C=>[...Array(y).keys()].map(k=>u.format(new Date(0,0,0,C,k*n))))},[n,u]),g=y=>{(!y||Lr(y))&&l(y)},b=y=>{const[C,k]=y.split(f);if(!C&&!k)return;const S=Number(C??"0"),A=Number(k??"0");if(!(S>23||A>59))return u.format(new Date(0,0,0,S,A))},x=y=>{const C=b(y.target.value);C?(l(C),h(C)):l(c)},v=y=>{if(typeof y<"u"){const C=b(y);h(C)}else h(y)};m.useEffect(()=>{const y=typeof e>"u"?"":e;Lr(y)&&l(y)},[e,l]);const w=`\\d{2}${Gg(f)}\\d{2}`;return d.jsx(Yg,{...i,ref:o,value:c,onChange:v,isPrintableCharacter:Lr,allowCustomValue:!0,placeholder:`--${f}--`,autocomplete:"none",startIcon:d.jsx(ld,{fill:"neutral500"}),inputMode:"numeric",pattern:w,textValue:a,onTextValueChange:g,onBlur:x,children:p.map(y=>d.jsx(_p,{value:y,children:y},y))})});m.forwardRef(({clearLabel:n="clear",dateLabel:e="Choose date",timeLabel:t="Choose time",disabled:r=!1,hasError:i,onChange:o,onClear:s,required:a=!1,step:l,value:c,initialDate:h,size:u,...f},p)=>{const g=m.useRef(null),[b,x]=m.useState(!1),v=c?cn(c,!1):void 0,[w,y]=tt({defaultProp:h?cn(h,!1):void 0,prop:b?void 0:v,onChange(N){o&&o(N?.toDate(Yr()))}}),C=kr("DateTimePicker"),k=st(C.locale,{hour:"2-digit",minute:"2-digit",hour12:!1}),S=w?k.format(w.toDate(Yr())):"",A=m.useRef(c);bt(()=>{b&&w&&y(void 0)},[b,w,y]),bt(()=>{const N=A.current;c==null&&N!=null&&w&&y(void 0),b&&c!==N&&x(!1),A.current=c},[c,w,b,y,x]),bt(()=>{b&&w===void 0&&c==null&&x(!1)},[b,w,c,x]);const L=N=>{let W=N?cn(N):void 0;if(S&&W){const[J,X]=S.split(":");W=W.set({hour:parseInt(J,10),minute:parseInt(X,10)})}y(W)},z=N=>{if(!N)return;const[W,J]=N.split(":"),X=w?w.set({hour:parseInt(W,10),minute:parseInt(J,10)}):cn(new Date).set({hour:parseInt(W,10),minute:parseInt(J,10)});y(X)},P=N=>{N.preventDefault(),x(!0),s&&s(N)},G=()=>{const N=w?w.set({hour:0,minute:0}):cn(new Date);y(N)},V=Pe(g,p),{error:I,id:B,labelNode:_}=Fe("DateTimePicker"),Z=!!I||i;return d.jsxs(j,{"aria-labelledby":_?`${B}-label`:void 0,role:"group",flex:"1",gap:1,wrap:"wrap",children:[d.jsx(Ut,{flex:"1",children:d.jsx(Ug,{...f,hasError:Z,size:u,value:w?.toDate("UTC"),onChange:L,required:a,onClear:s?P:void 0,clearLabel:`${n} date`,disabled:r,ref:V,"aria-label":e})}),d.jsx(Ut,{flex:"1",children:d.jsx(Qg,{size:u,hasError:Z,value:S,onChange:z,onClear:s&&S!==void 0&&S!=="00:00"?G:void 0,clearLabel:`${n} time`,required:a,disabled:r,step:l,"aria-label":t})})]})});const cn=(n,e=!0)=>{const t=n.toISOString();let r=hd(t);return e&&(r=r.set({hour:0,minute:0})),cd(r)},Jg=m.forwardRef((n,e)=>d.jsx(Xg,{ref:e,background:"neutral150",...n,"data-orientation":"horizontal",role:"separator",tag:"div"})),Xg=$(M)`
  height: 1px;
  border: none;
  /* If contained in a Flex parent we want to prevent the Divider to shink */
  flex-shrink: 0;
`,_g=$(M)`
  svg {
    height: 8.8rem;
  }
`;m.forwardRef(({icon:n,content:e,action:t,hasRadius:r=!0,shadow:i="tableShadow"},o)=>d.jsxs(j,{ref:o,alignItems:"center",direction:"column",padding:11,background:"neutral0",hasRadius:r,shadow:i,children:[n?d.jsx(_g,{paddingBottom:6,"aria-hidden":!0,children:n}):null,d.jsx(M,{paddingBottom:4,children:d.jsx(O,{variant:"delta",tag:"p",textAlign:"center",textColor:"neutral600",children:e})}),t]}));let li=[],Pl=[];(()=>{let n="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map(e=>e?parseInt(e,36):1);for(let e=0,t=0;e<n.length;e++)(e%2?Pl:li).push(t=t+n[e])})();function Zg(n){if(n<768)return!1;for(let e=0,t=li.length;;){let r=e+t>>1;if(n<li[r])t=r;else if(n>=Pl[r])e=r+1;else return!0;if(e==t)return!1}}function ds(n){return n>=127462&&n<=127487}const us=8205;function em(n,e,t=!0,r=!0){return(t?Ll:tm)(n,e,r)}function Ll(n,e,t){if(e==n.length)return e;e&&zl(n.charCodeAt(e))&&Vl(n.charCodeAt(e-1))&&e--;let r=zr(n,e);for(e+=fs(r);e<n.length;){let i=zr(n,e);if(r==us||i==us||t&&Zg(i))e+=fs(i),r=i;else if(ds(i)){let o=0,s=e-2;for(;s>=0&&ds(zr(n,s));)o++,s-=2;if(o%2==0)break;e+=2}else break}return e}function tm(n,e,t){for(;e>0;){let r=Ll(n,e-2,t);if(r<e)return r;e--}return 0}function zr(n,e){let t=n.charCodeAt(e);if(!Vl(t)||e+1==n.length)return t;let r=n.charCodeAt(e+1);return zl(r)?(t-55296<<10)+(r-56320)+65536:t}function zl(n){return n>=56320&&n<57344}function Vl(n){return n>=55296&&n<56320}function fs(n){return n<65536?1:2}class Q{lineAt(e){if(e<0||e>this.length)throw new RangeError(`Invalid position ${e} in document of length ${this.length}`);return this.lineInner(e,!1,1,0)}line(e){if(e<1||e>this.lines)throw new RangeError(`Invalid line number ${e} in ${this.lines}-line document`);return this.lineInner(e,!0,1,0)}replace(e,t,r){[e,t]=Gt(this,e,t);let i=[];return this.decompose(0,e,i,2),r.length&&r.decompose(0,r.length,i,3),this.decompose(t,this.length,i,1),Ze.from(i,this.length-(t-e)+r.length)}append(e){return this.replace(this.length,this.length,e)}slice(e,t=this.length){[e,t]=Gt(this,e,t);let r=[];return this.decompose(e,t,r,0),Ze.from(r,t-e)}eq(e){if(e==this)return!0;if(e.length!=this.length||e.lines!=this.lines)return!1;let t=this.scanIdentical(e,1),r=this.length-this.scanIdentical(e,-1),i=new vn(this),o=new vn(e);for(let s=t,a=t;;){if(i.next(s),o.next(s),s=0,i.lineBreak!=o.lineBreak||i.done!=o.done||i.value!=o.value)return!1;if(a+=i.value.length,i.done||a>=r)return!0}}iter(e=1){return new vn(this,e)}iterRange(e,t=this.length){return new Bl(this,e,t)}iterLines(e,t){let r;if(e==null)r=this.iter();else{t==null&&(t=this.lines+1);let i=this.line(e).from;r=this.iterRange(i,Math.max(i,t==this.lines+1?this.length:t<=1?0:this.line(t-1).to))}return new Nl(r)}toString(){return this.sliceString(0)}toJSON(){let e=[];return this.flatten(e),e}constructor(){}static of(e){if(e.length==0)throw new RangeError("A document must have at least one line");return e.length==1&&!e[0]?Q.empty:e.length<=32?new ce(e):Ze.from(ce.split(e,[]))}}class ce extends Q{constructor(e,t=nm(e)){super(),this.text=e,this.length=t}get lines(){return this.text.length}get children(){return null}lineInner(e,t,r,i){for(let o=0;;o++){let s=this.text[o],a=i+s.length;if((t?r:a)>=e)return new rm(i,a,r,s);i=a+1,r++}}decompose(e,t,r,i){let o=e<=0&&t>=this.length?this:new ce(ps(this.text,e,t),Math.min(t,this.length)-Math.max(0,e));if(i&1){let s=r.pop(),a=nr(o.text,s.text.slice(),0,o.length);if(a.length<=32)r.push(new ce(a,s.length+o.length));else{let l=a.length>>1;r.push(new ce(a.slice(0,l)),new ce(a.slice(l)))}}else r.push(o)}replace(e,t,r){if(!(r instanceof ce))return super.replace(e,t,r);[e,t]=Gt(this,e,t);let i=nr(this.text,nr(r.text,ps(this.text,0,e)),t),o=this.length+r.length-(t-e);return i.length<=32?new ce(i,o):Ze.from(ce.split(i,[]),o)}sliceString(e,t=this.length,r=`
`){[e,t]=Gt(this,e,t);let i="";for(let o=0,s=0;o<=t&&s<this.text.length;s++){let a=this.text[s],l=o+a.length;o>e&&s&&(i+=r),e<l&&t>o&&(i+=a.slice(Math.max(0,e-o),t-o)),o=l+1}return i}flatten(e){for(let t of this.text)e.push(t)}scanIdentical(){return 0}static split(e,t){let r=[],i=-1;for(let o of e)r.push(o),i+=o.length+1,r.length==32&&(t.push(new ce(r,i)),r=[],i=-1);return i>-1&&t.push(new ce(r,i)),t}}class Ze extends Q{constructor(e,t){super(),this.children=e,this.length=t,this.lines=0;for(let r of e)this.lines+=r.lines}lineInner(e,t,r,i){for(let o=0;;o++){let s=this.children[o],a=i+s.length,l=r+s.lines-1;if((t?l:a)>=e)return s.lineInner(e,t,r,i);i=a+1,r=l+1}}decompose(e,t,r,i){for(let o=0,s=0;s<=t&&o<this.children.length;o++){let a=this.children[o],l=s+a.length;if(e<=l&&t>=s){let c=i&((s<=e?1:0)|(l>=t?2:0));s>=e&&l<=t&&!c?r.push(a):a.decompose(e-s,t-s,r,c)}s=l+1}}replace(e,t,r){if([e,t]=Gt(this,e,t),r.lines<this.lines)for(let i=0,o=0;i<this.children.length;i++){let s=this.children[i],a=o+s.length;if(e>=o&&t<=a){let l=s.replace(e-o,t-o,r),c=this.lines-s.lines+l.lines;if(l.lines<c>>4&&l.lines>c>>6){let h=this.children.slice();return h[i]=l,new Ze(h,this.length-(t-e)+r.length)}return super.replace(o,a,l)}o=a+1}return super.replace(e,t,r)}sliceString(e,t=this.length,r=`
`){[e,t]=Gt(this,e,t);let i="";for(let o=0,s=0;o<this.children.length&&s<=t;o++){let a=this.children[o],l=s+a.length;s>e&&o&&(i+=r),e<l&&t>s&&(i+=a.sliceString(e-s,t-s,r)),s=l+1}return i}flatten(e){for(let t of this.children)t.flatten(e)}scanIdentical(e,t){if(!(e instanceof Ze))return 0;let r=0,[i,o,s,a]=t>0?[0,0,this.children.length,e.children.length]:[this.children.length-1,e.children.length-1,-1,-1];for(;;i+=t,o+=t){if(i==s||o==a)return r;let l=this.children[i],c=e.children[o];if(l!=c)return r+l.scanIdentical(c,t);r+=l.length+1}}static from(e,t=e.reduce((r,i)=>r+i.length+1,-1)){let r=0;for(let p of e)r+=p.lines;if(r<32){let p=[];for(let g of e)g.flatten(p);return new ce(p,t)}let i=Math.max(32,r>>5),o=i<<1,s=i>>1,a=[],l=0,c=-1,h=[];function u(p){let g;if(p.lines>o&&p instanceof Ze)for(let b of p.children)u(b);else p.lines>s&&(l>s||!l)?(f(),a.push(p)):p instanceof ce&&l&&(g=h[h.length-1])instanceof ce&&p.lines+g.lines<=32?(l+=p.lines,c+=p.length+1,h[h.length-1]=new ce(g.text.concat(p.text),g.length+1+p.length)):(l+p.lines>i&&f(),l+=p.lines,c+=p.length+1,h.push(p))}function f(){l!=0&&(a.push(h.length==1?h[0]:Ze.from(h,c)),c=-1,l=h.length=0)}for(let p of e)u(p);return f(),a.length==1?a[0]:new Ze(a,t)}}Q.empty=new ce([""],0);function nm(n){let e=-1;for(let t of n)e+=t.length+1;return e}function nr(n,e,t=0,r=1e9){for(let i=0,o=0,s=!0;o<n.length&&i<=r;o++){let a=n[o],l=i+a.length;l>=t&&(l>r&&(a=a.slice(0,r-i)),i<t&&(a=a.slice(t-i)),s?(e[e.length-1]+=a,s=!1):e.push(a)),i=l+1}return e}function ps(n,e,t){return nr(n,[""],e,t)}class vn{constructor(e,t=1){this.dir=t,this.done=!1,this.lineBreak=!1,this.value="",this.nodes=[e],this.offsets=[t>0?1:(e instanceof ce?e.text.length:e.children.length)<<1]}nextInner(e,t){for(this.done=this.lineBreak=!1;;){let r=this.nodes.length-1,i=this.nodes[r],o=this.offsets[r],s=o>>1,a=i instanceof ce?i.text.length:i.children.length;if(s==(t>0?a:0)){if(r==0)return this.done=!0,this.value="",this;t>0&&this.offsets[r-1]++,this.nodes.pop(),this.offsets.pop()}else if((o&1)==(t>0?0:1)){if(this.offsets[r]+=t,e==0)return this.lineBreak=!0,this.value=`
`,this;e--}else if(i instanceof ce){let l=i.text[s+(t<0?-1:0)];if(this.offsets[r]+=t,l.length>Math.max(0,e))return this.value=e==0?l:t>0?l.slice(e):l.slice(0,l.length-e),this;e-=l.length}else{let l=i.children[s+(t<0?-1:0)];e>l.length?(e-=l.length,this.offsets[r]+=t):(t<0&&this.offsets[r]--,this.nodes.push(l),this.offsets.push(t>0?1:(l instanceof ce?l.text.length:l.children.length)<<1))}}}next(e=0){return e<0&&(this.nextInner(-e,-this.dir),e=this.value.length),this.nextInner(e,this.dir)}}class Bl{constructor(e,t,r){this.value="",this.done=!1,this.cursor=new vn(e,t>r?-1:1),this.pos=t>r?e.length:0,this.from=Math.min(t,r),this.to=Math.max(t,r)}nextInner(e,t){if(t<0?this.pos<=this.from:this.pos>=this.to)return this.value="",this.done=!0,this;e+=Math.max(0,t<0?this.pos-this.to:this.from-this.pos);let r=t<0?this.pos-this.from:this.to-this.pos;e>r&&(e=r),r-=e;let{value:i}=this.cursor.next(e);return this.pos+=(i.length+e)*t,this.value=i.length<=r?i:t<0?i.slice(i.length-r):i.slice(0,r),this.done=!this.value,this}next(e=0){return e<0?e=Math.max(e,this.from-this.pos):e>0&&(e=Math.min(e,this.to-this.pos)),this.nextInner(e,this.cursor.dir)}get lineBreak(){return this.cursor.lineBreak&&this.value!=""}}class Nl{constructor(e){this.inner=e,this.afterBreak=!0,this.value="",this.done=!1}next(e=0){let{done:t,lineBreak:r,value:i}=this.inner.next(e);return t&&this.afterBreak?(this.value="",this.afterBreak=!1):t?(this.done=!0,this.value=""):r?this.afterBreak?this.value="":(this.afterBreak=!0,this.next()):(this.value=i,this.afterBreak=!1),this}get lineBreak(){return!1}}typeof Symbol<"u"&&(Q.prototype[Symbol.iterator]=function(){return this.iter()},vn.prototype[Symbol.iterator]=Bl.prototype[Symbol.iterator]=Nl.prototype[Symbol.iterator]=function(){return this});class rm{constructor(e,t,r,i){this.from=e,this.to=t,this.number=r,this.text=i}get length(){return this.to-this.from}}function Gt(n,e,t){return e=Math.max(0,Math.min(n.length,e)),[e,Math.max(e,Math.min(n.length,t))]}function lt(n,e,t=!0,r=!0){return em(n,e,t,r)}const hi=/\r\n?|\n/;var Be=function(n){return n[n.Simple=0]="Simple",n[n.TrackDel=1]="TrackDel",n[n.TrackBefore=2]="TrackBefore",n[n.TrackAfter=3]="TrackAfter",n}(Be||(Be={}));class dt{constructor(e){this.sections=e}get length(){let e=0;for(let t=0;t<this.sections.length;t+=2)e+=this.sections[t];return e}get newLength(){let e=0;for(let t=0;t<this.sections.length;t+=2){let r=this.sections[t+1];e+=r<0?this.sections[t]:r}return e}get empty(){return this.sections.length==0||this.sections.length==2&&this.sections[1]<0}iterGaps(e){for(let t=0,r=0,i=0;t<this.sections.length;){let o=this.sections[t++],s=this.sections[t++];s<0?(e(r,i,o),i+=o):i+=s,r+=o}}iterChangedRanges(e,t=!1){ci(this,e,t)}get invertedDesc(){let e=[];for(let t=0;t<this.sections.length;){let r=this.sections[t++],i=this.sections[t++];i<0?e.push(r,i):e.push(i,r)}return new dt(e)}composeDesc(e){return this.empty?e:e.empty?this:Fl(this,e)}mapDesc(e,t=!1){return e.empty?this:di(this,e,t)}mapPos(e,t=-1,r=Be.Simple){let i=0,o=0;for(let s=0;s<this.sections.length;){let a=this.sections[s++],l=this.sections[s++],c=i+a;if(l<0){if(c>e)return o+(e-i);o+=a}else{if(r!=Be.Simple&&c>=e&&(r==Be.TrackDel&&i<e&&c>e||r==Be.TrackBefore&&i<e||r==Be.TrackAfter&&c>e))return null;if(c>e||c==e&&t<0&&!a)return e==i||t<0?o:o+l;o+=l}i=c}if(e>i)throw new RangeError(`Position ${e} is out of range for changeset of length ${i}`);return o}touchesRange(e,t=e){for(let r=0,i=0;r<this.sections.length&&i<=t;){let o=this.sections[r++],s=this.sections[r++],a=i+o;if(s>=0&&i<=t&&a>=e)return i<e&&a>t?"cover":!0;i=a}return!1}toString(){let e="";for(let t=0;t<this.sections.length;){let r=this.sections[t++],i=this.sections[t++];e+=(e?" ":"")+r+(i>=0?":"+i:"")}return e}toJSON(){return this.sections}static fromJSON(e){if(!Array.isArray(e)||e.length%2||e.some(t=>typeof t!="number"))throw new RangeError("Invalid JSON representation of ChangeDesc");return new dt(e)}static create(e){return new dt(e)}}class ve extends dt{constructor(e,t){super(e),this.inserted=t}apply(e){if(this.length!=e.length)throw new RangeError("Applying change set to a document with the wrong length");return ci(this,(t,r,i,o,s)=>e=e.replace(i,i+(r-t),s),!1),e}mapDesc(e,t=!1){return di(this,e,t,!0)}invert(e){let t=this.sections.slice(),r=[];for(let i=0,o=0;i<t.length;i+=2){let s=t[i],a=t[i+1];if(a>=0){t[i]=a,t[i+1]=s;let l=i>>1;for(;r.length<l;)r.push(Q.empty);r.push(s?e.slice(o,o+s):Q.empty)}o+=s}return new ve(t,r)}compose(e){return this.empty?e:e.empty?this:Fl(this,e,!0)}map(e,t=!1){return e.empty?this:di(this,e,t,!0)}iterChanges(e,t=!1){ci(this,e,t)}get desc(){return dt.create(this.sections)}filter(e){let t=[],r=[],i=[],o=new kn(this);e:for(let s=0,a=0;;){let l=s==e.length?1e9:e[s++];for(;a<l||a==l&&o.len==0;){if(o.done)break e;let h=Math.min(o.len,l-a);Se(i,h,-1);let u=o.ins==-1?-1:o.off==0?o.ins:0;Se(t,h,u),u>0&&gt(r,t,o.text),o.forward(h),a+=h}let c=e[s++];for(;a<c;){if(o.done)break e;let h=Math.min(o.len,c-a);Se(t,h,-1),Se(i,h,o.ins==-1?-1:o.off==0?o.ins:0),o.forward(h),a+=h}}return{changes:new ve(t,r),filtered:dt.create(i)}}toJSON(){let e=[];for(let t=0;t<this.sections.length;t+=2){let r=this.sections[t],i=this.sections[t+1];i<0?e.push(r):i==0?e.push([r]):e.push([r].concat(this.inserted[t>>1].toJSON()))}return e}static of(e,t,r){let i=[],o=[],s=0,a=null;function l(h=!1){if(!h&&!i.length)return;s<t&&Se(i,t-s,-1);let u=new ve(i,o);a=a?a.compose(u.map(a)):u,i=[],o=[],s=0}function c(h){if(Array.isArray(h))for(let u of h)c(u);else if(h instanceof ve){if(h.length!=t)throw new RangeError(`Mismatched change set length (got ${h.length}, expected ${t})`);l(),a=a?a.compose(h.map(a)):h}else{let{from:u,to:f=u,insert:p}=h;if(u>f||u<0||f>t)throw new RangeError(`Invalid change range ${u} to ${f} (in doc of length ${t})`);let g=p?typeof p=="string"?Q.of(p.split(r||hi)):p:Q.empty,b=g.length;if(u==f&&b==0)return;u<s&&l(),u>s&&Se(i,u-s,-1),Se(i,f-u,b),gt(o,i,g),s=f}}return c(e),l(!a),a}static empty(e){return new ve(e?[e,-1]:[],[])}static fromJSON(e){if(!Array.isArray(e))throw new RangeError("Invalid JSON representation of ChangeSet");let t=[],r=[];for(let i=0;i<e.length;i++){let o=e[i];if(typeof o=="number")t.push(o,-1);else{if(!Array.isArray(o)||typeof o[0]!="number"||o.some((s,a)=>a&&typeof s!="string"))throw new RangeError("Invalid JSON representation of ChangeSet");if(o.length==1)t.push(o[0],0);else{for(;r.length<i;)r.push(Q.empty);r[i]=Q.of(o.slice(1)),t.push(o[0],r[i].length)}}}return new ve(t,r)}static createSet(e,t){return new ve(e,t)}}function Se(n,e,t,r=!1){if(e==0&&t<=0)return;let i=n.length-2;i>=0&&t<=0&&t==n[i+1]?n[i]+=e:i>=0&&e==0&&n[i]==0?n[i+1]+=t:r?(n[i]+=e,n[i+1]+=t):n.push(e,t)}function gt(n,e,t){if(t.length==0)return;let r=e.length-2>>1;if(r<n.length)n[n.length-1]=n[n.length-1].append(t);else{for(;n.length<r;)n.push(Q.empty);n.push(t)}}function ci(n,e,t){let r=n.inserted;for(let i=0,o=0,s=0;s<n.sections.length;){let a=n.sections[s++],l=n.sections[s++];if(l<0)i+=a,o+=a;else{let c=i,h=o,u=Q.empty;for(;c+=a,h+=l,l&&r&&(u=u.append(r[s-2>>1])),!(t||s==n.sections.length||n.sections[s+1]<0);)a=n.sections[s++],l=n.sections[s++];e(i,c,o,h,u),i=c,o=h}}}function di(n,e,t,r=!1){let i=[],o=r?[]:null,s=new kn(n),a=new kn(e);for(let l=-1;;){if(s.done&&a.len||a.done&&s.len)throw new Error("Mismatched change set lengths");if(s.ins==-1&&a.ins==-1){let c=Math.min(s.len,a.len);Se(i,c,-1),s.forward(c),a.forward(c)}else if(a.ins>=0&&(s.ins<0||l==s.i||s.off==0&&(a.len<s.len||a.len==s.len&&!t))){let c=a.len;for(Se(i,a.ins,-1);c;){let h=Math.min(s.len,c);s.ins>=0&&l<s.i&&s.len<=h&&(Se(i,0,s.ins),o&&gt(o,i,s.text),l=s.i),s.forward(h),c-=h}a.next()}else if(s.ins>=0){let c=0,h=s.len;for(;h;)if(a.ins==-1){let u=Math.min(h,a.len);c+=u,h-=u,a.forward(u)}else if(a.ins==0&&a.len<h)h-=a.len,a.next();else break;Se(i,c,l<s.i?s.ins:0),o&&l<s.i&&gt(o,i,s.text),l=s.i,s.forward(s.len-h)}else{if(s.done&&a.done)return o?ve.createSet(i,o):dt.create(i);throw new Error("Mismatched change set lengths")}}}function Fl(n,e,t=!1){let r=[],i=t?[]:null,o=new kn(n),s=new kn(e);for(let a=!1;;){if(o.done&&s.done)return i?ve.createSet(r,i):dt.create(r);if(o.ins==0)Se(r,o.len,0,a),o.next();else if(s.len==0&&!s.done)Se(r,0,s.ins,a),i&&gt(i,r,s.text),s.next();else{if(o.done||s.done)throw new Error("Mismatched change set lengths");{let l=Math.min(o.len2,s.len),c=r.length;if(o.ins==-1){let h=s.ins==-1?-1:s.off?0:s.ins;Se(r,l,h,a),i&&h&&gt(i,r,s.text)}else s.ins==-1?(Se(r,o.off?0:o.len,l,a),i&&gt(i,r,o.textBit(l))):(Se(r,o.off?0:o.len,s.off?0:s.ins,a),i&&!s.off&&gt(i,r,s.text));a=(o.ins>l||s.ins>=0&&s.len>l)&&(a||r.length>c),o.forward2(l),s.forward(l)}}}}class kn{constructor(e){this.set=e,this.i=0,this.next()}next(){let{sections:e}=this.set;this.i<e.length?(this.len=e[this.i++],this.ins=e[this.i++]):(this.len=0,this.ins=-2),this.off=0}get done(){return this.ins==-2}get len2(){return this.ins<0?this.len:this.ins}get text(){let{inserted:e}=this.set,t=this.i-2>>1;return t>=e.length?Q.empty:e[t]}textBit(e){let{inserted:t}=this.set,r=this.i-2>>1;return r>=t.length&&!e?Q.empty:t[r].slice(this.off,e==null?void 0:this.off+e)}forward(e){e==this.len?this.next():(this.len-=e,this.off+=e)}forward2(e){this.ins==-1?this.forward(e):e==this.ins?this.next():(this.ins-=e,this.off+=e)}}class kt{constructor(e,t,r){this.from=e,this.to=t,this.flags=r}get anchor(){return this.flags&32?this.to:this.from}get head(){return this.flags&32?this.from:this.to}get empty(){return this.from==this.to}get assoc(){return this.flags&8?-1:this.flags&16?1:0}get bidiLevel(){let e=this.flags&7;return e==7?null:e}get goalColumn(){let e=this.flags>>6;return e==16777215?void 0:e}map(e,t=-1){let r,i;return this.empty?r=i=e.mapPos(this.from,t):(r=e.mapPos(this.from,1),i=e.mapPos(this.to,-1)),r==this.from&&i==this.to?this:new kt(r,i,this.flags)}extend(e,t=e){if(e<=this.anchor&&t>=this.anchor)return T.range(e,t);let r=Math.abs(e-this.anchor)>Math.abs(t-this.anchor)?e:t;return T.range(this.anchor,r)}eq(e,t=!1){return this.anchor==e.anchor&&this.head==e.head&&(!t||!this.empty||this.assoc==e.assoc)}toJSON(){return{anchor:this.anchor,head:this.head}}static fromJSON(e){if(!e||typeof e.anchor!="number"||typeof e.head!="number")throw new RangeError("Invalid JSON representation for SelectionRange");return T.range(e.anchor,e.head)}static create(e,t,r){return new kt(e,t,r)}}class T{constructor(e,t){this.ranges=e,this.mainIndex=t}map(e,t=-1){return e.empty?this:T.create(this.ranges.map(r=>r.map(e,t)),this.mainIndex)}eq(e,t=!1){if(this.ranges.length!=e.ranges.length||this.mainIndex!=e.mainIndex)return!1;for(let r=0;r<this.ranges.length;r++)if(!this.ranges[r].eq(e.ranges[r],t))return!1;return!0}get main(){return this.ranges[this.mainIndex]}asSingle(){return this.ranges.length==1?this:new T([this.main],0)}addRange(e,t=!0){return T.create([e].concat(this.ranges),t?0:this.mainIndex+1)}replaceRange(e,t=this.mainIndex){let r=this.ranges.slice();return r[t]=e,T.create(r,this.mainIndex)}toJSON(){return{ranges:this.ranges.map(e=>e.toJSON()),main:this.mainIndex}}static fromJSON(e){if(!e||!Array.isArray(e.ranges)||typeof e.main!="number"||e.main>=e.ranges.length)throw new RangeError("Invalid JSON representation for EditorSelection");return new T(e.ranges.map(t=>kt.fromJSON(t)),e.main)}static single(e,t=e){return new T([T.range(e,t)],0)}static create(e,t=0){if(e.length==0)throw new RangeError("A selection needs at least one range");for(let r=0,i=0;i<e.length;i++){let o=e[i];if(o.empty?o.from<=r:o.from<r)return T.normalized(e.slice(),t);r=o.to}return new T(e,t)}static cursor(e,t=0,r,i){return kt.create(e,e,(t==0?0:t<0?8:16)|(r==null?7:Math.min(6,r))|(i??16777215)<<6)}static range(e,t,r,i){let o=(r??16777215)<<6|(i==null?7:Math.min(6,i));return t<e?kt.create(t,e,48|o):kt.create(e,t,(t>e?8:0)|o)}static normalized(e,t=0){let r=e[t];e.sort((i,o)=>i.from-o.from),t=e.indexOf(r);for(let i=1;i<e.length;i++){let o=e[i],s=e[i-1];if(o.empty?o.from<=s.to:o.from<s.to){let a=s.from,l=Math.max(o.to,s.to);i<=t&&t--,e.splice(--i,2,o.anchor>o.head?T.range(l,a):T.range(a,l))}}return new T(e,t)}}function Hl(n,e){for(let t of n.ranges)if(t.to>e)throw new RangeError("Selection points outside of document")}let So=0;class H{constructor(e,t,r,i,o){this.combine=e,this.compareInput=t,this.compare=r,this.isStatic=i,this.id=So++,this.default=e([]),this.extensions=typeof o=="function"?o(this):o}get reader(){return this}static define(e={}){return new H(e.combine||(t=>t),e.compareInput||((t,r)=>t===r),e.compare||(e.combine?(t,r)=>t===r:ko),!!e.static,e.enables)}of(e){return new rr([],this,0,e)}compute(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new rr(e,this,1,t)}computeN(e,t){if(this.isStatic)throw new Error("Can't compute a static facet");return new rr(e,this,2,t)}from(e,t){return t||(t=r=>r),this.compute([e],r=>t(r.field(e)))}}function ko(n,e){return n==e||n.length==e.length&&n.every((t,r)=>t===e[r])}class rr{constructor(e,t,r,i){this.dependencies=e,this.facet=t,this.type=r,this.value=i,this.id=So++}dynamicSlot(e){var t;let r=this.value,i=this.facet.compareInput,o=this.id,s=e[o]>>1,a=this.type==2,l=!1,c=!1,h=[];for(let u of this.dependencies)u=="doc"?l=!0:u=="selection"?c=!0:((t=e[u.id])!==null&&t!==void 0?t:1)&1||h.push(e[u.id]);return{create(u){return u.values[s]=r(u),1},update(u,f){if(l&&f.docChanged||c&&(f.docChanged||f.selection)||ui(u,h)){let p=r(u);if(a?!gs(p,u.values[s],i):!i(p,u.values[s]))return u.values[s]=p,1}return 0},reconfigure:(u,f)=>{let p,g=f.config.address[o];if(g!=null){let b=dr(f,g);if(this.dependencies.every(x=>x instanceof H?f.facet(x)===u.facet(x):x instanceof Pt?f.field(x,!1)==u.field(x,!1):!0)||(a?gs(p=r(u),b,i):i(p=r(u),b)))return u.values[s]=b,0}else p=r(u);return u.values[s]=p,1}}}}function gs(n,e,t){if(n.length!=e.length)return!1;for(let r=0;r<n.length;r++)if(!t(n[r],e[r]))return!1;return!0}function ui(n,e){let t=!1;for(let r of e)wn(n,r)&1&&(t=!0);return t}function im(n,e,t){let r=t.map(l=>n[l.id]),i=t.map(l=>l.type),o=r.filter(l=>!(l&1)),s=n[e.id]>>1;function a(l){let c=[];for(let h=0;h<r.length;h++){let u=dr(l,r[h]);if(i[h]==2)for(let f of u)c.push(f);else c.push(u)}return e.combine(c)}return{create(l){for(let c of r)wn(l,c);return l.values[s]=a(l),1},update(l,c){if(!ui(l,o))return 0;let h=a(l);return e.compare(h,l.values[s])?0:(l.values[s]=h,1)},reconfigure(l,c){let h=ui(l,r),u=c.config.facets[e.id],f=c.facet(e);if(u&&!h&&ko(t,u))return l.values[s]=f,0;let p=a(l);return e.compare(p,f)?(l.values[s]=f,0):(l.values[s]=p,1)}}}const qn=H.define({static:!0});class Pt{constructor(e,t,r,i,o){this.id=e,this.createF=t,this.updateF=r,this.compareF=i,this.spec=o,this.provides=void 0}static define(e){let t=new Pt(So++,e.create,e.update,e.compare||((r,i)=>r===i),e);return e.provide&&(t.provides=e.provide(t)),t}create(e){let t=e.facet(qn).find(r=>r.field==this);return(t?.create||this.createF)(e)}slot(e){let t=e[this.id]>>1;return{create:r=>(r.values[t]=this.create(r),1),update:(r,i)=>{let o=r.values[t],s=this.updateF(o,i);return this.compareF(o,s)?0:(r.values[t]=s,1)},reconfigure:(r,i)=>{let o=r.facet(qn),s=i.facet(qn),a;return(a=o.find(l=>l.field==this))&&a!=s.find(l=>l.field==this)?(r.values[t]=a.create(r),1):i.config.address[this.id]!=null?(r.values[t]=i.field(this),0):(r.values[t]=this.create(r),1)}}}init(e){return[this,qn.of({field:this,create:e})]}get extension(){return this}}const St={lowest:4,low:3,default:2,high:1,highest:0};function dn(n){return e=>new Wl(e,n)}const om={highest:dn(St.highest),high:dn(St.high),default:dn(St.default),low:dn(St.low),lowest:dn(St.lowest)};class Wl{constructor(e,t){this.inner=e,this.prec=t}}class Mr{of(e){return new fi(this,e)}reconfigure(e){return Mr.reconfigure.of({compartment:this,extension:e})}get(e){return e.config.compartments.get(this)}}class fi{constructor(e,t){this.compartment=e,this.inner=t}}class cr{constructor(e,t,r,i,o,s){for(this.base=e,this.compartments=t,this.dynamicSlots=r,this.address=i,this.staticValues=o,this.facets=s,this.statusTemplate=[];this.statusTemplate.length<r.length;)this.statusTemplate.push(0)}staticFacet(e){let t=this.address[e.id];return t==null?e.default:this.staticValues[t>>1]}static resolve(e,t,r){let i=[],o=Object.create(null),s=new Map;for(let f of sm(e,t,s))f instanceof Pt?i.push(f):(o[f.facet.id]||(o[f.facet.id]=[])).push(f);let a=Object.create(null),l=[],c=[];for(let f of i)a[f.id]=c.length<<1,c.push(p=>f.slot(p));let h=r?.config.facets;for(let f in o){let p=o[f],g=p[0].facet,b=h&&h[f]||[];if(p.every(x=>x.type==0))if(a[g.id]=l.length<<1|1,ko(b,p))l.push(r.facet(g));else{let x=g.combine(p.map(v=>v.value));l.push(r&&g.compare(x,r.facet(g))?r.facet(g):x)}else{for(let x of p)x.type==0?(a[x.id]=l.length<<1|1,l.push(x.value)):(a[x.id]=c.length<<1,c.push(v=>x.dynamicSlot(v)));a[g.id]=c.length<<1,c.push(x=>im(x,g,p))}}let u=c.map(f=>f(a));return new cr(e,s,u,a,l,o)}}function sm(n,e,t){let r=[[],[],[],[],[]],i=new Map;function o(s,a){let l=i.get(s);if(l!=null){if(l<=a)return;let c=r[l].indexOf(s);c>-1&&r[l].splice(c,1),s instanceof fi&&t.delete(s.compartment)}if(i.set(s,a),Array.isArray(s))for(let c of s)o(c,a);else if(s instanceof fi){if(t.has(s.compartment))throw new RangeError("Duplicate use of compartment in extensions");let c=e.get(s.compartment)||s.inner;t.set(s.compartment,c),o(c,a)}else if(s instanceof Wl)o(s.inner,s.prec);else if(s instanceof Pt)r[a].push(s),s.provides&&o(s.provides,a);else if(s instanceof rr)r[a].push(s),s.facet.extensions&&o(s.facet.extensions,St.default);else{let c=s.extension;if(!c)throw new Error(`Unrecognized extension value in extension set (${s}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);o(c,a)}}return o(n,St.default),r.reduce((s,a)=>s.concat(a))}function wn(n,e){if(e&1)return 2;let t=e>>1,r=n.status[t];if(r==4)throw new Error("Cyclic dependency between fields and/or facets");if(r&2)return r;n.status[t]=4;let i=n.computeSlot(n,n.config.dynamicSlots[t]);return n.status[t]=2|i}function dr(n,e){return e&1?n.config.staticValues[e>>1]:n.values[e>>1]}const ql=H.define(),pi=H.define({combine:n=>n.some(e=>e),static:!0}),Kl=H.define({combine:n=>n.length?n[0]:void 0,static:!0}),Ul=H.define(),Gl=H.define(),Yl=H.define(),Ql=H.define({combine:n=>n.length?n[0]:!1});class hn{constructor(e,t){this.type=e,this.value=t}static define(){return new am}}class am{of(e){return new hn(this,e)}}class lm{constructor(e){this.map=e}of(e){return new pe(this,e)}}class pe{constructor(e,t){this.type=e,this.value=t}map(e){let t=this.type.map(this.value,e);return t===void 0?void 0:t==this.value?this:new pe(this.type,t)}is(e){return this.type==e}static define(e={}){return new lm(e.map||(t=>t))}static mapEffects(e,t){if(!e.length)return e;let r=[];for(let i of e){let o=i.map(t);o&&r.push(o)}return r}}pe.reconfigure=pe.define();pe.appendConfig=pe.define();class Me{constructor(e,t,r,i,o,s){this.startState=e,this.changes=t,this.selection=r,this.effects=i,this.annotations=o,this.scrollIntoView=s,this._doc=null,this._state=null,r&&Hl(r,t.newLength),o.some(a=>a.type==Me.time)||(this.annotations=o.concat(Me.time.of(Date.now())))}static create(e,t,r,i,o,s){return new Me(e,t,r,i,o,s)}get newDoc(){return this._doc||(this._doc=this.changes.apply(this.startState.doc))}get newSelection(){return this.selection||this.startState.selection.map(this.changes)}get state(){return this._state||this.startState.applyTransaction(this),this._state}annotation(e){for(let t of this.annotations)if(t.type==e)return t.value}get docChanged(){return!this.changes.empty}get reconfigured(){return this.startState.config!=this.state.config}isUserEvent(e){let t=this.annotation(Me.userEvent);return!!(t&&(t==e||t.length>e.length&&t.slice(0,e.length)==e&&t[e.length]=="."))}}Me.time=hn.define();Me.userEvent=hn.define();Me.addToHistory=hn.define();Me.remote=hn.define();function hm(n,e){let t=[];for(let r=0,i=0;;){let o,s;if(r<n.length&&(i==e.length||e[i]>=n[r]))o=n[r++],s=n[r++];else if(i<e.length)o=e[i++],s=e[i++];else return t;!t.length||t[t.length-1]<o?t.push(o,s):t[t.length-1]<s&&(t[t.length-1]=s)}}function Jl(n,e,t){var r;let i,o,s;return t?(i=e.changes,o=ve.empty(e.changes.length),s=n.changes.compose(e.changes)):(i=e.changes.map(n.changes),o=n.changes.mapDesc(e.changes,!0),s=n.changes.compose(i)),{changes:s,selection:e.selection?e.selection.map(o):(r=n.selection)===null||r===void 0?void 0:r.map(i),effects:pe.mapEffects(n.effects,i).concat(pe.mapEffects(e.effects,o)),annotations:n.annotations.length?n.annotations.concat(e.annotations):e.annotations,scrollIntoView:n.scrollIntoView||e.scrollIntoView}}function gi(n,e,t){let r=e.selection,i=Ft(e.annotations);return e.userEvent&&(i=i.concat(Me.userEvent.of(e.userEvent))),{changes:e.changes instanceof ve?e.changes:ve.of(e.changes||[],t,n.facet(Kl)),selection:r&&(r instanceof T?r:T.single(r.anchor,r.head)),effects:Ft(e.effects),annotations:i,scrollIntoView:!!e.scrollIntoView}}function Xl(n,e,t){let r=gi(n,e.length?e[0]:{},n.doc.length);e.length&&e[0].filter===!1&&(t=!1);for(let o=1;o<e.length;o++){e[o].filter===!1&&(t=!1);let s=!!e[o].sequential;r=Jl(r,gi(n,e[o],s?r.changes.newLength:n.doc.length),s)}let i=Me.create(n,r.changes,r.selection,r.effects,r.annotations,r.scrollIntoView);return dm(t?cm(i):i)}function cm(n){let e=n.startState,t=!0;for(let i of e.facet(Ul)){let o=i(n);if(o===!1){t=!1;break}Array.isArray(o)&&(t=t===!0?o:hm(t,o))}if(t!==!0){let i,o;if(t===!1)o=n.changes.invertedDesc,i=ve.empty(e.doc.length);else{let s=n.changes.filter(t);i=s.changes,o=s.filtered.mapDesc(s.changes).invertedDesc}n=Me.create(e,i,n.selection&&n.selection.map(o),pe.mapEffects(n.effects,o),n.annotations,n.scrollIntoView)}let r=e.facet(Gl);for(let i=r.length-1;i>=0;i--){let o=r[i](n);o instanceof Me?n=o:Array.isArray(o)&&o.length==1&&o[0]instanceof Me?n=o[0]:n=Xl(e,Ft(o),!1)}return n}function dm(n){let e=n.startState,t=e.facet(Yl),r=n;for(let i=t.length-1;i>=0;i--){let o=t[i](n);o&&Object.keys(o).length&&(r=Jl(r,gi(e,o,n.changes.newLength),!0))}return r==n?n:Me.create(e,n.changes,n.selection,r.effects,r.annotations,r.scrollIntoView)}const um=[];function Ft(n){return n==null?um:Array.isArray(n)?n:[n]}var ht=function(n){return n[n.Word=0]="Word",n[n.Space=1]="Space",n[n.Other=2]="Other",n}(ht||(ht={}));const fm=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;let mi;try{mi=new RegExp("[\\p{Alphabetic}\\p{Number}_]","u")}catch{}function pm(n){if(mi)return mi.test(n);for(let e=0;e<n.length;e++){let t=n[e];if(/\w/.test(t)||t>""&&(t.toUpperCase()!=t.toLowerCase()||fm.test(t)))return!0}return!1}function gm(n){return e=>{if(!/\S/.test(e))return ht.Space;if(pm(e))return ht.Word;for(let t=0;t<n.length;t++)if(e.indexOf(n[t])>-1)return ht.Word;return ht.Other}}class se{constructor(e,t,r,i,o,s){this.config=e,this.doc=t,this.selection=r,this.values=i,this.status=e.statusTemplate.slice(),this.computeSlot=o,s&&(s._state=this);for(let a=0;a<this.config.dynamicSlots.length;a++)wn(this,a<<1);this.computeSlot=null}field(e,t=!0){let r=this.config.address[e.id];if(r==null){if(t)throw new RangeError("Field is not present in this state");return}return wn(this,r),dr(this,r)}update(...e){return Xl(this,e,!0)}applyTransaction(e){let t=this.config,{base:r,compartments:i}=t;for(let a of e.effects)a.is(Mr.reconfigure)?(t&&(i=new Map,t.compartments.forEach((l,c)=>i.set(c,l)),t=null),i.set(a.value.compartment,a.value.extension)):a.is(pe.reconfigure)?(t=null,r=a.value):a.is(pe.appendConfig)&&(t=null,r=Ft(r).concat(a.value));let o;t?o=e.startState.values.slice():(t=cr.resolve(r,i,this),o=new se(t,this.doc,this.selection,t.dynamicSlots.map(()=>null),(a,l)=>l.reconfigure(a,this),null).values);let s=e.startState.facet(pi)?e.newSelection:e.newSelection.asSingle();new se(t,e.newDoc,s,o,(a,l)=>l.update(a,e),e)}replaceSelection(e){return typeof e=="string"&&(e=this.toText(e)),this.changeByRange(t=>({changes:{from:t.from,to:t.to,insert:e},range:T.cursor(t.from+e.length)}))}changeByRange(e){let t=this.selection,r=e(t.ranges[0]),i=this.changes(r.changes),o=[r.range],s=Ft(r.effects);for(let a=1;a<t.ranges.length;a++){let l=e(t.ranges[a]),c=this.changes(l.changes),h=c.map(i);for(let f=0;f<a;f++)o[f]=o[f].map(h);let u=i.mapDesc(c,!0);o.push(l.range.map(u)),i=i.compose(h),s=pe.mapEffects(s,h).concat(pe.mapEffects(Ft(l.effects),u))}return{changes:i,selection:T.create(o,t.mainIndex),effects:s}}changes(e=[]){return e instanceof ve?e:ve.of(e,this.doc.length,this.facet(se.lineSeparator))}toText(e){return Q.of(e.split(this.facet(se.lineSeparator)||hi))}sliceDoc(e=0,t=this.doc.length){return this.doc.sliceString(e,t,this.lineBreak)}facet(e){let t=this.config.address[e.id];return t==null?e.default:(wn(this,t),dr(this,t))}toJSON(e){let t={doc:this.sliceDoc(),selection:this.selection.toJSON()};if(e)for(let r in e){let i=e[r];i instanceof Pt&&this.config.address[i.id]!=null&&(t[r]=i.spec.toJSON(this.field(e[r]),this))}return t}static fromJSON(e,t={},r){if(!e||typeof e.doc!="string")throw new RangeError("Invalid JSON representation for EditorState");let i=[];if(r){for(let o in r)if(Object.prototype.hasOwnProperty.call(e,o)){let s=r[o],a=e[o];i.push(s.init(l=>s.spec.fromJSON(a,l)))}}return se.create({doc:e.doc,selection:T.fromJSON(e.selection),extensions:t.extensions?i.concat([t.extensions]):i})}static create(e={}){let t=cr.resolve(e.extensions||[],new Map),r=e.doc instanceof Q?e.doc:Q.of((e.doc||"").split(t.staticFacet(se.lineSeparator)||hi)),i=e.selection?e.selection instanceof T?e.selection:T.single(e.selection.anchor,e.selection.head):T.single(0);return Hl(i,r.length),t.staticFacet(pi)||(i=i.asSingle()),new se(t,r,i,t.dynamicSlots.map(()=>null),(o,s)=>s.create(o),null)}get tabSize(){return this.facet(se.tabSize)}get lineBreak(){return this.facet(se.lineSeparator)||`
`}get readOnly(){return this.facet(Ql)}phrase(e,...t){for(let r of this.facet(se.phrases))if(Object.prototype.hasOwnProperty.call(r,e)){e=r[e];break}return t.length&&(e=e.replace(/\$(\$|\d*)/g,(r,i)=>{if(i=="$")return"$";let o=+(i||1);return!o||o>t.length?r:t[o-1]})),e}languageDataAt(e,t,r=-1){let i=[];for(let o of this.facet(ql))for(let s of o(this,t,r))Object.prototype.hasOwnProperty.call(s,e)&&i.push(s[e]);return i}charCategorizer(e){return gm(this.languageDataAt("wordChars",e).join(""))}wordAt(e){let{text:t,from:r,length:i}=this.doc.lineAt(e),o=this.charCategorizer(e),s=e-r,a=e-r;for(;s>0;){let l=lt(t,s,!1);if(o(t.slice(l,s))!=ht.Word)break;s=l}for(;a<i;){let l=lt(t,a);if(o(t.slice(a,l))!=ht.Word)break;a=l}return s==a?null:T.range(s+r,a+r)}}se.allowMultipleSelections=pi;se.tabSize=H.define({combine:n=>n.length?n[0]:4});se.lineSeparator=Kl;se.readOnly=Ql;se.phrases=H.define({compare(n,e){let t=Object.keys(n),r=Object.keys(e);return t.length==r.length&&t.every(i=>n[i]==e[i])}});se.languageData=ql;se.changeFilter=Ul;se.transactionFilter=Gl;se.transactionExtender=Yl;Mr.reconfigure=pe.define();class Yt{eq(e){return this==e}range(e,t=e){return Mn.create(e,t,this)}}Yt.prototype.startSide=Yt.prototype.endSide=0;Yt.prototype.point=!1;Yt.prototype.mapMode=Be.TrackDel;class Mn{constructor(e,t,r){this.from=e,this.to=t,this.value=r}static create(e,t,r){return new Mn(e,t,r)}}function bi(n,e){return n.from-e.from||n.value.startSide-e.value.startSide}class Mo{constructor(e,t,r,i){this.from=e,this.to=t,this.value=r,this.maxPoint=i}get length(){return this.to[this.to.length-1]}findIndex(e,t,r,i=0){let o=r?this.to:this.from;for(let s=i,a=o.length;;){if(s==a)return s;let l=s+a>>1,c=o[l]-e||(r?this.value[l].endSide:this.value[l].startSide)-t;if(l==s)return c>=0?s:a;c>=0?a=l:s=l+1}}between(e,t,r,i){for(let o=this.findIndex(t,-1e9,!0),s=this.findIndex(r,1e9,!1,o);o<s;o++)if(i(this.from[o]+e,this.to[o]+e,this.value[o])===!1)return!1}map(e,t){let r=[],i=[],o=[],s=-1,a=-1;for(let l=0;l<this.value.length;l++){let c=this.value[l],h=this.from[l]+e,u=this.to[l]+e,f,p;if(h==u){let g=t.mapPos(h,c.startSide,c.mapMode);if(g==null||(f=p=g,c.startSide!=c.endSide&&(p=t.mapPos(h,c.endSide),p<f)))continue}else if(f=t.mapPos(h,c.startSide),p=t.mapPos(u,c.endSide),f>p||f==p&&c.startSide>0&&c.endSide<=0)continue;(p-f||c.endSide-c.startSide)<0||(s<0&&(s=f),c.point&&(a=Math.max(a,p-f)),r.push(c),i.push(f-s),o.push(p-s))}return{mapped:r.length?new Mo(i,o,r,a):null,pos:s}}}class ae{constructor(e,t,r,i){this.chunkPos=e,this.chunk=t,this.nextLayer=r,this.maxPoint=i}static create(e,t,r,i){return new ae(e,t,r,i)}get length(){let e=this.chunk.length-1;return e<0?0:Math.max(this.chunkEnd(e),this.nextLayer.length)}get size(){if(this.isEmpty)return 0;let e=this.nextLayer.size;for(let t of this.chunk)e+=t.value.length;return e}chunkEnd(e){return this.chunkPos[e]+this.chunk[e].length}update(e){let{add:t=[],sort:r=!1,filterFrom:i=0,filterTo:o=this.length}=e,s=e.filter;if(t.length==0&&!s)return this;if(r&&(t=t.slice().sort(bi)),this.isEmpty)return t.length?ae.of(t):this;let a=new _l(this,null,-1).goto(0),l=0,c=[],h=new ur;for(;a.value||l<t.length;)if(l<t.length&&(a.from-t[l].from||a.startSide-t[l].value.startSide)>=0){let u=t[l++];h.addInner(u.from,u.to,u.value)||c.push(u)}else a.rangeIndex==1&&a.chunkIndex<this.chunk.length&&(l==t.length||this.chunkEnd(a.chunkIndex)<t[l].from)&&(!s||i>this.chunkEnd(a.chunkIndex)||o<this.chunkPos[a.chunkIndex])&&h.addChunk(this.chunkPos[a.chunkIndex],this.chunk[a.chunkIndex])?a.nextChunk():((!s||i>a.to||o<a.from||s(a.from,a.to,a.value))&&(h.addInner(a.from,a.to,a.value)||c.push(Mn.create(a.from,a.to,a.value))),a.next());return h.finishInner(this.nextLayer.isEmpty&&!c.length?ae.empty:this.nextLayer.update({add:c,filter:s,filterFrom:i,filterTo:o}))}map(e){if(e.empty||this.isEmpty)return this;let t=[],r=[],i=-1;for(let s=0;s<this.chunk.length;s++){let a=this.chunkPos[s],l=this.chunk[s],c=e.touchesRange(a,a+l.length);if(c===!1)i=Math.max(i,l.maxPoint),t.push(l),r.push(e.mapPos(a));else if(c===!0){let{mapped:h,pos:u}=l.map(a,e);h&&(i=Math.max(i,h.maxPoint),t.push(h),r.push(u))}}let o=this.nextLayer.map(e);return t.length==0?o:new ae(r,t,o||ae.empty,i)}between(e,t,r){if(!this.isEmpty){for(let i=0;i<this.chunk.length;i++){let o=this.chunkPos[i],s=this.chunk[i];if(t>=o&&e<=o+s.length&&s.between(o,e-o,t-o,r)===!1)return}this.nextLayer.between(e,t,r)}}iter(e=0){return An.from([this]).goto(e)}get isEmpty(){return this.nextLayer==this}static iter(e,t=0){return An.from(e).goto(t)}static compare(e,t,r,i,o=-1){let s=e.filter(u=>u.maxPoint>0||!u.isEmpty&&u.maxPoint>=o),a=t.filter(u=>u.maxPoint>0||!u.isEmpty&&u.maxPoint>=o),l=ms(s,a,r),c=new un(s,l,o),h=new un(a,l,o);r.iterGaps((u,f,p)=>bs(c,u,h,f,p,i)),r.empty&&r.length==0&&bs(c,0,h,0,0,i)}static eq(e,t,r=0,i){i==null&&(i=999999999);let o=e.filter(h=>!h.isEmpty&&t.indexOf(h)<0),s=t.filter(h=>!h.isEmpty&&e.indexOf(h)<0);if(o.length!=s.length)return!1;if(!o.length)return!0;let a=ms(o,s),l=new un(o,a,0).goto(r),c=new un(s,a,0).goto(r);for(;;){if(l.to!=c.to||!xi(l.active,c.active)||l.point&&(!c.point||!l.point.eq(c.point)))return!1;if(l.to>i)return!0;l.next(),c.next()}}static spans(e,t,r,i,o=-1){let s=new un(e,null,o).goto(t),a=t,l=s.openStart;for(;;){let c=Math.min(s.to,r);if(s.point){let h=s.activeForPoint(s.to),u=s.pointFrom<t?h.length+1:s.point.startSide<0?h.length:Math.min(h.length,l);i.point(a,c,s.point,h,u,s.pointRank),l=Math.min(s.openEnd(c),h.length)}else c>a&&(i.span(a,c,s.active,l),l=s.openEnd(c));if(s.to>r)return l+(s.point&&s.to>r?1:0);a=s.to,s.next()}}static of(e,t=!1){let r=new ur;for(let i of e instanceof Mn?[e]:t?mm(e):e)r.add(i.from,i.to,i.value);return r.finish()}static join(e){if(!e.length)return ae.empty;let t=e[e.length-1];for(let r=e.length-2;r>=0;r--)for(let i=e[r];i!=ae.empty;i=i.nextLayer)t=new ae(i.chunkPos,i.chunk,t,Math.max(i.maxPoint,t.maxPoint));return t}}ae.empty=new ae([],[],null,-1);function mm(n){if(n.length>1)for(let e=n[0],t=1;t<n.length;t++){let r=n[t];if(bi(e,r)>0)return n.slice().sort(bi);e=r}return n}ae.empty.nextLayer=ae.empty;class ur{finishChunk(e){this.chunks.push(new Mo(this.from,this.to,this.value,this.maxPoint)),this.chunkPos.push(this.chunkStart),this.chunkStart=-1,this.setMaxPoint=Math.max(this.setMaxPoint,this.maxPoint),this.maxPoint=-1,e&&(this.from=[],this.to=[],this.value=[])}constructor(){this.chunks=[],this.chunkPos=[],this.chunkStart=-1,this.last=null,this.lastFrom=-1e9,this.lastTo=-1e9,this.from=[],this.to=[],this.value=[],this.maxPoint=-1,this.setMaxPoint=-1,this.nextLayer=null}add(e,t,r){this.addInner(e,t,r)||(this.nextLayer||(this.nextLayer=new ur)).add(e,t,r)}addInner(e,t,r){let i=e-this.lastTo||r.startSide-this.last.endSide;if(i<=0&&(e-this.lastFrom||r.startSide-this.last.startSide)<0)throw new Error("Ranges must be added sorted by `from` position and `startSide`");return i<0?!1:(this.from.length==250&&this.finishChunk(!0),this.chunkStart<0&&(this.chunkStart=e),this.from.push(e-this.chunkStart),this.to.push(t-this.chunkStart),this.last=r,this.lastFrom=e,this.lastTo=t,this.value.push(r),r.point&&(this.maxPoint=Math.max(this.maxPoint,t-e)),!0)}addChunk(e,t){if((e-this.lastTo||t.value[0].startSide-this.last.endSide)<0)return!1;this.from.length&&this.finishChunk(!0),this.setMaxPoint=Math.max(this.setMaxPoint,t.maxPoint),this.chunks.push(t),this.chunkPos.push(e);let r=t.value.length-1;return this.last=t.value[r],this.lastFrom=t.from[r]+e,this.lastTo=t.to[r]+e,!0}finish(){return this.finishInner(ae.empty)}finishInner(e){if(this.from.length&&this.finishChunk(!1),this.chunks.length==0)return e;let t=ae.create(this.chunkPos,this.chunks,this.nextLayer?this.nextLayer.finishInner(e):e,this.setMaxPoint);return this.from=null,t}}function ms(n,e,t){let r=new Map;for(let o of n)for(let s=0;s<o.chunk.length;s++)o.chunk[s].maxPoint<=0&&r.set(o.chunk[s],o.chunkPos[s]);let i=new Set;for(let o of e)for(let s=0;s<o.chunk.length;s++){let a=r.get(o.chunk[s]);a!=null&&(t?t.mapPos(a):a)==o.chunkPos[s]&&!(t!=null&&t.touchesRange(a,a+o.chunk[s].length))&&i.add(o.chunk[s])}return i}class _l{constructor(e,t,r,i=0){this.layer=e,this.skip=t,this.minPoint=r,this.rank=i}get startSide(){return this.value?this.value.startSide:0}get endSide(){return this.value?this.value.endSide:0}goto(e,t=-1e9){return this.chunkIndex=this.rangeIndex=0,this.gotoInner(e,t,!1),this}gotoInner(e,t,r){for(;this.chunkIndex<this.layer.chunk.length;){let i=this.layer.chunk[this.chunkIndex];if(!(this.skip&&this.skip.has(i)||this.layer.chunkEnd(this.chunkIndex)<e||i.maxPoint<this.minPoint))break;this.chunkIndex++,r=!1}if(this.chunkIndex<this.layer.chunk.length){let i=this.layer.chunk[this.chunkIndex].findIndex(e-this.layer.chunkPos[this.chunkIndex],t,!0);(!r||this.rangeIndex<i)&&this.setRangeIndex(i)}this.next()}forward(e,t){(this.to-e||this.endSide-t)<0&&this.gotoInner(e,t,!0)}next(){for(;;)if(this.chunkIndex==this.layer.chunk.length){this.from=this.to=1e9,this.value=null;break}else{let e=this.layer.chunkPos[this.chunkIndex],t=this.layer.chunk[this.chunkIndex],r=e+t.from[this.rangeIndex];if(this.from=r,this.to=e+t.to[this.rangeIndex],this.value=t.value[this.rangeIndex],this.setRangeIndex(this.rangeIndex+1),this.minPoint<0||this.value.point&&this.to-this.from>=this.minPoint)break}}setRangeIndex(e){if(e==this.layer.chunk[this.chunkIndex].value.length){if(this.chunkIndex++,this.skip)for(;this.chunkIndex<this.layer.chunk.length&&this.skip.has(this.layer.chunk[this.chunkIndex]);)this.chunkIndex++;this.rangeIndex=0}else this.rangeIndex=e}nextChunk(){this.chunkIndex++,this.rangeIndex=0,this.next()}compare(e){return this.from-e.from||this.startSide-e.startSide||this.rank-e.rank||this.to-e.to||this.endSide-e.endSide}}class An{constructor(e){this.heap=e}static from(e,t=null,r=-1){let i=[];for(let o=0;o<e.length;o++)for(let s=e[o];!s.isEmpty;s=s.nextLayer)s.maxPoint>=r&&i.push(new _l(s,t,r,o));return i.length==1?i[0]:new An(i)}get startSide(){return this.value?this.value.startSide:0}goto(e,t=-1e9){for(let r of this.heap)r.goto(e,t);for(let r=this.heap.length>>1;r>=0;r--)Vr(this.heap,r);return this.next(),this}forward(e,t){for(let r of this.heap)r.forward(e,t);for(let r=this.heap.length>>1;r>=0;r--)Vr(this.heap,r);(this.to-e||this.value.endSide-t)<0&&this.next()}next(){if(this.heap.length==0)this.from=this.to=1e9,this.value=null,this.rank=-1;else{let e=this.heap[0];this.from=e.from,this.to=e.to,this.value=e.value,this.rank=e.rank,e.value&&e.next(),Vr(this.heap,0)}}}function Vr(n,e){for(let t=n[e];;){let r=(e<<1)+1;if(r>=n.length)break;let i=n[r];if(r+1<n.length&&i.compare(n[r+1])>=0&&(i=n[r+1],r++),t.compare(i)<0)break;n[r]=t,n[e]=i,e=r}}class un{constructor(e,t,r){this.minPoint=r,this.active=[],this.activeTo=[],this.activeRank=[],this.minActive=-1,this.point=null,this.pointFrom=0,this.pointRank=0,this.to=-1e9,this.endSide=0,this.openStart=-1,this.cursor=An.from(e,t,r)}goto(e,t=-1e9){return this.cursor.goto(e,t),this.active.length=this.activeTo.length=this.activeRank.length=0,this.minActive=-1,this.to=e,this.endSide=t,this.openStart=-1,this.next(),this}forward(e,t){for(;this.minActive>-1&&(this.activeTo[this.minActive]-e||this.active[this.minActive].endSide-t)<0;)this.removeActive(this.minActive);this.cursor.forward(e,t)}removeActive(e){Kn(this.active,e),Kn(this.activeTo,e),Kn(this.activeRank,e),this.minActive=xs(this.active,this.activeTo)}addActive(e){let t=0,{value:r,to:i,rank:o}=this.cursor;for(;t<this.activeRank.length&&(o-this.activeRank[t]||i-this.activeTo[t])>0;)t++;Un(this.active,t,r),Un(this.activeTo,t,i),Un(this.activeRank,t,o),e&&Un(e,t,this.cursor.from),this.minActive=xs(this.active,this.activeTo)}next(){let e=this.to,t=this.point;this.point=null;let r=this.openStart<0?[]:null;for(;;){let i=this.minActive;if(i>-1&&(this.activeTo[i]-this.cursor.from||this.active[i].endSide-this.cursor.startSide)<0){if(this.activeTo[i]>e){this.to=this.activeTo[i],this.endSide=this.active[i].endSide;break}this.removeActive(i),r&&Kn(r,i)}else if(this.cursor.value)if(this.cursor.from>e){this.to=this.cursor.from,this.endSide=this.cursor.startSide;break}else{let o=this.cursor.value;if(!o.point)this.addActive(r),this.cursor.next();else if(t&&this.cursor.to==this.to&&this.cursor.from<this.cursor.to)this.cursor.next();else{this.point=o,this.pointFrom=this.cursor.from,this.pointRank=this.cursor.rank,this.to=this.cursor.to,this.endSide=o.endSide,this.cursor.next(),this.forward(this.to,this.endSide);break}}else{this.to=this.endSide=1e9;break}}if(r){this.openStart=0;for(let i=r.length-1;i>=0&&r[i]<e;i--)this.openStart++}}activeForPoint(e){if(!this.active.length)return this.active;let t=[];for(let r=this.active.length-1;r>=0&&!(this.activeRank[r]<this.pointRank);r--)(this.activeTo[r]>e||this.activeTo[r]==e&&this.active[r].endSide>=this.point.endSide)&&t.push(this.active[r]);return t.reverse()}openEnd(e){let t=0;for(let r=this.activeTo.length-1;r>=0&&this.activeTo[r]>e;r--)t++;return t}}function bs(n,e,t,r,i,o){n.goto(e),t.goto(r);let s=r+i,a=r,l=r-e;for(;;){let c=n.to+l-t.to,h=c||n.endSide-t.endSide,u=h<0?n.to+l:t.to,f=Math.min(u,s);if(n.point||t.point?n.point&&t.point&&(n.point==t.point||n.point.eq(t.point))&&xi(n.activeForPoint(n.to),t.activeForPoint(t.to))||o.comparePoint(a,f,n.point,t.point):f>a&&!xi(n.active,t.active)&&o.compareRange(a,f,n.active,t.active),u>s)break;(c||n.openEnd!=t.openEnd)&&o.boundChange&&o.boundChange(u),a=u,h<=0&&n.next(),h>=0&&t.next()}}function xi(n,e){if(n.length!=e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!=e[t]&&!n[t].eq(e[t]))return!1;return!0}function Kn(n,e){for(let t=e,r=n.length-1;t<r;t++)n[t]=n[t+1];n.pop()}function Un(n,e,t){for(let r=n.length-1;r>=e;r--)n[r+1]=n[r];n[e]=t}function xs(n,e){let t=-1,r=1e9;for(let i=0;i<e.length;i++)(e[i]-r||n[i].endSide-n[t].endSide)<0&&(t=i,r=e[i]);return t}function bm(n,e,t,r){for(let i=0,o=0;;){if(o>=e)return i;if(i==n.length)break;o+=n.charCodeAt(i)==9?t-o%t:1,i=lt(n,i)}return n.length}const vi="ͼ",vs=typeof Symbol>"u"?"__"+vi:Symbol.for(vi),wi=typeof Symbol>"u"?"__styleSet"+Math.floor(Math.random()*1e8):Symbol("styleSet"),ws=typeof globalThis<"u"?globalThis:typeof window<"u"?window:{};class Qt{constructor(e,t){this.rules=[];let{finish:r}=t||{};function i(s){return/^@/.test(s)?[s]:s.split(/,\s*/)}function o(s,a,l,c){let h=[],u=/^@(\w+)\b/.exec(s[0]),f=u&&u[1]=="keyframes";if(u&&a==null)return l.push(s[0]+";");for(let p in a){let g=a[p];if(/&/.test(p))o(p.split(/,\s*/).map(b=>s.map(x=>b.replace(/&/,x))).reduce((b,x)=>b.concat(x)),g,l);else if(g&&typeof g=="object"){if(!u)throw new RangeError("The value of a property ("+p+") should be a primitive value.");o(i(p),g,h,f)}else g!=null&&h.push(p.replace(/_.*/,"").replace(/[A-Z]/g,b=>"-"+b.toLowerCase())+": "+g+";")}(h.length||f)&&l.push((r&&!u&&!c?s.map(r):s).join(", ")+" {"+h.join(" ")+"}")}for(let s in e)o(i(s),e[s],this.rules)}getRules(){return this.rules.join(`
`)}static newName(){let e=ws[vs]||1;return ws[vs]=e+1,vi+e.toString(36)}static mount(e,t,r){let i=e[wi],o=r&&r.nonce;i?o&&i.setNonce(o):i=new xm(e,o),i.mount(Array.isArray(t)?t:[t],e)}}let ys=new Map;class xm{constructor(e,t){let r=e.ownerDocument||e,i=r.defaultView;if(!e.head&&e.adoptedStyleSheets&&i.CSSStyleSheet){let o=ys.get(r);if(o)return e[wi]=o;this.sheet=new i.CSSStyleSheet,ys.set(r,this)}else this.styleTag=r.createElement("style"),t&&this.styleTag.setAttribute("nonce",t);this.modules=[],e[wi]=this}mount(e,t){let r=this.sheet,i=0,o=0;for(let s=0;s<e.length;s++){let a=e[s],l=this.modules.indexOf(a);if(l<o&&l>-1&&(this.modules.splice(l,1),o--,l=-1),l==-1){if(this.modules.splice(o++,0,a),r)for(let c=0;c<a.rules.length;c++)r.insertRule(a.rules[c],i++)}else{for(;o<l;)i+=this.modules[o++].rules.length;i+=a.rules.length,o++}}if(r)t.adoptedStyleSheets.indexOf(this.sheet)<0&&(t.adoptedStyleSheets=[this.sheet,...t.adoptedStyleSheets]);else{let s="";for(let l=0;l<this.modules.length;l++)s+=this.modules[l].getRules()+`
`;this.styleTag.textContent=s;let a=t.head||t;this.styleTag.parentNode!=a&&a.insertBefore(this.styleTag,a.firstChild)}}setNonce(e){this.styleTag&&this.styleTag.getAttribute("nonce")!=e&&this.styleTag.setAttribute("nonce",e)}}var Jt={8:"Backspace",9:"Tab",10:"Enter",12:"NumLock",13:"Enter",16:"Shift",17:"Control",18:"Alt",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",44:"PrintScreen",45:"Insert",46:"Delete",59:";",61:"=",91:"Meta",92:"Meta",106:"*",107:"+",108:",",109:"-",110:".",111:"/",144:"NumLock",145:"ScrollLock",160:"Shift",161:"Shift",162:"Control",163:"Control",164:"Alt",165:"Alt",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},yi={48:")",49:"!",50:"@",51:"#",52:"$",53:"%",54:"^",55:"&",56:"*",57:"(",59:":",61:"+",173:"_",186:":",187:"+",188:"<",189:"_",190:">",191:"?",192:"~",219:"{",220:"|",221:"}",222:'"'};for(var ye=0;ye<10;ye++)Jt[48+ye]=Jt[96+ye]=String(ye);for(var ye=1;ye<=24;ye++)Jt[ye+111]="F"+ye;for(var ye=65;ye<=90;ye++)Jt[ye]=String.fromCharCode(ye+32),yi[ye]=String.fromCharCode(ye);for(var Br in Jt)yi.hasOwnProperty(Br)||(yi[Br]=Jt[Br]);function jn(n){let e;return n.nodeType==11?e=n.getSelection?n:n.ownerDocument:e=n,e.getSelection()}function $i(n,e){return e?n==e||n.contains(e.nodeType!=1?e.parentNode:e):!1}function ir(n,e){if(!e.anchorNode)return!1;try{return $i(n,e.anchorNode)}catch{return!1}}function Rn(n){return n.nodeType==3?Ot(n,0,n.nodeValue.length).getClientRects():n.nodeType==1?n.getClientRects():[]}function yn(n,e,t,r){return t?$s(n,e,t,r,-1)||$s(n,e,t,r,1):!1}function Tt(n){for(var e=0;;e++)if(n=n.previousSibling,!n)return e}function fr(n){return n.nodeType==1&&/^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(n.nodeName)}function $s(n,e,t,r,i){for(;;){if(n==t&&e==r)return!0;if(e==(i<0?0:rt(n))){if(n.nodeName=="DIV")return!1;let o=n.parentNode;if(!o||o.nodeType!=1)return!1;e=Tt(n)+(i<0?0:1),n=o}else if(n.nodeType==1){if(n=n.childNodes[e+(i<0?-1:0)],n.nodeType==1&&n.contentEditable=="false")return!1;e=i<0?rt(n):0}else return!1}}function rt(n){return n.nodeType==3?n.nodeValue.length:n.childNodes.length}function Ar(n,e){let t=e?n.left:n.right;return{left:t,right:t,top:n.top,bottom:n.bottom}}function vm(n){let e=n.visualViewport;return e?{left:0,right:e.width,top:0,bottom:e.height}:{left:0,right:n.innerWidth,top:0,bottom:n.innerHeight}}function Zl(n,e){let t=e.width/n.offsetWidth,r=e.height/n.offsetHeight;return(t>.995&&t<1.005||!isFinite(t)||Math.abs(e.width-n.offsetWidth)<1)&&(t=1),(r>.995&&r<1.005||!isFinite(r)||Math.abs(e.height-n.offsetHeight)<1)&&(r=1),{scaleX:t,scaleY:r}}function wm(n,e,t,r,i,o,s,a){let l=n.ownerDocument,c=l.defaultView||window;for(let h=n,u=!1;h&&!u;)if(h.nodeType==1){let f,p=h==l.body,g=1,b=1;if(p)f=vm(c);else{if(/^(fixed|sticky)$/.test(getComputedStyle(h).position)&&(u=!0),h.scrollHeight<=h.clientHeight&&h.scrollWidth<=h.clientWidth){h=h.assignedSlot||h.parentNode;continue}let w=h.getBoundingClientRect();({scaleX:g,scaleY:b}=Zl(h,w)),f={left:w.left,right:w.left+h.clientWidth*g,top:w.top,bottom:w.top+h.clientHeight*b}}let x=0,v=0;if(i=="nearest")e.top<f.top?(v=e.top-(f.top+s),t>0&&e.bottom>f.bottom+v&&(v=e.bottom-f.bottom+s)):e.bottom>f.bottom&&(v=e.bottom-f.bottom+s,t<0&&e.top-v<f.top&&(v=e.top-(f.top+s)));else{let w=e.bottom-e.top,y=f.bottom-f.top;v=(i=="center"&&w<=y?e.top+w/2-y/2:i=="start"||i=="center"&&t<0?e.top-s:e.bottom-y+s)-f.top}if(r=="nearest"?e.left<f.left?(x=e.left-(f.left+o),t>0&&e.right>f.right+x&&(x=e.right-f.right+o)):e.right>f.right&&(x=e.right-f.right+o,t<0&&e.left<f.left+x&&(x=e.left-(f.left+o))):x=(r=="center"?e.left+(e.right-e.left)/2-(f.right-f.left)/2:r=="start"==a?e.left-o:e.right-(f.right-f.left)+o)-f.left,x||v)if(p)c.scrollBy(x,v);else{let w=0,y=0;if(v){let C=h.scrollTop;h.scrollTop+=v/b,y=(h.scrollTop-C)*b}if(x){let C=h.scrollLeft;h.scrollLeft+=x/g,w=(h.scrollLeft-C)*g}e={left:e.left-w,top:e.top-y,right:e.right-w,bottom:e.bottom-y},w&&Math.abs(w-x)<1&&(r="nearest"),y&&Math.abs(y-v)<1&&(i="nearest")}if(p)break;(e.top<f.top||e.bottom>f.bottom||e.left<f.left||e.right>f.right)&&(e={left:Math.max(e.left,f.left),right:Math.min(e.right,f.right),top:Math.max(e.top,f.top),bottom:Math.min(e.bottom,f.bottom)}),h=h.assignedSlot||h.parentNode}else if(h.nodeType==11)h=h.host;else break}function ym(n){let e=n.ownerDocument,t,r;for(let i=n.parentNode;i&&!(i==e.body||t&&r);)if(i.nodeType==1)!r&&i.scrollHeight>i.clientHeight&&(r=i),!t&&i.scrollWidth>i.clientWidth&&(t=i),i=i.assignedSlot||i.parentNode;else if(i.nodeType==11)i=i.host;else break;return{x:t,y:r}}class $m{constructor(){this.anchorNode=null,this.anchorOffset=0,this.focusNode=null,this.focusOffset=0}eq(e){return this.anchorNode==e.anchorNode&&this.anchorOffset==e.anchorOffset&&this.focusNode==e.focusNode&&this.focusOffset==e.focusOffset}setRange(e){let{anchorNode:t,focusNode:r}=e;this.set(t,Math.min(e.anchorOffset,t?rt(t):0),r,Math.min(e.focusOffset,r?rt(r):0))}set(e,t,r,i){this.anchorNode=e,this.anchorOffset=t,this.focusNode=r,this.focusOffset=i}}let Vt=null;function eh(n){if(n.setActive)return n.setActive();if(Vt)return n.focus(Vt);let e=[];for(let t=n;t&&(e.push(t,t.scrollTop,t.scrollLeft),t!=t.ownerDocument);t=t.parentNode);if(n.focus(Vt==null?{get preventScroll(){return Vt={preventScroll:!0},!0}}:void 0),!Vt){Vt=!1;for(let t=0;t<e.length;){let r=e[t++],i=e[t++],o=e[t++];r.scrollTop!=i&&(r.scrollTop=i),r.scrollLeft!=o&&(r.scrollLeft=o)}}}let Cs;function Ot(n,e,t=e){let r=Cs||(Cs=document.createRange());return r.setEnd(n,t),r.setStart(n,e),r}function Ht(n,e,t,r){let i={key:e,code:e,keyCode:t,which:t,cancelable:!0};r&&({altKey:i.altKey,ctrlKey:i.ctrlKey,shiftKey:i.shiftKey,metaKey:i.metaKey}=r);let o=new KeyboardEvent("keydown",i);o.synthetic=!0,n.dispatchEvent(o);let s=new KeyboardEvent("keyup",i);return s.synthetic=!0,n.dispatchEvent(s),o.defaultPrevented||s.defaultPrevented}function Cm(n){for(;n;){if(n&&(n.nodeType==9||n.nodeType==11&&n.host))return n;n=n.assignedSlot||n.parentNode}return null}function th(n){for(;n.attributes.length;)n.removeAttributeNode(n.attributes[0])}function Sm(n,e){let t=e.focusNode,r=e.focusOffset;if(!t||e.anchorNode!=t||e.anchorOffset!=r)return!1;for(r=Math.min(r,rt(t));;)if(r){if(t.nodeType!=1)return!1;let i=t.childNodes[r-1];i.contentEditable=="false"?r--:(t=i,r=rt(t))}else{if(t==n)return!0;r=Tt(t),t=t.parentNode}}function nh(n){return n.scrollTop>Math.max(1,n.scrollHeight-n.clientHeight-4)}function rh(n,e){for(let t=n,r=e;;){if(t.nodeType==3&&r>0)return{node:t,offset:r};if(t.nodeType==1&&r>0){if(t.contentEditable=="false")return null;t=t.childNodes[r-1],r=rt(t)}else if(t.parentNode&&!fr(t))r=Tt(t),t=t.parentNode;else return null}}function ih(n,e){for(let t=n,r=e;;){if(t.nodeType==3&&r<t.nodeValue.length)return{node:t,offset:r};if(t.nodeType==1&&r<t.childNodes.length){if(t.contentEditable=="false")return null;t=t.childNodes[r],r=0}else if(t.parentNode&&!fr(t))r=Tt(t)+1,t=t.parentNode;else return null}}class ke{constructor(e,t,r=!0){this.node=e,this.offset=t,this.precise=r}static before(e,t){return new ke(e.parentNode,Tt(e),t)}static after(e,t){return new ke(e.parentNode,Tt(e)+1,t)}}const Ao=[];class ie{constructor(){this.parent=null,this.dom=null,this.flags=2}get overrideDOMText(){return null}get posAtStart(){return this.parent?this.parent.posBefore(this):0}get posAtEnd(){return this.posAtStart+this.length}posBefore(e){let t=this.posAtStart;for(let r of this.children){if(r==e)return t;t+=r.length+r.breakAfter}throw new RangeError("Invalid child in posBefore")}posAfter(e){return this.posBefore(e)+e.length}sync(e,t){if(this.flags&2){let r=this.dom,i=null,o;for(let s of this.children){if(s.flags&7){if(!s.dom&&(o=i?i.nextSibling:r.firstChild)){let a=ie.get(o);(!a||!a.parent&&a.canReuseDOM(s))&&s.reuseDOM(o)}s.sync(e,t),s.flags&=-8}if(o=i?i.nextSibling:r.firstChild,t&&!t.written&&t.node==r&&o!=s.dom&&(t.written=!0),s.dom.parentNode==r)for(;o&&o!=s.dom;)o=Ss(o);else r.insertBefore(s.dom,o);i=s.dom}for(o=i?i.nextSibling:r.firstChild,o&&t&&t.node==r&&(t.written=!0);o;)o=Ss(o)}else if(this.flags&1)for(let r of this.children)r.flags&7&&(r.sync(e,t),r.flags&=-8)}reuseDOM(e){}localPosFromDOM(e,t){let r;if(e==this.dom)r=this.dom.childNodes[t];else{let i=rt(e)==0?0:t==0?-1:1;for(;;){let o=e.parentNode;if(o==this.dom)break;i==0&&o.firstChild!=o.lastChild&&(e==o.firstChild?i=-1:i=1),e=o}i<0?r=e:r=e.nextSibling}if(r==this.dom.firstChild)return 0;for(;r&&!ie.get(r);)r=r.nextSibling;if(!r)return this.length;for(let i=0,o=0;;i++){let s=this.children[i];if(s.dom==r)return o;o+=s.length+s.breakAfter}}domBoundsAround(e,t,r=0){let i=-1,o=-1,s=-1,a=-1;for(let l=0,c=r,h=r;l<this.children.length;l++){let u=this.children[l],f=c+u.length;if(c<e&&f>t)return u.domBoundsAround(e,t,c);if(f>=e&&i==-1&&(i=l,o=c),c>t&&u.dom.parentNode==this.dom){s=l,a=h;break}h=f,c=f+u.breakAfter}return{from:o,to:a<0?r+this.length:a,startDOM:(i?this.children[i-1].dom.nextSibling:null)||this.dom.firstChild,endDOM:s<this.children.length&&s>=0?this.children[s].dom:null}}markDirty(e=!1){this.flags|=2,this.markParentsDirty(e)}markParentsDirty(e){for(let t=this.parent;t;t=t.parent){if(e&&(t.flags|=2),t.flags&1)return;t.flags|=1,e=!1}}setParent(e){this.parent!=e&&(this.parent=e,this.flags&7&&this.markParentsDirty(!0))}setDOM(e){this.dom!=e&&(this.dom&&(this.dom.cmView=null),this.dom=e,e.cmView=this)}get rootView(){for(let e=this;;){let t=e.parent;if(!t)return e;e=t}}replaceChildren(e,t,r=Ao){this.markDirty();for(let i=e;i<t;i++){let o=this.children[i];o.parent==this&&r.indexOf(o)<0&&o.destroy()}r.length<250?this.children.splice(e,t-e,...r):this.children=[].concat(this.children.slice(0,e),r,this.children.slice(t));for(let i=0;i<r.length;i++)r[i].setParent(this)}ignoreMutation(e){return!1}ignoreEvent(e){return!1}childCursor(e=this.length){return new oh(this.children,e,this.children.length)}childPos(e,t=1){return this.childCursor().findPos(e,t)}toString(){let e=this.constructor.name.replace("View","");return e+(this.children.length?"("+this.children.join()+")":this.length?"["+(e=="Text"?this.text:this.length)+"]":"")+(this.breakAfter?"#":"")}static get(e){return e.cmView}get isEditable(){return!0}get isWidget(){return!1}get isHidden(){return!1}merge(e,t,r,i,o,s){return!1}become(e){return!1}canReuseDOM(e){return e.constructor==this.constructor&&!((this.flags|e.flags)&8)}getSide(){return 0}destroy(){for(let e of this.children)e.parent==this&&e.destroy();this.parent=null}}ie.prototype.breakAfter=0;function Ss(n){let e=n.nextSibling;return n.parentNode.removeChild(n),e}class oh{constructor(e,t,r){this.children=e,this.pos=t,this.i=r,this.off=0}findPos(e,t=1){for(;;){if(e>this.pos||e==this.pos&&(t>0||this.i==0||this.children[this.i-1].breakAfter))return this.off=e-this.pos,this;let r=this.children[--this.i];this.pos-=r.length+r.breakAfter}}}function sh(n,e,t,r,i,o,s,a,l){let{children:c}=n,h=c.length?c[e]:null,u=o.length?o[o.length-1]:null,f=u?u.breakAfter:s;if(!(e==r&&h&&!s&&!f&&o.length<2&&h.merge(t,i,o.length?u:null,t==0,a,l))){if(r<c.length){let p=c[r];p&&(i<p.length||p.breakAfter&&u!=null&&u.breakAfter)?(e==r&&(p=p.split(i),i=0),!f&&u&&p.merge(0,i,u,!0,0,l)?o[o.length-1]=p:((i||p.children.length&&!p.children[0].length)&&p.merge(0,i,null,!1,0,l),o.push(p))):p!=null&&p.breakAfter&&(u?u.breakAfter=1:s=1),r++}for(h&&(h.breakAfter=s,t>0&&(!s&&o.length&&h.merge(t,h.length,o[0],!1,a,0)?h.breakAfter=o.shift().breakAfter:(t<h.length||h.children.length&&h.children[h.children.length-1].length==0)&&h.merge(t,h.length,null,!1,a,0),e++));e<r&&o.length;)if(c[r-1].become(o[o.length-1]))r--,o.pop(),l=o.length?0:a;else if(c[e].become(o[0]))e++,o.shift(),a=o.length?0:l;else break;!o.length&&e&&r<c.length&&!c[e-1].breakAfter&&c[r].merge(0,0,c[e-1],!1,a,l)&&e--,(e<r||o.length)&&n.replaceChildren(e,r,o)}}function ah(n,e,t,r,i,o){let s=n.childCursor(),{i:a,off:l}=s.findPos(t,1),{i:c,off:h}=s.findPos(e,-1),u=e-t;for(let f of r)u+=f.length;n.length+=u,sh(n,c,h,a,l,r,0,i,o)}let We=typeof navigator<"u"?navigator:{userAgent:"",vendor:"",platform:""},Ci=typeof document<"u"?document:{documentElement:{style:{}}};const Si=/Edge\/(\d+)/.exec(We.userAgent),lh=/MSIE \d/.test(We.userAgent),ki=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(We.userAgent),jr=!!(lh||ki||Si),ks=!jr&&/gecko\/(\d+)/i.test(We.userAgent),Nr=!jr&&/Chrome\/(\d+)/.exec(We.userAgent),km="webkitFontSmoothing"in Ci.documentElement.style,hh=!jr&&/Apple Computer/.test(We.vendor),Ms=hh&&(/Mobile\/\w+/.test(We.userAgent)||We.maxTouchPoints>2);var D={mac:Ms||/Mac/.test(We.platform),ie:jr,ie_version:lh?Ci.documentMode||6:ki?+ki[1]:Si?+Si[1]:0,gecko:ks,gecko_version:ks?+(/Firefox\/(\d+)/.exec(We.userAgent)||[0,0])[1]:0,chrome:!!Nr,chrome_version:Nr?+Nr[1]:0,ios:Ms,android:/Android\b/.test(We.userAgent),safari:hh,webkit_version:km?+(/\bAppleWebKit\/(\d+)/.exec(We.userAgent)||[0,0])[1]:0,tabSize:Ci.documentElement.style.tabSize!=null?"tab-size":"-moz-tab-size"};const Mm=256;class Ye extends ie{constructor(e){super(),this.text=e}get length(){return this.text.length}createDOM(e){this.setDOM(e||document.createTextNode(this.text))}sync(e,t){this.dom||this.createDOM(),this.dom.nodeValue!=this.text&&(t&&t.node==this.dom&&(t.written=!0),this.dom.nodeValue=this.text)}reuseDOM(e){e.nodeType==3&&this.createDOM(e)}merge(e,t,r){return this.flags&8||r&&(!(r instanceof Ye)||this.length-(t-e)+r.length>Mm||r.flags&8)?!1:(this.text=this.text.slice(0,e)+(r?r.text:"")+this.text.slice(t),this.markDirty(),!0)}split(e){let t=new Ye(this.text.slice(e));return this.text=this.text.slice(0,e),this.markDirty(),t.flags|=this.flags&8,t}localPosFromDOM(e,t){return e==this.dom?t:t?this.text.length:0}domAtPos(e){return new ke(this.dom,e)}domBoundsAround(e,t,r){return{from:r,to:r+this.length,startDOM:this.dom,endDOM:this.dom.nextSibling}}coordsAt(e,t){return Am(this.dom,e,t)}}class ft extends ie{constructor(e,t=[],r=0){super(),this.mark=e,this.children=t,this.length=r;for(let i of t)i.setParent(this)}setAttrs(e){if(th(e),this.mark.class&&(e.className=this.mark.class),this.mark.attrs)for(let t in this.mark.attrs)e.setAttribute(t,this.mark.attrs[t]);return e}canReuseDOM(e){return super.canReuseDOM(e)&&!((this.flags|e.flags)&8)}reuseDOM(e){e.nodeName==this.mark.tagName.toUpperCase()&&(this.setDOM(e),this.flags|=6)}sync(e,t){this.dom?this.flags&4&&this.setAttrs(this.dom):this.setDOM(this.setAttrs(document.createElement(this.mark.tagName))),super.sync(e,t)}merge(e,t,r,i,o,s){return r&&(!(r instanceof ft&&r.mark.eq(this.mark))||e&&o<=0||t<this.length&&s<=0)?!1:(ah(this,e,t,r?r.children.slice():[],o-1,s-1),this.markDirty(),!0)}split(e){let t=[],r=0,i=-1,o=0;for(let a of this.children){let l=r+a.length;l>e&&t.push(r<e?a.split(e-r):a),i<0&&r>=e&&(i=o),r=l,o++}let s=this.length-e;return this.length=e,i>-1&&(this.children.length=i,this.markDirty()),new ft(this.mark,t,s)}domAtPos(e){return ch(this,e)}coordsAt(e,t){return uh(this,e,t)}}function Am(n,e,t){let r=n.nodeValue.length;e>r&&(e=r);let i=e,o=e,s=0;e==0&&t<0||e==r&&t>=0?D.chrome||D.gecko||(e?(i--,s=1):o<r&&(o++,s=-1)):t<0?i--:o<r&&o++;let a=Ot(n,i,o).getClientRects();if(!a.length)return null;let l=a[(s?s<0:t>=0)?0:a.length-1];return D.safari&&!s&&l.width==0&&(l=Array.prototype.find.call(a,c=>c.width)||l),s?Ar(l,s<0):l||null}class Mt extends ie{static create(e,t,r){return new Mt(e,t,r)}constructor(e,t,r){super(),this.widget=e,this.length=t,this.side=r,this.prevWidget=null}split(e){let t=Mt.create(this.widget,this.length-e,this.side);return this.length-=e,t}sync(e){(!this.dom||!this.widget.updateDOM(this.dom,e))&&(this.dom&&this.prevWidget&&this.prevWidget.destroy(this.dom),this.prevWidget=null,this.setDOM(this.widget.toDOM(e)),this.widget.editable||(this.dom.contentEditable="false"))}getSide(){return this.side}merge(e,t,r,i,o,s){return r&&(!(r instanceof Mt)||!this.widget.compare(r.widget)||e>0&&o<=0||t<this.length&&s<=0)?!1:(this.length=e+(r?r.length:0)+(this.length-t),!0)}become(e){return e instanceof Mt&&e.side==this.side&&this.widget.constructor==e.widget.constructor?(this.widget.compare(e.widget)||this.markDirty(!0),this.dom&&!this.prevWidget&&(this.prevWidget=this.widget),this.widget=e.widget,this.length=e.length,!0):!1}ignoreMutation(){return!0}ignoreEvent(e){return this.widget.ignoreEvent(e)}get overrideDOMText(){if(this.length==0)return Q.empty;let e=this;for(;e.parent;)e=e.parent;let{view:t}=e,r=t&&t.state.doc,i=this.posAtStart;return r?r.slice(i,i+this.length):Q.empty}domAtPos(e){return(this.length?e==0:this.side>0)?ke.before(this.dom):ke.after(this.dom,e==this.length)}domBoundsAround(){return null}coordsAt(e,t){let r=this.widget.coordsAt(this.dom,e,t);if(r)return r;let i=this.dom.getClientRects(),o=null;if(!i.length)return null;let s=this.side?this.side<0:e>0;for(let a=s?i.length-1:0;o=i[a],!(e>0?a==0:a==i.length-1||o.top<o.bottom);a+=s?-1:1);return Ar(o,!s)}get isEditable(){return!1}get isWidget(){return!0}get isHidden(){return this.widget.isHidden}destroy(){super.destroy(),this.dom&&this.widget.destroy(this.dom)}}class Xt extends ie{constructor(e){super(),this.side=e}get length(){return 0}merge(){return!1}become(e){return e instanceof Xt&&e.side==this.side}split(){return new Xt(this.side)}sync(){if(!this.dom){let e=document.createElement("img");e.className="cm-widgetBuffer",e.setAttribute("aria-hidden","true"),this.setDOM(e)}}getSide(){return this.side}domAtPos(e){return this.side>0?ke.before(this.dom):ke.after(this.dom)}localPosFromDOM(){return 0}domBoundsAround(){return null}coordsAt(e){return this.dom.getBoundingClientRect()}get overrideDOMText(){return Q.empty}get isHidden(){return!0}}Ye.prototype.children=Mt.prototype.children=Xt.prototype.children=Ao;function ch(n,e){let t=n.dom,{children:r}=n,i=0;for(let o=0;i<r.length;i++){let s=r[i],a=o+s.length;if(!(a==o&&s.getSide()<=0)){if(e>o&&e<a&&s.dom.parentNode==t)return s.domAtPos(e-o);if(e<=o)break;o=a}}for(let o=i;o>0;o--){let s=r[o-1];if(s.dom.parentNode==t)return s.domAtPos(s.length)}for(let o=i;o<r.length;o++){let s=r[o];if(s.dom.parentNode==t)return s.domAtPos(0)}return new ke(t,0)}function dh(n,e,t){let r,{children:i}=n;t>0&&e instanceof ft&&i.length&&(r=i[i.length-1])instanceof ft&&r.mark.eq(e.mark)?dh(r,e.children[0],t-1):(i.push(e),e.setParent(n)),n.length+=e.length}function uh(n,e,t){let r=null,i=-1,o=null,s=-1;function a(c,h){for(let u=0,f=0;u<c.children.length&&f<=h;u++){let p=c.children[u],g=f+p.length;g>=h&&(p.children.length?a(p,h-f):(!o||o.isHidden&&(t>0||Rm(o,p)))&&(g>h||f==g&&p.getSide()>0)?(o=p,s=h-f):(f<h||f==g&&p.getSide()<0&&!p.isHidden)&&(r=p,i=h-f)),f=g}}a(n,e);let l=(t<0?r:o)||r||o;return l?l.coordsAt(Math.max(0,l==r?i:s),t):jm(n)}function jm(n){let e=n.dom.lastChild;if(!e)return n.dom.getBoundingClientRect();let t=Rn(e);return t[t.length-1]||null}function Rm(n,e){let t=n.coordsAt(0,1),r=e.coordsAt(0,1);return t&&r&&r.top<t.bottom}function Mi(n,e){for(let t in n)t=="class"&&e.class?e.class+=" "+n.class:t=="style"&&e.style?e.style+=";"+n.style:e[t]=n[t];return e}const As=Object.create(null);function pr(n,e,t){if(n==e)return!0;n||(n=As),e||(e=As);let r=Object.keys(n),i=Object.keys(e);if(r.length-(t&&r.indexOf(t)>-1?1:0)!=i.length-(t&&i.indexOf(t)>-1?1:0))return!1;for(let o of r)if(o!=t&&(i.indexOf(o)==-1||n[o]!==e[o]))return!1;return!0}function Ai(n,e,t){let r=!1;if(e)for(let i in e)t&&i in t||(r=!0,i=="style"?n.style.cssText="":n.removeAttribute(i));if(t)for(let i in t)e&&e[i]==t[i]||(r=!0,i=="style"?n.style.cssText=t[i]:n.setAttribute(i,t[i]));return r}function Dm(n){let e=Object.create(null);for(let t=0;t<n.attributes.length;t++){let r=n.attributes[t];e[r.name]=r.value}return e}class jo{eq(e){return!1}updateDOM(e,t){return!1}compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}get estimatedHeight(){return-1}get lineBreaks(){return 0}ignoreEvent(e){return!0}coordsAt(e,t,r){return null}get isHidden(){return!1}get editable(){return!1}destroy(e){}}var nt=function(n){return n[n.Text=0]="Text",n[n.WidgetBefore=1]="WidgetBefore",n[n.WidgetAfter=2]="WidgetAfter",n[n.WidgetRange=3]="WidgetRange",n}(nt||(nt={}));class Re extends Yt{constructor(e,t,r,i){super(),this.startSide=e,this.endSide=t,this.widget=r,this.spec=i}get heightRelevant(){return!1}static mark(e){return new Bn(e)}static widget(e){let t=Math.max(-1e4,Math.min(1e4,e.side||0)),r=!!e.block;return t+=r&&!e.inlineOrder?t>0?3e8:-4e8:t>0?1e8:-1e8,new vt(e,t,t,r,e.widget||null,!1)}static replace(e){let t=!!e.block,r,i;if(e.isBlockGap)r=-5e8,i=4e8;else{let{start:o,end:s}=fh(e,t);r=(o?t?-3e8:-1:5e8)-1,i=(s?t?2e8:1:-6e8)+1}return new vt(e,r,i,t,e.widget||null,!0)}static line(e){return new Nn(e)}static set(e,t=!1){return ae.of(e,t)}hasHeight(){return this.widget?this.widget.estimatedHeight>-1:!1}}Re.none=ae.empty;class Bn extends Re{constructor(e){let{start:t,end:r}=fh(e);super(t?-1:5e8,r?1:-6e8,null,e),this.tagName=e.tagName||"span",this.class=e.class||"",this.attrs=e.attributes||null}eq(e){var t,r;return this==e||e instanceof Bn&&this.tagName==e.tagName&&(this.class||((t=this.attrs)===null||t===void 0?void 0:t.class))==(e.class||((r=e.attrs)===null||r===void 0?void 0:r.class))&&pr(this.attrs,e.attrs,"class")}range(e,t=e){if(e>=t)throw new RangeError("Mark decorations may not be empty");return super.range(e,t)}}Bn.prototype.point=!1;class Nn extends Re{constructor(e){super(-2e8,-2e8,null,e)}eq(e){return e instanceof Nn&&this.spec.class==e.spec.class&&pr(this.spec.attributes,e.spec.attributes)}range(e,t=e){if(t!=e)throw new RangeError("Line decoration ranges must be zero-length");return super.range(e,t)}}Nn.prototype.mapMode=Be.TrackBefore;Nn.prototype.point=!0;class vt extends Re{constructor(e,t,r,i,o,s){super(t,r,o,e),this.block=i,this.isReplace=s,this.mapMode=i?t<=0?Be.TrackBefore:Be.TrackAfter:Be.TrackDel}get type(){return this.startSide!=this.endSide?nt.WidgetRange:this.startSide<=0?nt.WidgetBefore:nt.WidgetAfter}get heightRelevant(){return this.block||!!this.widget&&(this.widget.estimatedHeight>=5||this.widget.lineBreaks>0)}eq(e){return e instanceof vt&&Tm(this.widget,e.widget)&&this.block==e.block&&this.startSide==e.startSide&&this.endSide==e.endSide}range(e,t=e){if(this.isReplace&&(e>t||e==t&&this.startSide>0&&this.endSide<=0))throw new RangeError("Invalid range for replacement decoration");if(!this.isReplace&&t!=e)throw new RangeError("Widget decorations can only have zero-length ranges");return super.range(e,t)}}vt.prototype.point=!0;function fh(n,e=!1){let{inclusiveStart:t,inclusiveEnd:r}=n;return t==null&&(t=n.inclusive),r==null&&(r=n.inclusive),{start:t??e,end:r??e}}function Tm(n,e){return n==e||!!(n&&e&&n.compare(e))}function or(n,e,t,r=0){let i=t.length-1;i>=0&&t[i]+r>=n?t[i]=Math.max(t[i],e):t.push(n,e)}class fe extends ie{constructor(){super(...arguments),this.children=[],this.length=0,this.prevAttrs=void 0,this.attrs=null,this.breakAfter=0}merge(e,t,r,i,o,s){if(r){if(!(r instanceof fe))return!1;this.dom||r.transferDOM(this)}return i&&this.setDeco(r?r.attrs:null),ah(this,e,t,r?r.children.slice():[],o,s),!0}split(e){let t=new fe;if(t.breakAfter=this.breakAfter,this.length==0)return t;let{i:r,off:i}=this.childPos(e);i&&(t.append(this.children[r].split(i),0),this.children[r].merge(i,this.children[r].length,null,!1,0,0),r++);for(let o=r;o<this.children.length;o++)t.append(this.children[o],0);for(;r>0&&this.children[r-1].length==0;)this.children[--r].destroy();return this.children.length=r,this.markDirty(),this.length=e,t}transferDOM(e){this.dom&&(this.markDirty(),e.setDOM(this.dom),e.prevAttrs=this.prevAttrs===void 0?this.attrs:this.prevAttrs,this.prevAttrs=void 0,this.dom=null)}setDeco(e){pr(this.attrs,e)||(this.dom&&(this.prevAttrs=this.attrs,this.markDirty()),this.attrs=e)}append(e,t){dh(this,e,t)}addLineDeco(e){let t=e.spec.attributes,r=e.spec.class;t&&(this.attrs=Mi(t,this.attrs||{})),r&&(this.attrs=Mi({class:r},this.attrs||{}))}domAtPos(e){return ch(this,e)}reuseDOM(e){e.nodeName=="DIV"&&(this.setDOM(e),this.flags|=6)}sync(e,t){var r;this.dom?this.flags&4&&(th(this.dom),this.dom.className="cm-line",this.prevAttrs=this.attrs?null:void 0):(this.setDOM(document.createElement("div")),this.dom.className="cm-line",this.prevAttrs=this.attrs?null:void 0),this.prevAttrs!==void 0&&(Ai(this.dom,this.prevAttrs,this.attrs),this.dom.classList.add("cm-line"),this.prevAttrs=void 0),super.sync(e,t);let i=this.dom.lastChild;for(;i&&ie.get(i)instanceof ft;)i=i.lastChild;if(!i||!this.length||i.nodeName!="BR"&&((r=ie.get(i))===null||r===void 0?void 0:r.isEditable)==!1&&(!D.ios||!this.children.some(o=>o instanceof Ye))){let o=document.createElement("BR");o.cmIgnore=!0,this.dom.appendChild(o)}}measureTextSize(){if(this.children.length==0||this.length>20)return null;let e=0,t;for(let r of this.children){if(!(r instanceof Ye)||/[^ -~]/.test(r.text))return null;let i=Rn(r.dom);if(i.length!=1)return null;e+=i[0].width,t=i[0].height}return e?{lineHeight:this.dom.getBoundingClientRect().height,charWidth:e/this.length,textHeight:t}:null}coordsAt(e,t){let r=uh(this,e,t);if(!this.children.length&&r&&this.parent){let{heightOracle:i}=this.parent.view.viewState,o=r.bottom-r.top;if(Math.abs(o-i.lineHeight)<2&&i.textHeight<o){let s=(o-i.textHeight)/2;return{top:r.top+s,bottom:r.bottom-s,left:r.left,right:r.left}}}return r}become(e){return e instanceof fe&&this.children.length==0&&e.children.length==0&&pr(this.attrs,e.attrs)&&this.breakAfter==e.breakAfter}covers(){return!0}static find(e,t){for(let r=0,i=0;r<e.children.length;r++){let o=e.children[r],s=i+o.length;if(s>=t){if(o instanceof fe)return o;if(s>t)break}i=s+o.breakAfter}return null}}class ut extends ie{constructor(e,t,r){super(),this.widget=e,this.length=t,this.deco=r,this.breakAfter=0,this.prevWidget=null}merge(e,t,r,i,o,s){return r&&(!(r instanceof ut)||!this.widget.compare(r.widget)||e>0&&o<=0||t<this.length&&s<=0)?!1:(this.length=e+(r?r.length:0)+(this.length-t),!0)}domAtPos(e){return e==0?ke.before(this.dom):ke.after(this.dom,e==this.length)}split(e){let t=this.length-e;this.length=e;let r=new ut(this.widget,t,this.deco);return r.breakAfter=this.breakAfter,r}get children(){return Ao}sync(e){(!this.dom||!this.widget.updateDOM(this.dom,e))&&(this.dom&&this.prevWidget&&this.prevWidget.destroy(this.dom),this.prevWidget=null,this.setDOM(this.widget.toDOM(e)),this.widget.editable||(this.dom.contentEditable="false"))}get overrideDOMText(){return this.parent?this.parent.view.state.doc.slice(this.posAtStart,this.posAtEnd):Q.empty}domBoundsAround(){return null}become(e){return e instanceof ut&&e.widget.constructor==this.widget.constructor?(e.widget.compare(this.widget)||this.markDirty(!0),this.dom&&!this.prevWidget&&(this.prevWidget=this.widget),this.widget=e.widget,this.length=e.length,this.deco=e.deco,this.breakAfter=e.breakAfter,!0):!1}ignoreMutation(){return!0}ignoreEvent(e){return this.widget.ignoreEvent(e)}get isEditable(){return!1}get isWidget(){return!0}coordsAt(e,t){return this.widget.coordsAt(this.dom,e,t)||(this.widget instanceof ji?null:Ar(this.dom.getBoundingClientRect(),this.length?e==0:t<=0))}destroy(){super.destroy(),this.dom&&this.widget.destroy(this.dom)}covers(e){let{startSide:t,endSide:r}=this.deco;return t==r?!1:e<0?t<0:r>0}}class ji extends jo{constructor(e){super(),this.height=e}toDOM(){let e=document.createElement("div");return e.className="cm-gap",this.updateDOM(e),e}eq(e){return e.height==this.height}updateDOM(e){return e.style.height=this.height+"px",!0}get editable(){return!0}get estimatedHeight(){return this.height}ignoreEvent(){return!1}}class $n{constructor(e,t,r,i){this.doc=e,this.pos=t,this.end=r,this.disallowBlockEffectsFor=i,this.content=[],this.curLine=null,this.breakAtStart=0,this.pendingBuffer=0,this.bufferMarks=[],this.atCursorPos=!0,this.openStart=-1,this.openEnd=-1,this.text="",this.textOff=0,this.cursor=e.iter(),this.skip=t}posCovered(){if(this.content.length==0)return!this.breakAtStart&&this.doc.lineAt(this.pos).from!=this.pos;let e=this.content[this.content.length-1];return!(e.breakAfter||e instanceof ut&&e.deco.endSide<0)}getLine(){return this.curLine||(this.content.push(this.curLine=new fe),this.atCursorPos=!0),this.curLine}flushBuffer(e=this.bufferMarks){this.pendingBuffer&&(this.curLine.append(Gn(new Xt(-1),e),e.length),this.pendingBuffer=0)}addBlockWidget(e){this.flushBuffer(),this.curLine=null,this.content.push(e)}finish(e){this.pendingBuffer&&e<=this.bufferMarks.length?this.flushBuffer():this.pendingBuffer=0,!this.posCovered()&&!(e&&this.content.length&&this.content[this.content.length-1]instanceof ut)&&this.getLine()}buildText(e,t,r){for(;e>0;){if(this.textOff==this.text.length){let{value:o,lineBreak:s,done:a}=this.cursor.next(this.skip);if(this.skip=0,a)throw new Error("Ran out of text content when drawing inline views");if(s){this.posCovered()||this.getLine(),this.content.length?this.content[this.content.length-1].breakAfter=1:this.breakAtStart=1,this.flushBuffer(),this.curLine=null,this.atCursorPos=!0,e--;continue}else this.text=o,this.textOff=0}let i=Math.min(this.text.length-this.textOff,e,512);this.flushBuffer(t.slice(t.length-r)),this.getLine().append(Gn(new Ye(this.text.slice(this.textOff,this.textOff+i)),t),r),this.atCursorPos=!0,this.textOff+=i,e-=i,r=0}}span(e,t,r,i){this.buildText(t-e,r,i),this.pos=t,this.openStart<0&&(this.openStart=i)}point(e,t,r,i,o,s){if(this.disallowBlockEffectsFor[s]&&r instanceof vt){if(r.block)throw new RangeError("Block decorations may not be specified via plugins");if(t>this.doc.lineAt(this.pos).to)throw new RangeError("Decorations that replace line breaks may not be specified via plugins")}let a=t-e;if(r instanceof vt)if(r.block)r.startSide>0&&!this.posCovered()&&this.getLine(),this.addBlockWidget(new ut(r.widget||_t.block,a,r));else{let l=Mt.create(r.widget||_t.inline,a,a?0:r.startSide),c=this.atCursorPos&&!l.isEditable&&o<=i.length&&(e<t||r.startSide>0),h=!l.isEditable&&(e<t||o>i.length||r.startSide<=0),u=this.getLine();this.pendingBuffer==2&&!c&&!l.isEditable&&(this.pendingBuffer=0),this.flushBuffer(i),c&&(u.append(Gn(new Xt(1),i),o),o=i.length+Math.max(0,o-i.length)),u.append(Gn(l,i),o),this.atCursorPos=h,this.pendingBuffer=h?e<t||o>i.length?1:2:0,this.pendingBuffer&&(this.bufferMarks=i.slice())}else this.doc.lineAt(this.pos).from==this.pos&&this.getLine().addLineDeco(r);a&&(this.textOff+a<=this.text.length?this.textOff+=a:(this.skip+=a-(this.text.length-this.textOff),this.text="",this.textOff=0),this.pos=t),this.openStart<0&&(this.openStart=o)}static build(e,t,r,i,o){let s=new $n(e,t,r,o);return s.openEnd=ae.spans(i,t,r,s),s.openStart<0&&(s.openStart=s.openEnd),s.finish(s.openEnd),s}}function Gn(n,e){for(let t of e)n=new ft(t,[n],n.length);return n}class _t extends jo{constructor(e){super(),this.tag=e}eq(e){return e.tag==this.tag}toDOM(){return document.createElement(this.tag)}updateDOM(e){return e.nodeName.toLowerCase()==this.tag}get isHidden(){return!0}}_t.inline=new _t("span");_t.block=new _t("div");var je=function(n){return n[n.LTR=0]="LTR",n[n.RTL=1]="RTL",n}(je||(je={}));const Et=je.LTR,Ro=je.RTL;function ph(n){let e=[];for(let t=0;t<n.length;t++)e.push(1<<+n[t]);return e}const Om=ph("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),Em=ph("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),Ri=Object.create(null),_e=[];for(let n of["()","[]","{}"]){let e=n.charCodeAt(0),t=n.charCodeAt(1);Ri[e]=t,Ri[t]=-e}function gh(n){return n<=247?Om[n]:1424<=n&&n<=1524?2:1536<=n&&n<=1785?Em[n-1536]:1774<=n&&n<=2220?4:8192<=n&&n<=8204?256:64336<=n&&n<=65023?4:1}const Im=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;class mt{get dir(){return this.level%2?Ro:Et}constructor(e,t,r){this.from=e,this.to=t,this.level=r}side(e,t){return this.dir==t==e?this.to:this.from}forward(e,t){return e==(this.dir==t)}static find(e,t,r,i){let o=-1;for(let s=0;s<e.length;s++){let a=e[s];if(a.from<=t&&a.to>=t){if(a.level==r)return s;(o<0||(i!=0?i<0?a.from<t:a.to>t:e[o].level>a.level))&&(o=s)}}if(o<0)throw new RangeError("Index out of range");return o}}function mh(n,e){if(n.length!=e.length)return!1;for(let t=0;t<n.length;t++){let r=n[t],i=e[t];if(r.from!=i.from||r.to!=i.to||r.direction!=i.direction||!mh(r.inner,i.inner))return!1}return!0}const re=[];function Pm(n,e,t,r,i){for(let o=0;o<=r.length;o++){let s=o?r[o-1].to:e,a=o<r.length?r[o].from:t,l=o?256:i;for(let c=s,h=l,u=l;c<a;c++){let f=gh(n.charCodeAt(c));f==512?f=h:f==8&&u==4&&(f=16),re[c]=f==4?2:f,f&7&&(u=f),h=f}for(let c=s,h=l,u=l;c<a;c++){let f=re[c];if(f==128)c<a-1&&h==re[c+1]&&h&24?f=re[c]=h:re[c]=256;else if(f==64){let p=c+1;for(;p<a&&re[p]==64;)p++;let g=c&&h==8||p<t&&re[p]==8?u==1?1:8:256;for(let b=c;b<p;b++)re[b]=g;c=p-1}else f==8&&u==1&&(re[c]=1);h=f,f&7&&(u=f)}}}function Lm(n,e,t,r,i){let o=i==1?2:1;for(let s=0,a=0,l=0;s<=r.length;s++){let c=s?r[s-1].to:e,h=s<r.length?r[s].from:t;for(let u=c,f,p,g;u<h;u++)if(p=Ri[f=n.charCodeAt(u)])if(p<0){for(let b=a-3;b>=0;b-=3)if(_e[b+1]==-p){let x=_e[b+2],v=x&2?i:x&4?x&1?o:i:0;v&&(re[u]=re[_e[b]]=v),a=b;break}}else{if(_e.length==189)break;_e[a++]=u,_e[a++]=f,_e[a++]=l}else if((g=re[u])==2||g==1){let b=g==i;l=b?0:1;for(let x=a-3;x>=0;x-=3){let v=_e[x+2];if(v&2)break;if(b)_e[x+2]|=2;else{if(v&4)break;_e[x+2]|=4}}}}}function zm(n,e,t,r){for(let i=0,o=r;i<=t.length;i++){let s=i?t[i-1].to:n,a=i<t.length?t[i].from:e;for(let l=s;l<a;){let c=re[l];if(c==256){let h=l+1;for(;;)if(h==a){if(i==t.length)break;h=t[i++].to,a=i<t.length?t[i].from:e}else if(re[h]==256)h++;else break;let u=o==1,f=(h<e?re[h]:r)==1,p=u==f?u?1:2:r;for(let g=h,b=i,x=b?t[b-1].to:n;g>l;)g==x&&(g=t[--b].from,x=b?t[b-1].to:n),re[--g]=p;l=h}else o=c,l++}}}function Di(n,e,t,r,i,o,s){let a=r%2?2:1;if(r%2==i%2)for(let l=e,c=0;l<t;){let h=!0,u=!1;if(c==o.length||l<o[c].from){let b=re[l];b!=a&&(h=!1,u=b==16)}let f=!h&&a==1?[]:null,p=h?r:r+1,g=l;e:for(;;)if(c<o.length&&g==o[c].from){if(u)break e;let b=o[c];if(!h)for(let x=b.to,v=c+1;;){if(x==t)break e;if(v<o.length&&o[v].from==x)x=o[v++].to;else{if(re[x]==a)break e;break}}if(c++,f)f.push(b);else{b.from>l&&s.push(new mt(l,b.from,p));let x=b.direction==Et!=!(p%2);Ti(n,x?r+1:r,i,b.inner,b.from,b.to,s),l=b.to}g=b.to}else{if(g==t||(h?re[g]!=a:re[g]==a))break;g++}f?Di(n,l,g,r+1,i,f,s):l<g&&s.push(new mt(l,g,p)),l=g}else for(let l=t,c=o.length;l>e;){let h=!0,u=!1;if(!c||l>o[c-1].to){let b=re[l-1];b!=a&&(h=!1,u=b==16)}let f=!h&&a==1?[]:null,p=h?r:r+1,g=l;e:for(;;)if(c&&g==o[c-1].to){if(u)break e;let b=o[--c];if(!h)for(let x=b.from,v=c;;){if(x==e)break e;if(v&&o[v-1].to==x)x=o[--v].from;else{if(re[x-1]==a)break e;break}}if(f)f.push(b);else{b.to<l&&s.push(new mt(b.to,l,p));let x=b.direction==Et!=!(p%2);Ti(n,x?r+1:r,i,b.inner,b.from,b.to,s),l=b.from}g=b.from}else{if(g==e||(h?re[g-1]!=a:re[g-1]==a))break;g--}f?Di(n,g,l,r+1,i,f,s):g<l&&s.push(new mt(g,l,p)),l=g}}function Ti(n,e,t,r,i,o,s){let a=e%2?2:1;Pm(n,i,o,r,a),Lm(n,i,o,r,a),zm(i,o,r,a),Di(n,i,o,e,t,r,s)}function Vm(n,e,t){if(!n)return[new mt(0,0,e==Ro?1:0)];if(e==Et&&!t.length&&!Im.test(n))return bh(n.length);if(t.length)for(;n.length>re.length;)re[re.length]=256;let r=[],i=e==Et?0:1;return Ti(n,i,i,t,0,n.length,r),r}function bh(n){return[new mt(0,n,0)]}let xh="";function Bm(n,e,t,r,i){var o;let s=r.head-n.from,a=mt.find(e,s,(o=r.bidiLevel)!==null&&o!==void 0?o:-1,r.assoc),l=e[a],c=l.side(i,t);if(s==c){let f=a+=i?1:-1;if(f<0||f>=e.length)return null;l=e[a=f],s=l.side(!i,t),c=l.side(i,t)}let h=lt(n.text,s,l.forward(i,t));(h<l.from||h>l.to)&&(h=c),xh=n.text.slice(Math.min(s,h),Math.max(s,h));let u=a==(i?e.length-1:0)?null:e[a+(i?1:-1)];return u&&h==c&&u.level+(i?0:1)<l.level?T.cursor(u.side(!i,t)+n.from,u.forward(i,t)?1:-1,u.level):T.cursor(h+n.from,l.forward(i,t)?-1:1,l.level)}function Nm(n,e,t){for(let r=e;r<t;r++){let i=gh(n.charCodeAt(r));if(i==1)return Et;if(i==2||i==4)return Ro}return Et}const vh=H.define(),wh=H.define(),yh=H.define(),$h=H.define(),Oi=H.define(),Ch=H.define(),Sh=H.define(),Do=H.define(),To=H.define(),kh=H.define({combine:n=>n.some(e=>e)}),Fm=H.define({combine:n=>n.some(e=>e)}),Mh=H.define();class Wt{constructor(e,t="nearest",r="nearest",i=5,o=5,s=!1){this.range=e,this.y=t,this.x=r,this.yMargin=i,this.xMargin=o,this.isSnapshot=s}map(e){return e.empty?this:new Wt(this.range.map(e),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}clip(e){return this.range.to<=e.doc.length?this:new Wt(T.cursor(e.doc.length),this.y,this.x,this.yMargin,this.xMargin,this.isSnapshot)}}const Yn=pe.define({map:(n,e)=>n.map(e)}),Ah=pe.define();function ct(n,e,t){let r=n.facet($h);r.length?r[0](e):window.onerror&&window.onerror(String(e),t,void 0,void 0,e)||(t?console.error(t+":",e):console.error(e))}const at=H.define({combine:n=>n.length?n[0]:!0});let Hm=0;const Nt=H.define({combine(n){return n.filter((e,t)=>{for(let r=0;r<t;r++)if(n[r].plugin==e.plugin)return!1;return!0})}});class Dn{constructor(e,t,r,i,o){this.id=e,this.create=t,this.domEventHandlers=r,this.domEventObservers=i,this.baseExtensions=o(this),this.extension=this.baseExtensions.concat(Nt.of({plugin:this,arg:void 0}))}of(e){return this.baseExtensions.concat(Nt.of({plugin:this,arg:e}))}static define(e,t){const{eventHandlers:r,eventObservers:i,provide:o,decorations:s}=t||{};return new Dn(Hm++,e,r,i,a=>{let l=[];return s&&l.push(Tn.of(c=>{let h=c.plugin(a);return h?s(h):Re.none})),o&&l.push(o(a)),l})}static fromClass(e,t){return Dn.define((r,i)=>new e(r,i),t)}}class Fr{constructor(e){this.spec=e,this.mustUpdate=null,this.value=null}get plugin(){return this.spec&&this.spec.plugin}update(e){if(this.value){if(this.mustUpdate){let t=this.mustUpdate;if(this.mustUpdate=null,this.value.update)try{this.value.update(t)}catch(r){if(ct(t.state,r,"CodeMirror plugin crashed"),this.value.destroy)try{this.value.destroy()}catch{}this.deactivate()}}}else if(this.spec)try{this.value=this.spec.plugin.create(e,this.spec.arg)}catch(t){ct(e.state,t,"CodeMirror plugin crashed"),this.deactivate()}return this}destroy(e){var t;if(!((t=this.value)===null||t===void 0)&&t.destroy)try{this.value.destroy()}catch(r){ct(e.state,r,"CodeMirror plugin crashed")}}deactivate(){this.spec=this.value=null}}const jh=H.define(),Oo=H.define(),Tn=H.define(),Rh=H.define(),Eo=H.define(),Dh=H.define();function js(n,e){let t=n.state.facet(Dh);if(!t.length)return t;let r=t.map(o=>o instanceof Function?o(n):o),i=[];return ae.spans(r,e.from,e.to,{point(){},span(o,s,a,l){let c=o-e.from,h=s-e.from,u=i;for(let f=a.length-1;f>=0;f--,l--){let p=a[f].spec.bidiIsolate,g;if(p==null&&(p=Nm(e.text,c,h)),l>0&&u.length&&(g=u[u.length-1]).to==c&&g.direction==p)g.to=h,u=g.inner;else{let b={from:c,to:h,direction:p,inner:[]};u.push(b),u=b.inner}}}}),i}const Th=H.define();function Oh(n){let e=0,t=0,r=0,i=0;for(let o of n.state.facet(Th)){let s=o(n);s&&(s.left!=null&&(e=Math.max(e,s.left)),s.right!=null&&(t=Math.max(t,s.right)),s.top!=null&&(r=Math.max(r,s.top)),s.bottom!=null&&(i=Math.max(i,s.bottom)))}return{left:e,right:t,top:r,bottom:i}}const mn=H.define();class qe{constructor(e,t,r,i){this.fromA=e,this.toA=t,this.fromB=r,this.toB=i}join(e){return new qe(Math.min(this.fromA,e.fromA),Math.max(this.toA,e.toA),Math.min(this.fromB,e.fromB),Math.max(this.toB,e.toB))}addToSet(e){let t=e.length,r=this;for(;t>0;t--){let i=e[t-1];if(!(i.fromA>r.toA)){if(i.toA<r.fromA)break;r=r.join(i),e.splice(t-1,1)}}return e.splice(t,0,r),e}static extendWithRanges(e,t){if(t.length==0)return e;let r=[];for(let i=0,o=0,s=0,a=0;;i++){let l=i==e.length?null:e[i],c=s-a,h=l?l.fromB:1e9;for(;o<t.length&&t[o]<h;){let u=t[o],f=t[o+1],p=Math.max(a,u),g=Math.min(h,f);if(p<=g&&new qe(p+c,g+c,p,g).addToSet(r),f>h)break;o+=2}if(!l)return r;new qe(l.fromA,l.toA,l.fromB,l.toB).addToSet(r),s=l.toA,a=l.toB}}}class gr{constructor(e,t,r){this.view=e,this.state=t,this.transactions=r,this.flags=0,this.startState=e.state,this.changes=ve.empty(this.startState.doc.length);for(let o of r)this.changes=this.changes.compose(o.changes);let i=[];this.changes.iterChangedRanges((o,s,a,l)=>i.push(new qe(o,s,a,l))),this.changedRanges=i}static create(e,t,r){return new gr(e,t,r)}get viewportChanged(){return(this.flags&4)>0}get viewportMoved(){return(this.flags&8)>0}get heightChanged(){return(this.flags&2)>0}get geometryChanged(){return this.docChanged||(this.flags&18)>0}get focusChanged(){return(this.flags&1)>0}get docChanged(){return!this.changes.empty}get selectionSet(){return this.transactions.some(e=>e.selection)}get empty(){return this.flags==0&&this.transactions.length==0}}class Rs extends ie{get length(){return this.view.state.doc.length}constructor(e){super(),this.view=e,this.decorations=[],this.dynamicDecorationMap=[!1],this.domChanged=null,this.hasComposition=null,this.markedForComposition=new Set,this.editContextFormatting=Re.none,this.lastCompositionAfterCursor=!1,this.minWidth=0,this.minWidthFrom=0,this.minWidthTo=0,this.impreciseAnchor=null,this.impreciseHead=null,this.forceSelection=!1,this.lastUpdate=Date.now(),this.setDOM(e.contentDOM),this.children=[new fe],this.children[0].setParent(this),this.updateDeco(),this.updateInner([new qe(0,0,0,e.state.doc.length)],0,null)}update(e){var t;let r=e.changedRanges;this.minWidth>0&&r.length&&(r.every(({fromA:c,toA:h})=>h<this.minWidthFrom||c>this.minWidthTo)?(this.minWidthFrom=e.changes.mapPos(this.minWidthFrom,1),this.minWidthTo=e.changes.mapPos(this.minWidthTo,1)):this.minWidth=this.minWidthFrom=this.minWidthTo=0),this.updateEditContextFormatting(e);let i=-1;this.view.inputState.composing>=0&&!this.view.observer.editContext&&(!((t=this.domChanged)===null||t===void 0)&&t.newSel?i=this.domChanged.newSel.head:!Qm(e.changes,this.hasComposition)&&!e.selectionSet&&(i=e.state.selection.main.head));let o=i>-1?qm(this.view,e.changes,i):null;if(this.domChanged=null,this.hasComposition){this.markedForComposition.clear();let{from:c,to:h}=this.hasComposition;r=new qe(c,h,e.changes.mapPos(c,-1),e.changes.mapPos(h,1)).addToSet(r.slice())}this.hasComposition=o?{from:o.range.fromB,to:o.range.toB}:null,(D.ie||D.chrome)&&!o&&e&&e.state.doc.lines!=e.startState.doc.lines&&(this.forceSelection=!0);let s=this.decorations,a=this.updateDeco(),l=Gm(s,a,e.changes);return r=qe.extendWithRanges(r,l),!(this.flags&7)&&r.length==0?!1:(this.updateInner(r,e.startState.doc.length,o),e.transactions.length&&(this.lastUpdate=Date.now()),!0)}updateInner(e,t,r){this.view.viewState.mustMeasureContent=!0,this.updateChildren(e,t,r);let{observer:i}=this.view;i.ignore(()=>{this.dom.style.height=this.view.viewState.contentHeight/this.view.scaleY+"px",this.dom.style.flexBasis=this.minWidth?this.minWidth+"px":"";let s=D.chrome||D.ios?{node:i.selectionRange.focusNode,written:!1}:void 0;this.sync(this.view,s),this.flags&=-8,s&&(s.written||i.selectionRange.focusNode!=s.node)&&(this.forceSelection=!0),this.dom.style.height=""}),this.markedForComposition.forEach(s=>s.flags&=-9);let o=[];if(this.view.viewport.from||this.view.viewport.to<this.view.state.doc.length)for(let s of this.children)s instanceof ut&&s.widget instanceof ji&&o.push(s.dom);i.updateGaps(o)}updateChildren(e,t,r){let i=r?r.range.addToSet(e.slice()):e,o=this.childCursor(t);for(let s=i.length-1;;s--){let a=s>=0?i[s]:null;if(!a)break;let{fromA:l,toA:c,fromB:h,toB:u}=a,f,p,g,b;if(r&&r.range.fromB<u&&r.range.toB>h){let C=$n.build(this.view.state.doc,h,r.range.fromB,this.decorations,this.dynamicDecorationMap),k=$n.build(this.view.state.doc,r.range.toB,u,this.decorations,this.dynamicDecorationMap);p=C.breakAtStart,g=C.openStart,b=k.openEnd;let S=this.compositionView(r);k.breakAtStart?S.breakAfter=1:k.content.length&&S.merge(S.length,S.length,k.content[0],!1,k.openStart,0)&&(S.breakAfter=k.content[0].breakAfter,k.content.shift()),C.content.length&&S.merge(0,0,C.content[C.content.length-1],!0,0,C.openEnd)&&C.content.pop(),f=C.content.concat(S).concat(k.content)}else({content:f,breakAtStart:p,openStart:g,openEnd:b}=$n.build(this.view.state.doc,h,u,this.decorations,this.dynamicDecorationMap));let{i:x,off:v}=o.findPos(c,1),{i:w,off:y}=o.findPos(l,-1);sh(this,w,y,x,v,f,p,g,b)}r&&this.fixCompositionDOM(r)}updateEditContextFormatting(e){this.editContextFormatting=this.editContextFormatting.map(e.changes);for(let t of e.transactions)for(let r of t.effects)r.is(Ah)&&(this.editContextFormatting=r.value)}compositionView(e){let t=new Ye(e.text.nodeValue);t.flags|=8;for(let{deco:i}of e.marks)t=new ft(i,[t],t.length);let r=new fe;return r.append(t,0),r}fixCompositionDOM(e){let t=(o,s)=>{s.flags|=8|(s.children.some(l=>l.flags&7)?1:0),this.markedForComposition.add(s);let a=ie.get(o);a&&a!=s&&(a.dom=null),s.setDOM(o)},r=this.childPos(e.range.fromB,1),i=this.children[r.i];t(e.line,i);for(let o=e.marks.length-1;o>=-1;o--)r=i.childPos(r.off,1),i=i.children[r.i],t(o>=0?e.marks[o].node:e.text,i)}updateSelection(e=!1,t=!1){(e||!this.view.observer.selectionRange.focusNode)&&this.view.observer.readSelectionRange();let r=this.view.root.activeElement,i=r==this.dom,o=!i&&!(this.view.state.facet(at)||this.dom.tabIndex>-1)&&ir(this.dom,this.view.observer.selectionRange)&&!(r&&this.dom.contains(r));if(!(i||t||o))return;let s=this.forceSelection;this.forceSelection=!1;let a=this.view.state.selection.main,l=this.moveToLine(this.domAtPos(a.anchor)),c=a.empty?l:this.moveToLine(this.domAtPos(a.head));if(D.gecko&&a.empty&&!this.hasComposition&&Wm(l)){let u=document.createTextNode("");this.view.observer.ignore(()=>l.node.insertBefore(u,l.node.childNodes[l.offset]||null)),l=c=new ke(u,0),s=!0}let h=this.view.observer.selectionRange;(s||!h.focusNode||(!yn(l.node,l.offset,h.anchorNode,h.anchorOffset)||!yn(c.node,c.offset,h.focusNode,h.focusOffset))&&!this.suppressWidgetCursorChange(h,a))&&(this.view.observer.ignore(()=>{D.android&&D.chrome&&this.dom.contains(h.focusNode)&&Ym(h.focusNode,this.dom)&&(this.dom.blur(),this.dom.focus({preventScroll:!0}));let u=jn(this.view.root);if(u)if(a.empty){if(D.gecko){let f=Km(l.node,l.offset);if(f&&f!=3){let p=(f==1?rh:ih)(l.node,l.offset);p&&(l=new ke(p.node,p.offset))}}u.collapse(l.node,l.offset),a.bidiLevel!=null&&u.caretBidiLevel!==void 0&&(u.caretBidiLevel=a.bidiLevel)}else if(u.extend){u.collapse(l.node,l.offset);try{u.extend(c.node,c.offset)}catch{}}else{let f=document.createRange();a.anchor>a.head&&([l,c]=[c,l]),f.setEnd(c.node,c.offset),f.setStart(l.node,l.offset),u.removeAllRanges(),u.addRange(f)}o&&this.view.root.activeElement==this.dom&&(this.dom.blur(),r&&r.focus())}),this.view.observer.setSelectionRange(l,c)),this.impreciseAnchor=l.precise?null:new ke(h.anchorNode,h.anchorOffset),this.impreciseHead=c.precise?null:new ke(h.focusNode,h.focusOffset)}suppressWidgetCursorChange(e,t){return this.hasComposition&&t.empty&&yn(e.focusNode,e.focusOffset,e.anchorNode,e.anchorOffset)&&this.posFromDOM(e.focusNode,e.focusOffset)==t.head}enforceCursorAssoc(){if(this.hasComposition)return;let{view:e}=this,t=e.state.selection.main,r=jn(e.root),{anchorNode:i,anchorOffset:o}=e.observer.selectionRange;if(!r||!t.empty||!t.assoc||!r.modify)return;let s=fe.find(this,t.head);if(!s)return;let a=s.posAtStart;if(t.head==a||t.head==a+s.length)return;let l=this.coordsAt(t.head,-1),c=this.coordsAt(t.head,1);if(!l||!c||l.bottom>c.top)return;let h=this.domAtPos(t.head+t.assoc);r.collapse(h.node,h.offset),r.modify("move",t.assoc<0?"forward":"backward","lineboundary"),e.observer.readSelectionRange();let u=e.observer.selectionRange;e.docView.posFromDOM(u.anchorNode,u.anchorOffset)!=t.from&&r.collapse(i,o)}moveToLine(e){let t=this.dom,r;if(e.node!=t)return e;for(let i=e.offset;!r&&i<t.childNodes.length;i++){let o=ie.get(t.childNodes[i]);o instanceof fe&&(r=o.domAtPos(0))}for(let i=e.offset-1;!r&&i>=0;i--){let o=ie.get(t.childNodes[i]);o instanceof fe&&(r=o.domAtPos(o.length))}return r?new ke(r.node,r.offset,!0):e}nearest(e){for(let t=e;t;){let r=ie.get(t);if(r&&r.rootView==this)return r;t=t.parentNode}return null}posFromDOM(e,t){let r=this.nearest(e);if(!r)throw new RangeError("Trying to find position for a DOM position outside of the document");return r.localPosFromDOM(e,t)+r.posAtStart}domAtPos(e){let{i:t,off:r}=this.childCursor().findPos(e,-1);for(;t<this.children.length-1;){let i=this.children[t];if(r<i.length||i instanceof fe)break;t++,r=0}return this.children[t].domAtPos(r)}coordsAt(e,t){let r=null,i=0;for(let o=this.length,s=this.children.length-1;s>=0;s--){let a=this.children[s],l=o-a.breakAfter,c=l-a.length;if(l<e)break;if(c<=e&&(c<e||a.covers(-1))&&(l>e||a.covers(1))&&(!r||a instanceof fe&&!(r instanceof fe&&t>=0)))r=a,i=c;else if(r&&c==e&&l==e&&a instanceof ut&&Math.abs(t)<2){if(a.deco.startSide<0)break;s&&(r=null)}o=c}return r?r.coordsAt(e-i,t):null}coordsForChar(e){let{i:t,off:r}=this.childPos(e,1),i=this.children[t];if(!(i instanceof fe))return null;for(;i.children.length;){let{i:a,off:l}=i.childPos(r,1);for(;;a++){if(a==i.children.length)return null;if((i=i.children[a]).length)break}r=l}if(!(i instanceof Ye))return null;let o=lt(i.text,r);if(o==r)return null;let s=Ot(i.dom,r,o).getClientRects();for(let a=0;a<s.length;a++){let l=s[a];if(a==s.length-1||l.top<l.bottom&&l.left<l.right)return l}return null}measureVisibleLineHeights(e){let t=[],{from:r,to:i}=e,o=this.view.contentDOM.clientWidth,s=o>Math.max(this.view.scrollDOM.clientWidth,this.minWidth)+1,a=-1,l=this.view.textDirection==je.LTR;for(let c=0,h=0;h<this.children.length;h++){let u=this.children[h],f=c+u.length;if(f>i)break;if(c>=r){let p=u.dom.getBoundingClientRect();if(t.push(p.height),s){let g=u.dom.lastChild,b=g?Rn(g):[];if(b.length){let x=b[b.length-1],v=l?x.right-p.left:p.right-x.left;v>a&&(a=v,this.minWidth=o,this.minWidthFrom=c,this.minWidthTo=f)}}}c=f+u.breakAfter}return t}textDirectionAt(e){let{i:t}=this.childPos(e,1);return getComputedStyle(this.children[t].dom).direction=="rtl"?je.RTL:je.LTR}measureTextSize(){for(let o of this.children)if(o instanceof fe){let s=o.measureTextSize();if(s)return s}let e=document.createElement("div"),t,r,i;return e.className="cm-line",e.style.width="99999px",e.style.position="absolute",e.textContent="abc def ghi jkl mno pqr stu",this.view.observer.ignore(()=>{this.dom.appendChild(e);let o=Rn(e.firstChild)[0];t=e.getBoundingClientRect().height,r=o?o.width/27:7,i=o?o.height:t,e.remove()}),{lineHeight:t,charWidth:r,textHeight:i}}childCursor(e=this.length){let t=this.children.length;return t&&(e-=this.children[--t].length),new oh(this.children,e,t)}computeBlockGapDeco(){let e=[],t=this.view.viewState;for(let r=0,i=0;;i++){let o=i==t.viewports.length?null:t.viewports[i],s=o?o.from-1:this.length;if(s>r){let a=(t.lineBlockAt(s).bottom-t.lineBlockAt(r).top)/this.view.scaleY;e.push(Re.replace({widget:new ji(a),block:!0,inclusive:!0,isBlockGap:!0}).range(r,s))}if(!o)break;r=o.to+1}return Re.set(e)}updateDeco(){let e=1,t=this.view.state.facet(Tn).map(o=>(this.dynamicDecorationMap[e++]=typeof o=="function")?o(this.view):o),r=!1,i=this.view.state.facet(Rh).map((o,s)=>{let a=typeof o=="function";return a&&(r=!0),a?o(this.view):o});for(i.length&&(this.dynamicDecorationMap[e++]=r,t.push(ae.join(i))),this.decorations=[this.editContextFormatting,...t,this.computeBlockGapDeco(),this.view.viewState.lineGapDeco];e<this.decorations.length;)this.dynamicDecorationMap[e++]=!1;return this.decorations}scrollIntoView(e){if(e.isSnapshot){let c=this.view.viewState.lineBlockAt(e.range.head);this.view.scrollDOM.scrollTop=c.top-e.yMargin,this.view.scrollDOM.scrollLeft=e.xMargin;return}for(let c of this.view.state.facet(Mh))try{if(c(this.view,e.range,e))return!0}catch(h){ct(this.view.state,h,"scroll handler")}let{range:t}=e,r=this.coordsAt(t.head,t.empty?t.assoc:t.head>t.anchor?-1:1),i;if(!r)return;!t.empty&&(i=this.coordsAt(t.anchor,t.anchor>t.head?-1:1))&&(r={left:Math.min(r.left,i.left),top:Math.min(r.top,i.top),right:Math.max(r.right,i.right),bottom:Math.max(r.bottom,i.bottom)});let o=Oh(this.view),s={left:r.left-o.left,top:r.top-o.top,right:r.right+o.right,bottom:r.bottom+o.bottom},{offsetWidth:a,offsetHeight:l}=this.view.scrollDOM;wm(this.view.scrollDOM,s,t.head<t.anchor?-1:1,e.x,e.y,Math.max(Math.min(e.xMargin,a),-a),Math.max(Math.min(e.yMargin,l),-l),this.view.textDirection==je.LTR)}}function Wm(n){return n.node.nodeType==1&&n.node.firstChild&&(n.offset==0||n.node.childNodes[n.offset-1].contentEditable=="false")&&(n.offset==n.node.childNodes.length||n.node.childNodes[n.offset].contentEditable=="false")}function Eh(n,e){let t=n.observer.selectionRange;if(!t.focusNode)return null;let r=rh(t.focusNode,t.focusOffset),i=ih(t.focusNode,t.focusOffset),o=r||i;if(i&&r&&i.node!=r.node){let a=ie.get(i.node);if(!a||a instanceof Ye&&a.text!=i.node.nodeValue)o=i;else if(n.docView.lastCompositionAfterCursor){let l=ie.get(r.node);!l||l instanceof Ye&&l.text!=r.node.nodeValue||(o=i)}}if(n.docView.lastCompositionAfterCursor=o!=r,!o)return null;let s=e-o.offset;return{from:s,to:s+o.node.nodeValue.length,node:o.node}}function qm(n,e,t){let r=Eh(n,t);if(!r)return null;let{node:i,from:o,to:s}=r,a=i.nodeValue;if(/[\n\r]/.test(a)||n.state.doc.sliceString(r.from,r.to)!=a)return null;let l=e.invertedDesc,c=new qe(l.mapPos(o),l.mapPos(s),o,s),h=[];for(let u=i.parentNode;;u=u.parentNode){let f=ie.get(u);if(f instanceof ft)h.push({node:u,deco:f.mark});else{if(f instanceof fe||u.nodeName=="DIV"&&u.parentNode==n.contentDOM)return{range:c,text:i,marks:h,line:u};if(u!=n.contentDOM)h.push({node:u,deco:new Bn({inclusive:!0,attributes:Dm(u),tagName:u.tagName.toLowerCase()})});else return null}}}function Km(n,e){return n.nodeType!=1?0:(e&&n.childNodes[e-1].contentEditable=="false"?1:0)|(e<n.childNodes.length&&n.childNodes[e].contentEditable=="false"?2:0)}let Um=class{constructor(){this.changes=[]}compareRange(n,e){or(n,e,this.changes)}comparePoint(n,e){or(n,e,this.changes)}boundChange(n){or(n,n,this.changes)}};function Gm(n,e,t){let r=new Um;return ae.compare(n,e,t,r),r.changes}function Ym(n,e){for(let t=n;t&&t!=e;t=t.assignedSlot||t.parentNode)if(t.nodeType==1&&t.contentEditable=="false")return!0;return!1}function Qm(n,e){let t=!1;return e&&n.iterChangedRanges((r,i)=>{r<e.to&&i>e.from&&(t=!0)}),t}function Jm(n,e,t=1){let r=n.charCategorizer(e),i=n.doc.lineAt(e),o=e-i.from;if(i.length==0)return T.cursor(e);o==0?t=1:o==i.length&&(t=-1);let s=o,a=o;t<0?s=lt(i.text,o,!1):a=lt(i.text,o);let l=r(i.text.slice(s,a));for(;s>0;){let c=lt(i.text,s,!1);if(r(i.text.slice(c,s))!=l)break;s=c}for(;a<i.length;){let c=lt(i.text,a);if(r(i.text.slice(a,c))!=l)break;a=c}return T.range(s+i.from,a+i.from)}function Xm(n,e){return e.left>n?e.left-n:Math.max(0,n-e.right)}function _m(n,e){return e.top>n?e.top-n:Math.max(0,n-e.bottom)}function Hr(n,e){return n.top<e.bottom-1&&n.bottom>e.top+1}function Ds(n,e){return e<n.top?{top:e,left:n.left,right:n.right,bottom:n.bottom}:n}function Ts(n,e){return e>n.bottom?{top:n.top,left:n.left,right:n.right,bottom:e}:n}function Ei(n,e,t){let r,i,o,s,a=!1,l,c,h,u;for(let g=n.firstChild;g;g=g.nextSibling){let b=Rn(g);for(let x=0;x<b.length;x++){let v=b[x];i&&Hr(i,v)&&(v=Ds(Ts(v,i.bottom),i.top));let w=Xm(e,v),y=_m(t,v);if(w==0&&y==0)return g.nodeType==3?Os(g,e,t):Ei(g,e,t);(!r||s>y||s==y&&o>w)&&(r=g,i=v,o=w,s=y,a=w?e<v.left?x>0:x<b.length-1:!0),w==0?t>v.bottom&&(!h||h.bottom<v.bottom)?(l=g,h=v):t<v.top&&(!u||u.top>v.top)&&(c=g,u=v):h&&Hr(h,v)?h=Ts(h,v.bottom):u&&Hr(u,v)&&(u=Ds(u,v.top))}}if(h&&h.bottom>=t?(r=l,i=h):u&&u.top<=t&&(r=c,i=u),!r)return{node:n,offset:0};let f=Math.max(i.left,Math.min(i.right,e));if(r.nodeType==3)return Os(r,f,t);if(a&&r.contentEditable!="false")return Ei(r,f,t);let p=Array.prototype.indexOf.call(n.childNodes,r)+(e>=(i.left+i.right)/2?1:0);return{node:n,offset:p}}function Os(n,e,t){let r=n.nodeValue.length,i=-1,o=1e9,s=0;for(let a=0;a<r;a++){let l=Ot(n,a,a+1).getClientRects();for(let c=0;c<l.length;c++){let h=l[c];if(h.top==h.bottom)continue;s||(s=e-h.left);let u=(h.top>t?h.top-t:t-h.bottom)-1;if(h.left-1<=e&&h.right+1>=e&&u<o){let f=e>=(h.left+h.right)/2,p=f;if((D.chrome||D.gecko)&&Ot(n,a).getBoundingClientRect().left==h.right&&(p=!f),u<=0)return{node:n,offset:a+(p?1:0)};i=a+(p?1:0),o=u}}}return{node:n,offset:i>-1?i:s>0?n.nodeValue.length:0}}function Ih(n,e,t,r=-1){var i,o;let s=n.contentDOM.getBoundingClientRect(),a=s.top+n.viewState.paddingTop,l,{docHeight:c}=n.viewState,{x:h,y:u}=e,f=u-a;if(f<0)return 0;if(f>c)return n.state.doc.length;for(let C=n.viewState.heightOracle.textHeight/2,k=!1;l=n.elementAtHeight(f),l.type!=nt.Text;)for(;f=r>0?l.bottom+C:l.top-C,!(f>=0&&f<=c);){if(k)return t?null:0;k=!0,r=-r}u=a+f;let p=l.from;if(p<n.viewport.from)return n.viewport.from==0?0:t?null:Es(n,s,l,h,u);if(p>n.viewport.to)return n.viewport.to==n.state.doc.length?n.state.doc.length:t?null:Es(n,s,l,h,u);let g=n.dom.ownerDocument,b=n.root.elementFromPoint?n.root:g,x=b.elementFromPoint(h,u);x&&!n.contentDOM.contains(x)&&(x=null),x||(h=Math.max(s.left+1,Math.min(s.right-1,h)),x=b.elementFromPoint(h,u),x&&!n.contentDOM.contains(x)&&(x=null));let v,w=-1;if(x&&((i=n.docView.nearest(x))===null||i===void 0?void 0:i.isEditable)!=!1){if(g.caretPositionFromPoint){let C=g.caretPositionFromPoint(h,u);C&&({offsetNode:v,offset:w}=C)}else if(g.caretRangeFromPoint){let C=g.caretRangeFromPoint(h,u);C&&({startContainer:v,startOffset:w}=C,(!n.contentDOM.contains(v)||D.safari&&Zm(v,w,h)||D.chrome&&e0(v,w,h))&&(v=void 0))}v&&(w=Math.min(rt(v),w))}if(!v||!n.docView.dom.contains(v)){let C=fe.find(n.docView,p);if(!C)return f>l.top+l.height/2?l.to:l.from;({node:v,offset:w}=Ei(C.dom,h,u))}let y=n.docView.nearest(v);if(!y)return null;if(y.isWidget&&((o=y.dom)===null||o===void 0?void 0:o.nodeType)==1){let C=y.dom.getBoundingClientRect();return e.y<C.top||e.y<=C.bottom&&e.x<=(C.left+C.right)/2?y.posAtStart:y.posAtEnd}else return y.localPosFromDOM(v,w)+y.posAtStart}function Es(n,e,t,r,i){let o=Math.round((r-e.left)*n.defaultCharacterWidth);if(n.lineWrapping&&t.height>n.defaultLineHeight*1.5){let a=n.viewState.heightOracle.textHeight,l=Math.floor((i-t.top-(n.defaultLineHeight-a)*.5)/a);o+=l*n.viewState.heightOracle.lineLength}let s=n.state.sliceDoc(t.from,t.to);return t.from+bm(s,o,n.state.tabSize)}function Zm(n,e,t){let r,i=n;if(n.nodeType!=3||e!=(r=n.nodeValue.length))return!1;for(;;){let o=i.nextSibling;if(o){if(o.nodeName=="BR")break;return!1}else{let s=i.parentNode;if(!s||s.nodeName=="DIV")break;i=s}}return Ot(n,r-1,r).getBoundingClientRect().right>t}function e0(n,e,t){if(e!=0)return!1;for(let i=n;;){let o=i.parentNode;if(!o||o.nodeType!=1||o.firstChild!=i)return!1;if(o.classList.contains("cm-line"))break;i=o}let r=n.nodeType==1?n.getBoundingClientRect():Ot(n,0,Math.max(n.nodeValue.length,1)).getBoundingClientRect();return t-r.left>5}function t0(n,e,t){let r=n.lineBlockAt(e);if(Array.isArray(r.type)){let i;for(let o of r.type){if(o.from>e)break;if(!(o.to<e)){if(o.from<e&&o.to>e)return o;(!i||o.type==nt.Text&&(i.type!=o.type||(t<0?o.from<e:o.to>e)))&&(i=o)}}return i||r}return r}function n0(n,e,t,r){let i=t0(n,e.head,e.assoc||-1),o=!r||i.type!=nt.Text||!(n.lineWrapping||i.widgetLineBreaks)?null:n.coordsAtPos(e.assoc<0&&e.head>i.from?e.head-1:e.head);if(o){let s=n.dom.getBoundingClientRect(),a=n.textDirectionAt(i.from),l=n.posAtCoords({x:t==(a==je.LTR)?s.right-1:s.left+1,y:(o.top+o.bottom)/2});if(l!=null)return T.cursor(l,t?-1:1)}return T.cursor(t?i.to:i.from,t?-1:1)}function Is(n,e,t,r){let i=n.state.doc.lineAt(e.head),o=n.bidiSpans(i),s=n.textDirectionAt(i.from);for(let a=e,l=null;;){let c=Bm(i,o,s,a,t),h=xh;if(!c){if(i.number==(t?n.state.doc.lines:1))return a;h=`
`,i=n.state.doc.line(i.number+(t?1:-1)),o=n.bidiSpans(i),c=n.visualLineSide(i,!t)}if(l){if(!l(h))return a}else{if(!r)return c;l=r(h)}a=c}}function r0(n,e,t){let r=n.state.charCategorizer(e),i=r(t);return o=>{let s=r(o);return i==ht.Space&&(i=s),i==s}}function i0(n,e,t,r){let i=e.head,o=t?1:-1;if(i==(t?n.state.doc.length:0))return T.cursor(i,e.assoc);let s=e.goalColumn,a,l=n.contentDOM.getBoundingClientRect(),c=n.coordsAtPos(i,e.assoc||-1),h=n.documentTop;if(c)s==null&&(s=c.left-l.left),a=o<0?c.top:c.bottom;else{let p=n.viewState.lineBlockAt(i);s==null&&(s=Math.min(l.right-l.left,n.defaultCharacterWidth*(i-p.from))),a=(o<0?p.top:p.bottom)+h}let u=l.left+s,f=r??n.viewState.heightOracle.textHeight>>1;for(let p=0;;p+=10){let g=a+(f+p)*o,b=Ih(n,{x:u,y:g},!1,o);if(g<l.top||g>l.bottom||(o<0?b<i:b>i)){let x=n.docView.coordsForChar(b),v=!x||g<x.top?-1:1;return T.cursor(b,v,void 0,s)}}}function sr(n,e,t){for(;;){let r=0;for(let i of n)i.between(e-1,e+1,(o,s,a)=>{if(e>o&&e<s){let l=r||t||(e-o<s-e?-1:1);e=l<0?o:s,r=l}});if(!r)return e}}function Wr(n,e,t){let r=sr(n.state.facet(Eo).map(i=>i(n)),t.from,e.head>t.from?-1:1);return r==t.from?t:T.cursor(r,r<t.from?1:-1)}const bn="￿";class o0{constructor(e,t){this.points=e,this.text="",this.lineSeparator=t.facet(se.lineSeparator)}append(e){this.text+=e}lineBreak(){this.text+=bn}readRange(e,t){if(!e)return this;let r=e.parentNode;for(let i=e;;){this.findPointBefore(r,i);let o=this.text.length;this.readNode(i);let s=i.nextSibling;if(s==t)break;let a=ie.get(i),l=ie.get(s);(a&&l?a.breakAfter:(a?a.breakAfter:fr(i))||fr(s)&&(i.nodeName!="BR"||i.cmIgnore)&&this.text.length>o)&&this.lineBreak(),i=s}return this.findPointBefore(r,t),this}readTextNode(e){let t=e.nodeValue;for(let r of this.points)r.node==e&&(r.pos=this.text.length+Math.min(r.offset,t.length));for(let r=0,i=this.lineSeparator?null:/\r\n?|\n/g;;){let o=-1,s=1,a;if(this.lineSeparator?(o=t.indexOf(this.lineSeparator,r),s=this.lineSeparator.length):(a=i.exec(t))&&(o=a.index,s=a[0].length),this.append(t.slice(r,o<0?t.length:o)),o<0)break;if(this.lineBreak(),s>1)for(let l of this.points)l.node==e&&l.pos>this.text.length&&(l.pos-=s-1);r=o+s}}readNode(e){if(e.cmIgnore)return;let t=ie.get(e),r=t&&t.overrideDOMText;if(r!=null){this.findPointInside(e,r.length);for(let i=r.iter();!i.next().done;)i.lineBreak?this.lineBreak():this.append(i.value)}else e.nodeType==3?this.readTextNode(e):e.nodeName=="BR"?e.nextSibling&&this.lineBreak():e.nodeType==1&&this.readRange(e.firstChild,null)}findPointBefore(e,t){for(let r of this.points)r.node==e&&e.childNodes[r.offset]==t&&(r.pos=this.text.length)}findPointInside(e,t){for(let r of this.points)(e.nodeType==3?r.node==e:e.contains(r.node))&&(r.pos=this.text.length+(s0(e,r.node,r.offset)?t:0))}}function s0(n,e,t){for(;;){if(!e||t<rt(e))return!1;if(e==n)return!0;t=Tt(e)+1,e=e.parentNode}}class Ps{constructor(e,t){this.node=e,this.offset=t,this.pos=-1}}class a0{constructor(e,t,r,i){this.typeOver=i,this.bounds=null,this.text="",this.domChanged=t>-1;let{impreciseHead:o,impreciseAnchor:s}=e.docView;if(e.state.readOnly&&t>-1)this.newSel=null;else if(t>-1&&(this.bounds=e.docView.domBoundsAround(t,r,0))){let a=o||s?[]:c0(e),l=new o0(a,e.state);l.readRange(this.bounds.startDOM,this.bounds.endDOM),this.text=l.text,this.newSel=d0(a,this.bounds.from)}else{let a=e.observer.selectionRange,l=o&&o.node==a.focusNode&&o.offset==a.focusOffset||!$i(e.contentDOM,a.focusNode)?e.state.selection.main.head:e.docView.posFromDOM(a.focusNode,a.focusOffset),c=s&&s.node==a.anchorNode&&s.offset==a.anchorOffset||!$i(e.contentDOM,a.anchorNode)?e.state.selection.main.anchor:e.docView.posFromDOM(a.anchorNode,a.anchorOffset),h=e.viewport;if((D.ios||D.chrome)&&e.state.selection.main.empty&&l!=c&&(h.from>0||h.to<e.state.doc.length)){let u=Math.min(l,c),f=Math.max(l,c),p=h.from-u,g=h.to-f;(p==0||p==1||u==0)&&(g==0||g==-1||f==e.state.doc.length)&&(l=0,c=e.state.doc.length)}this.newSel=T.single(c,l)}}}function Ph(n,e){let t,{newSel:r}=e,i=n.state.selection.main,o=n.inputState.lastKeyTime>Date.now()-100?n.inputState.lastKeyCode:-1;if(e.bounds){let{from:s,to:a}=e.bounds,l=i.from,c=null;(o===8||D.android&&e.text.length<a-s)&&(l=i.to,c="end");let h=h0(n.state.doc.sliceString(s,a,bn),e.text,l-s,c);h&&(D.chrome&&o==13&&h.toB==h.from+2&&e.text.slice(h.from,h.toB)==bn+bn&&h.toB--,t={from:s+h.from,to:s+h.toA,insert:Q.of(e.text.slice(h.from,h.toB).split(bn))})}else r&&(!n.hasFocus&&n.state.facet(at)||r.main.eq(i))&&(r=null);if(!t&&!r)return!1;if(!t&&e.typeOver&&!i.empty&&r&&r.main.empty?t={from:i.from,to:i.to,insert:n.state.doc.slice(i.from,i.to)}:(D.mac||D.android)&&t&&t.from==t.to&&t.from==i.head-1&&/^\. ?$/.test(t.insert.toString())&&n.contentDOM.getAttribute("autocorrect")=="off"?(r&&t.insert.length==2&&(r=T.single(r.main.anchor-1,r.main.head-1)),t={from:t.from,to:t.to,insert:Q.of([t.insert.toString().replace("."," ")])}):t&&t.from>=i.from&&t.to<=i.to&&(t.from!=i.from||t.to!=i.to)&&i.to-i.from-(t.to-t.from)<=4?t={from:i.from,to:i.to,insert:n.state.doc.slice(i.from,t.from).append(t.insert).append(n.state.doc.slice(t.to,i.to))}:D.chrome&&t&&t.from==t.to&&t.from==i.head&&t.insert.toString()==`
 `&&n.lineWrapping&&(r&&(r=T.single(r.main.anchor-1,r.main.head-1)),t={from:i.from,to:i.to,insert:Q.of([" "])}),t)return Io(n,t,r,o);if(r&&!r.main.eq(i)){let s=!1,a="select";return n.inputState.lastSelectionTime>Date.now()-50&&(n.inputState.lastSelectionOrigin=="select"&&(s=!0),a=n.inputState.lastSelectionOrigin),n.dispatch({selection:r,scrollIntoView:s,userEvent:a}),!0}else return!1}function Io(n,e,t,r=-1){if(D.ios&&n.inputState.flushIOSKey(e))return!0;let i=n.state.selection.main;if(D.android&&(e.to==i.to&&(e.from==i.from||e.from==i.from-1&&n.state.sliceDoc(e.from,i.from)==" ")&&e.insert.length==1&&e.insert.lines==2&&Ht(n.contentDOM,"Enter",13)||(e.from==i.from-1&&e.to==i.to&&e.insert.length==0||r==8&&e.insert.length<e.to-e.from&&e.to>i.head)&&Ht(n.contentDOM,"Backspace",8)||e.from==i.from&&e.to==i.to+1&&e.insert.length==0&&Ht(n.contentDOM,"Delete",46)))return!0;let o=e.insert.toString();n.inputState.composing>=0&&n.inputState.composing++;let s,a=()=>s||(s=l0(n,e,t));return n.state.facet(Ch).some(l=>l(n,e.from,e.to,o,a))||n.dispatch(a()),!0}function l0(n,e,t){let r,i=n.state,o=i.selection.main;if(e.from>=o.from&&e.to<=o.to&&e.to-e.from>=(o.to-o.from)/3&&(!t||t.main.empty&&t.main.from==e.from+e.insert.length)&&n.inputState.composing<0){let a=o.from<e.from?i.sliceDoc(o.from,e.from):"",l=o.to>e.to?i.sliceDoc(e.to,o.to):"";r=i.replaceSelection(n.state.toText(a+e.insert.sliceString(0,void 0,n.state.lineBreak)+l))}else{let a=i.changes(e),l=t&&t.main.to<=a.newLength?t.main:void 0;if(i.selection.ranges.length>1&&n.inputState.composing>=0&&e.to<=o.to&&e.to>=o.to-10){let c=n.state.sliceDoc(e.from,e.to),h,u=t&&Eh(n,t.main.head);if(u){let g=e.insert.length-(e.to-e.from);h={from:u.from,to:u.to-g}}else h=n.state.doc.lineAt(o.head);let f=o.to-e.to,p=o.to-o.from;r=i.changeByRange(g=>{if(g.from==o.from&&g.to==o.to)return{changes:a,range:l||g.map(a)};let b=g.to-f,x=b-c.length;if(g.to-g.from!=p||n.state.sliceDoc(x,b)!=c||g.to>=h.from&&g.from<=h.to)return{range:g};let v=i.changes({from:x,to:b,insert:e.insert}),w=g.to-o.to;return{changes:v,range:l?T.range(Math.max(0,l.anchor+w),Math.max(0,l.head+w)):g.map(v)}})}else r={changes:a,selection:l&&i.selection.replaceRange(l)}}let s="input.type";return(n.composing||n.inputState.compositionPendingChange&&n.inputState.compositionEndedAt>Date.now()-50)&&(n.inputState.compositionPendingChange=!1,s+=".compose",n.inputState.compositionFirstChange&&(s+=".start",n.inputState.compositionFirstChange=!1)),i.update(r,{userEvent:s,scrollIntoView:!0})}function h0(n,e,t,r){let i=Math.min(n.length,e.length),o=0;for(;o<i&&n.charCodeAt(o)==e.charCodeAt(o);)o++;if(o==i&&n.length==e.length)return null;let s=n.length,a=e.length;for(;s>0&&a>0&&n.charCodeAt(s-1)==e.charCodeAt(a-1);)s--,a--;if(r=="end"){let l=Math.max(0,o-Math.min(s,a));t-=s+l-o}if(s<o&&n.length<e.length){let l=t<=o&&t>=s?o-t:0;o-=l,a=o+(a-s),s=o}else if(a<o){let l=t<=o&&t>=a?o-t:0;o-=l,s=o+(s-a),a=o}return{from:o,toA:s,toB:a}}function c0(n){let e=[];if(n.root.activeElement!=n.contentDOM)return e;let{anchorNode:t,anchorOffset:r,focusNode:i,focusOffset:o}=n.observer.selectionRange;return t&&(e.push(new Ps(t,r)),(i!=t||o!=r)&&e.push(new Ps(i,o))),e}function d0(n,e){if(n.length==0)return null;let t=n[0].pos,r=n.length==2?n[1].pos:t;return t>-1&&r>-1?T.single(t+e,r+e):null}class u0{setSelectionOrigin(e){this.lastSelectionOrigin=e,this.lastSelectionTime=Date.now()}constructor(e){this.view=e,this.lastKeyCode=0,this.lastKeyTime=0,this.lastTouchTime=0,this.lastFocusTime=0,this.lastScrollTop=0,this.lastScrollLeft=0,this.pendingIOSKey=void 0,this.tabFocusMode=-1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastContextMenu=0,this.scrollHandlers=[],this.handlers=Object.create(null),this.composing=-1,this.compositionFirstChange=null,this.compositionEndedAt=0,this.compositionPendingKey=!1,this.compositionPendingChange=!1,this.mouseSelection=null,this.draggedContent=null,this.handleEvent=this.handleEvent.bind(this),this.notifiedFocused=e.hasFocus,D.safari&&e.contentDOM.addEventListener("input",()=>null),D.gecko&&R0(e.contentDOM.ownerDocument)}handleEvent(e){!y0(this.view,e)||this.ignoreDuringComposition(e)||e.type=="keydown"&&this.keydown(e)||(this.view.updateState!=0?Promise.resolve().then(()=>this.runHandlers(e.type,e)):this.runHandlers(e.type,e))}runHandlers(e,t){let r=this.handlers[e];if(r){for(let i of r.observers)i(this.view,t);for(let i of r.handlers){if(t.defaultPrevented)break;if(i(this.view,t)){t.preventDefault();break}}}}ensureHandlers(e){let t=f0(e),r=this.handlers,i=this.view.contentDOM;for(let o in t)if(o!="scroll"){let s=!t[o].handlers.length,a=r[o];a&&s!=!a.handlers.length&&(i.removeEventListener(o,this.handleEvent),a=null),a||i.addEventListener(o,this.handleEvent,{passive:s})}for(let o in r)o!="scroll"&&!t[o]&&i.removeEventListener(o,this.handleEvent);this.handlers=t}keydown(e){if(this.lastKeyCode=e.keyCode,this.lastKeyTime=Date.now(),e.keyCode==9&&this.tabFocusMode>-1&&(!this.tabFocusMode||Date.now()<=this.tabFocusMode))return!0;if(this.tabFocusMode>0&&e.keyCode!=27&&g0.indexOf(e.keyCode)<0&&(this.tabFocusMode=-1),D.android&&D.chrome&&!e.synthetic&&(e.keyCode==13||e.keyCode==8))return this.view.observer.delayAndroidKey(e.key,e.keyCode),!0;let t;return D.ios&&!e.synthetic&&!e.altKey&&!e.metaKey&&((t=Lh.find(r=>r.keyCode==e.keyCode))&&!e.ctrlKey||p0.indexOf(e.key)>-1&&e.ctrlKey&&!e.shiftKey)?(this.pendingIOSKey=t||e,setTimeout(()=>this.flushIOSKey(),250),!0):(e.keyCode!=229&&this.view.observer.forceFlush(),!1)}flushIOSKey(e){let t=this.pendingIOSKey;return!t||t.key=="Enter"&&e&&e.from<e.to&&/^\S+$/.test(e.insert.toString())?!1:(this.pendingIOSKey=void 0,Ht(this.view.contentDOM,t.key,t.keyCode,t instanceof KeyboardEvent?t:void 0))}ignoreDuringComposition(e){return/^key/.test(e.type)?this.composing>0?!0:D.safari&&!D.ios&&this.compositionPendingKey&&Date.now()-this.compositionEndedAt<100?(this.compositionPendingKey=!1,!0):!1:!1}startMouseSelection(e){this.mouseSelection&&this.mouseSelection.destroy(),this.mouseSelection=e}update(e){this.view.observer.update(e),this.mouseSelection&&this.mouseSelection.update(e),this.draggedContent&&e.docChanged&&(this.draggedContent=this.draggedContent.map(e.changes)),e.transactions.length&&(this.lastKeyCode=this.lastSelectionTime=0)}destroy(){this.mouseSelection&&this.mouseSelection.destroy()}}function Ls(n,e){return(t,r)=>{try{return e.call(n,r,t)}catch(i){ct(t.state,i)}}}function f0(n){let e=Object.create(null);function t(r){return e[r]||(e[r]={observers:[],handlers:[]})}for(let r of n){let i=r.spec,o=i&&i.plugin.domEventHandlers,s=i&&i.plugin.domEventObservers;if(o)for(let a in o){let l=o[a];l&&t(a).handlers.push(Ls(r.value,l))}if(s)for(let a in s){let l=s[a];l&&t(a).observers.push(Ls(r.value,l))}}for(let r in Qe)t(r).handlers.push(Qe[r]);for(let r in Ke)t(r).observers.push(Ke[r]);return e}const Lh=[{key:"Backspace",keyCode:8,inputType:"deleteContentBackward"},{key:"Enter",keyCode:13,inputType:"insertParagraph"},{key:"Enter",keyCode:13,inputType:"insertLineBreak"},{key:"Delete",keyCode:46,inputType:"deleteContentForward"}],p0="dthko",g0=[16,17,18,20,91,92,224,225],Qn=6;function Jn(n){return Math.max(0,n)*.7+8}function m0(n,e){return Math.max(Math.abs(n.clientX-e.clientX),Math.abs(n.clientY-e.clientY))}class b0{constructor(e,t,r,i){this.view=e,this.startEvent=t,this.style=r,this.mustSelect=i,this.scrollSpeed={x:0,y:0},this.scrolling=-1,this.lastEvent=t,this.scrollParents=ym(e.contentDOM),this.atoms=e.state.facet(Eo).map(s=>s(e));let o=e.contentDOM.ownerDocument;o.addEventListener("mousemove",this.move=this.move.bind(this)),o.addEventListener("mouseup",this.up=this.up.bind(this)),this.extend=t.shiftKey,this.multiple=e.state.facet(se.allowMultipleSelections)&&x0(e,t),this.dragging=w0(e,t)&&Bh(t)==1?null:!1}start(e){this.dragging===!1&&this.select(e)}move(e){if(e.buttons==0)return this.destroy();if(this.dragging||this.dragging==null&&m0(this.startEvent,e)<10)return;this.select(this.lastEvent=e);let t=0,r=0,i=0,o=0,s=this.view.win.innerWidth,a=this.view.win.innerHeight;this.scrollParents.x&&({left:i,right:s}=this.scrollParents.x.getBoundingClientRect()),this.scrollParents.y&&({top:o,bottom:a}=this.scrollParents.y.getBoundingClientRect());let l=Oh(this.view);e.clientX-l.left<=i+Qn?t=-Jn(i-e.clientX):e.clientX+l.right>=s-Qn&&(t=Jn(e.clientX-s)),e.clientY-l.top<=o+Qn?r=-Jn(o-e.clientY):e.clientY+l.bottom>=a-Qn&&(r=Jn(e.clientY-a)),this.setScrollSpeed(t,r)}up(e){this.dragging==null&&this.select(this.lastEvent),this.dragging||e.preventDefault(),this.destroy()}destroy(){this.setScrollSpeed(0,0);let e=this.view.contentDOM.ownerDocument;e.removeEventListener("mousemove",this.move),e.removeEventListener("mouseup",this.up),this.view.inputState.mouseSelection=this.view.inputState.draggedContent=null}setScrollSpeed(e,t){this.scrollSpeed={x:e,y:t},e||t?this.scrolling<0&&(this.scrolling=setInterval(()=>this.scroll(),50)):this.scrolling>-1&&(clearInterval(this.scrolling),this.scrolling=-1)}scroll(){let{x:e,y:t}=this.scrollSpeed;e&&this.scrollParents.x&&(this.scrollParents.x.scrollLeft+=e,e=0),t&&this.scrollParents.y&&(this.scrollParents.y.scrollTop+=t,t=0),(e||t)&&this.view.win.scrollBy(e,t),this.dragging===!1&&this.select(this.lastEvent)}skipAtoms(e){let t=null;for(let r=0;r<e.ranges.length;r++){let i=e.ranges[r],o=null;if(i.empty){let s=sr(this.atoms,i.from,0);s!=i.from&&(o=T.cursor(s,-1))}else{let s=sr(this.atoms,i.from,-1),a=sr(this.atoms,i.to,1);(s!=i.from||a!=i.to)&&(o=T.range(i.from==i.anchor?s:a,i.from==i.head?s:a))}o&&(t||(t=e.ranges.slice()),t[r]=o)}return t?T.create(t,e.mainIndex):e}select(e){let{view:t}=this,r=this.skipAtoms(this.style.get(e,this.extend,this.multiple));(this.mustSelect||!r.eq(t.state.selection,this.dragging===!1))&&this.view.dispatch({selection:r,userEvent:"select.pointer"}),this.mustSelect=!1}update(e){e.transactions.some(t=>t.isUserEvent("input.type"))?this.destroy():this.style.update(e)&&setTimeout(()=>this.select(this.lastEvent),20)}}function x0(n,e){let t=n.state.facet(vh);return t.length?t[0](e):D.mac?e.metaKey:e.ctrlKey}function v0(n,e){let t=n.state.facet(wh);return t.length?t[0](e):D.mac?!e.altKey:!e.ctrlKey}function w0(n,e){let{main:t}=n.state.selection;if(t.empty)return!1;let r=jn(n.root);if(!r||r.rangeCount==0)return!0;let i=r.getRangeAt(0).getClientRects();for(let o=0;o<i.length;o++){let s=i[o];if(s.left<=e.clientX&&s.right>=e.clientX&&s.top<=e.clientY&&s.bottom>=e.clientY)return!0}return!1}function y0(n,e){if(!e.bubbles)return!0;if(e.defaultPrevented)return!1;for(let t=e.target,r;t!=n.contentDOM;t=t.parentNode)if(!t||t.nodeType==11||(r=ie.get(t))&&r.ignoreEvent(e))return!1;return!0}const Qe=Object.create(null),Ke=Object.create(null),zh=D.ie&&D.ie_version<15||D.ios&&D.webkit_version<604;function $0(n){let e=n.dom.parentNode;if(!e)return;let t=e.appendChild(document.createElement("textarea"));t.style.cssText="position: fixed; left: -10000px; top: 10px",t.focus(),setTimeout(()=>{n.focus(),t.remove(),Vh(n,t.value)},50)}function Rr(n,e,t){for(let r of n.facet(e))t=r(t,n);return t}function Vh(n,e){e=Rr(n.state,Do,e);let{state:t}=n,r,i=1,o=t.toText(e),s=o.lines==t.selection.ranges.length;if(Ii!=null&&t.selection.ranges.every(a=>a.empty)&&Ii==o.toString()){let a=-1;r=t.changeByRange(l=>{let c=t.doc.lineAt(l.from);if(c.from==a)return{range:l};a=c.from;let h=t.toText((s?o.line(i++).text:e)+t.lineBreak);return{changes:{from:c.from,insert:h},range:T.cursor(l.from+h.length)}})}else s?r=t.changeByRange(a=>{let l=o.line(i++);return{changes:{from:a.from,to:a.to,insert:l.text},range:T.cursor(a.from+l.length)}}):r=t.replaceSelection(o);n.dispatch(r,{userEvent:"input.paste",scrollIntoView:!0})}Ke.scroll=n=>{n.inputState.lastScrollTop=n.scrollDOM.scrollTop,n.inputState.lastScrollLeft=n.scrollDOM.scrollLeft};Qe.keydown=(n,e)=>(n.inputState.setSelectionOrigin("select"),e.keyCode==27&&n.inputState.tabFocusMode!=0&&(n.inputState.tabFocusMode=Date.now()+2e3),!1);Ke.touchstart=(n,e)=>{n.inputState.lastTouchTime=Date.now(),n.inputState.setSelectionOrigin("select.pointer")};Ke.touchmove=n=>{n.inputState.setSelectionOrigin("select.pointer")};Qe.mousedown=(n,e)=>{if(n.observer.flush(),n.inputState.lastTouchTime>Date.now()-2e3)return!1;let t=null;for(let r of n.state.facet(yh))if(t=r(n,e),t)break;if(!t&&e.button==0&&(t=k0(n,e)),t){let r=!n.hasFocus;n.inputState.startMouseSelection(new b0(n,e,t,r)),r&&n.observer.ignore(()=>{eh(n.contentDOM);let o=n.root.activeElement;o&&!o.contains(n.contentDOM)&&o.blur()});let i=n.inputState.mouseSelection;if(i)return i.start(e),i.dragging===!1}return!1};function zs(n,e,t,r){if(r==1)return T.cursor(e,t);if(r==2)return Jm(n.state,e,t);{let i=fe.find(n.docView,e),o=n.state.doc.lineAt(i?i.posAtEnd:e),s=i?i.posAtStart:o.from,a=i?i.posAtEnd:o.to;return a<n.state.doc.length&&a==o.to&&a++,T.range(s,a)}}let Vs=(n,e,t)=>e>=t.top&&e<=t.bottom&&n>=t.left&&n<=t.right;function C0(n,e,t,r){let i=fe.find(n.docView,e);if(!i)return 1;let o=e-i.posAtStart;if(o==0)return 1;if(o==i.length)return-1;let s=i.coordsAt(o,-1);if(s&&Vs(t,r,s))return-1;let a=i.coordsAt(o,1);return a&&Vs(t,r,a)?1:s&&s.bottom>=r?-1:1}function Bs(n,e){let t=n.posAtCoords({x:e.clientX,y:e.clientY},!1);return{pos:t,bias:C0(n,t,e.clientX,e.clientY)}}const S0=D.ie&&D.ie_version<=11;let Ns=null,Fs=0,Hs=0;function Bh(n){if(!S0)return n.detail;let e=Ns,t=Hs;return Ns=n,Hs=Date.now(),Fs=!e||t>Date.now()-400&&Math.abs(e.clientX-n.clientX)<2&&Math.abs(e.clientY-n.clientY)<2?(Fs+1)%3:1}function k0(n,e){let t=Bs(n,e),r=Bh(e),i=n.state.selection;return{update(o){o.docChanged&&(t.pos=o.changes.mapPos(t.pos),i=i.map(o.changes))},get(o,s,a){let l=Bs(n,o),c,h=zs(n,l.pos,l.bias,r);if(t.pos!=l.pos&&!s){let u=zs(n,t.pos,t.bias,r),f=Math.min(u.from,h.from),p=Math.max(u.to,h.to);h=f<h.from?T.range(f,p):T.range(p,f)}return s?i.replaceRange(i.main.extend(h.from,h.to)):a&&r==1&&i.ranges.length>1&&(c=M0(i,l.pos))?c:a?i.addRange(h):T.create([h])}}}function M0(n,e){for(let t=0;t<n.ranges.length;t++){let{from:r,to:i}=n.ranges[t];if(r<=e&&i>=e)return T.create(n.ranges.slice(0,t).concat(n.ranges.slice(t+1)),n.mainIndex==t?0:n.mainIndex-(n.mainIndex>t?1:0))}return null}Qe.dragstart=(n,e)=>{let{selection:{main:t}}=n.state;if(e.target.draggable){let i=n.docView.nearest(e.target);if(i&&i.isWidget){let o=i.posAtStart,s=o+i.length;(o>=t.to||s<=t.from)&&(t=T.range(o,s))}}let{inputState:r}=n;return r.mouseSelection&&(r.mouseSelection.dragging=!0),r.draggedContent=t,e.dataTransfer&&(e.dataTransfer.setData("Text",Rr(n.state,To,n.state.sliceDoc(t.from,t.to))),e.dataTransfer.effectAllowed="copyMove"),!1};Qe.dragend=n=>(n.inputState.draggedContent=null,!1);function Ws(n,e,t,r){if(t=Rr(n.state,Do,t),!t)return;let i=n.posAtCoords({x:e.clientX,y:e.clientY},!1),{draggedContent:o}=n.inputState,s=r&&o&&v0(n,e)?{from:o.from,to:o.to}:null,a={from:i,insert:t},l=n.state.changes(s?[s,a]:a);n.focus(),n.dispatch({changes:l,selection:{anchor:l.mapPos(i,-1),head:l.mapPos(i,1)},userEvent:s?"move.drop":"input.drop"}),n.inputState.draggedContent=null}Qe.drop=(n,e)=>{if(!e.dataTransfer)return!1;if(n.state.readOnly)return!0;let t=e.dataTransfer.files;if(t&&t.length){let r=Array(t.length),i=0,o=()=>{++i==t.length&&Ws(n,e,r.filter(s=>s!=null).join(n.state.lineBreak),!1)};for(let s=0;s<t.length;s++){let a=new FileReader;a.onerror=o,a.onload=()=>{/[\x00-\x08\x0e-\x1f]{2}/.test(a.result)||(r[s]=a.result),o()},a.readAsText(t[s])}return!0}else{let r=e.dataTransfer.getData("Text");if(r)return Ws(n,e,r,!0),!0}return!1};Qe.paste=(n,e)=>{if(n.state.readOnly)return!0;n.observer.flush();let t=zh?null:e.clipboardData;return t?(Vh(n,t.getData("text/plain")||t.getData("text/uri-list")),!0):($0(n),!1)};function A0(n,e){let t=n.dom.parentNode;if(!t)return;let r=t.appendChild(document.createElement("textarea"));r.style.cssText="position: fixed; left: -10000px; top: 10px",r.value=e,r.focus(),r.selectionEnd=e.length,r.selectionStart=0,setTimeout(()=>{r.remove(),n.focus()},50)}function j0(n){let e=[],t=[],r=!1;for(let i of n.selection.ranges)i.empty||(e.push(n.sliceDoc(i.from,i.to)),t.push(i));if(!e.length){let i=-1;for(let{from:o}of n.selection.ranges){let s=n.doc.lineAt(o);s.number>i&&(e.push(s.text),t.push({from:s.from,to:Math.min(n.doc.length,s.to+1)})),i=s.number}r=!0}return{text:Rr(n,To,e.join(n.lineBreak)),ranges:t,linewise:r}}let Ii=null;Qe.copy=Qe.cut=(n,e)=>{let{text:t,ranges:r,linewise:i}=j0(n.state);if(!t&&!i)return!1;Ii=i?t:null,e.type=="cut"&&!n.state.readOnly&&n.dispatch({changes:r,scrollIntoView:!0,userEvent:"delete.cut"});let o=zh?null:e.clipboardData;return o?(o.clearData(),o.setData("text/plain",t),!0):(A0(n,t),!1)};const Nh=hn.define();function Fh(n,e){let t=[];for(let r of n.facet(Sh)){let i=r(n,e);i&&t.push(i)}return t.length?n.update({effects:t,annotations:Nh.of(!0)}):null}function Hh(n){setTimeout(()=>{let e=n.hasFocus;if(e!=n.inputState.notifiedFocused){let t=Fh(n.state,e);t?n.dispatch(t):n.update([])}},10)}Ke.focus=n=>{n.inputState.lastFocusTime=Date.now(),!n.scrollDOM.scrollTop&&(n.inputState.lastScrollTop||n.inputState.lastScrollLeft)&&(n.scrollDOM.scrollTop=n.inputState.lastScrollTop,n.scrollDOM.scrollLeft=n.inputState.lastScrollLeft),Hh(n)};Ke.blur=n=>{n.observer.clearSelectionRange(),Hh(n)};Ke.compositionstart=Ke.compositionupdate=n=>{n.observer.editContext||(n.inputState.compositionFirstChange==null&&(n.inputState.compositionFirstChange=!0),n.inputState.composing<0&&(n.inputState.composing=0))};Ke.compositionend=n=>{n.observer.editContext||(n.inputState.composing=-1,n.inputState.compositionEndedAt=Date.now(),n.inputState.compositionPendingKey=!0,n.inputState.compositionPendingChange=n.observer.pendingRecords().length>0,n.inputState.compositionFirstChange=null,D.chrome&&D.android?n.observer.flushSoon():n.inputState.compositionPendingChange?Promise.resolve().then(()=>n.observer.flush()):setTimeout(()=>{n.inputState.composing<0&&n.docView.hasComposition&&n.update([])},50))};Ke.contextmenu=n=>{n.inputState.lastContextMenu=Date.now()};Qe.beforeinput=(n,e)=>{var t,r;if(e.inputType=="insertReplacementText"&&n.observer.editContext){let o=(t=e.dataTransfer)===null||t===void 0?void 0:t.getData("text/plain"),s=e.getTargetRanges();if(o&&s.length){let a=s[0],l=n.posAtDOM(a.startContainer,a.startOffset),c=n.posAtDOM(a.endContainer,a.endOffset);return Io(n,{from:l,to:c,insert:n.state.toText(o)},null),!0}}let i;if(D.chrome&&D.android&&(i=Lh.find(o=>o.inputType==e.inputType))&&(n.observer.delayAndroidKey(i.key,i.keyCode),i.key=="Backspace"||i.key=="Delete")){let o=((r=window.visualViewport)===null||r===void 0?void 0:r.height)||0;setTimeout(()=>{var s;(((s=window.visualViewport)===null||s===void 0?void 0:s.height)||0)>o+10&&n.hasFocus&&(n.contentDOM.blur(),n.focus())},100)}return D.ios&&e.inputType=="deleteContentForward"&&n.observer.flushSoon(),D.safari&&e.inputType=="insertText"&&n.inputState.composing>=0&&setTimeout(()=>Ke.compositionend(n,e),20),!1};const qs=new Set;function R0(n){qs.has(n)||(qs.add(n),n.addEventListener("copy",()=>{}),n.addEventListener("cut",()=>{}))}const Ks=["pre-wrap","normal","pre-line","break-spaces"];let Zt=!1;function Us(){Zt=!1}class D0{constructor(e){this.lineWrapping=e,this.doc=Q.empty,this.heightSamples={},this.lineHeight=14,this.charWidth=7,this.textHeight=14,this.lineLength=30}heightForGap(e,t){let r=this.doc.lineAt(t).number-this.doc.lineAt(e).number+1;return this.lineWrapping&&(r+=Math.max(0,Math.ceil((t-e-r*this.lineLength*.5)/this.lineLength))),this.lineHeight*r}heightForLine(e){return this.lineWrapping?(1+Math.max(0,Math.ceil((e-this.lineLength)/Math.max(1,this.lineLength-5))))*this.lineHeight:this.lineHeight}setDoc(e){return this.doc=e,this}mustRefreshForWrapping(e){return Ks.indexOf(e)>-1!=this.lineWrapping}mustRefreshForHeights(e){let t=!1;for(let r=0;r<e.length;r++){let i=e[r];i<0?r++:this.heightSamples[Math.floor(i*10)]||(t=!0,this.heightSamples[Math.floor(i*10)]=!0)}return t}refresh(e,t,r,i,o,s){let a=Ks.indexOf(e)>-1,l=Math.round(t)!=Math.round(this.lineHeight)||this.lineWrapping!=a;if(this.lineWrapping=a,this.lineHeight=t,this.charWidth=r,this.textHeight=i,this.lineLength=o,l){this.heightSamples={};for(let c=0;c<s.length;c++){let h=s[c];h<0?c++:this.heightSamples[Math.floor(h*10)]=!0}}return l}}class T0{constructor(e,t){this.from=e,this.heights=t,this.index=0}get more(){return this.index<this.heights.length}}class et{constructor(e,t,r,i,o){this.from=e,this.length=t,this.top=r,this.height=i,this._content=o}get type(){return typeof this._content=="number"?nt.Text:Array.isArray(this._content)?this._content:this._content.type}get to(){return this.from+this.length}get bottom(){return this.top+this.height}get widget(){return this._content instanceof vt?this._content.widget:null}get widgetLineBreaks(){return typeof this._content=="number"?this._content:0}join(e){let t=(Array.isArray(this._content)?this._content:[this]).concat(Array.isArray(e._content)?e._content:[e]);return new et(this.from,this.length+e.length,this.top,this.height+e.height,t)}}var oe=function(n){return n[n.ByPos=0]="ByPos",n[n.ByHeight=1]="ByHeight",n[n.ByPosNoHeight=2]="ByPosNoHeight",n}(oe||(oe={}));const ar=.001;class De{constructor(e,t,r=2){this.length=e,this.height=t,this.flags=r}get outdated(){return(this.flags&2)>0}set outdated(e){this.flags=(e?2:0)|this.flags&-3}setHeight(e){this.height!=e&&(Math.abs(this.height-e)>ar&&(Zt=!0),this.height=e)}replace(e,t,r){return De.of(r)}decomposeLeft(e,t){t.push(this)}decomposeRight(e,t){t.push(this)}applyChanges(e,t,r,i){let o=this,s=r.doc;for(let a=i.length-1;a>=0;a--){let{fromA:l,toA:c,fromB:h,toB:u}=i[a],f=o.lineAt(l,oe.ByPosNoHeight,r.setDoc(t),0,0),p=f.to>=c?f:o.lineAt(c,oe.ByPosNoHeight,r,0,0);for(u+=p.to-c,c=p.to;a>0&&f.from<=i[a-1].toA;)l=i[a-1].fromA,h=i[a-1].fromB,a--,l<f.from&&(f=o.lineAt(l,oe.ByPosNoHeight,r,0,0));h+=f.from-l,l=f.from;let g=Po.build(r.setDoc(s),e,h,u);o=mr(o,o.replace(l,c,g))}return o.updateHeight(r,0)}static empty(){return new Ve(0,0)}static of(e){if(e.length==1)return e[0];let t=0,r=e.length,i=0,o=0;for(;;)if(t==r)if(i>o*2){let a=e[t-1];a.break?e.splice(--t,1,a.left,null,a.right):e.splice(--t,1,a.left,a.right),r+=1+a.break,i-=a.size}else if(o>i*2){let a=e[r];a.break?e.splice(r,1,a.left,null,a.right):e.splice(r,1,a.left,a.right),r+=2+a.break,o-=a.size}else break;else if(i<o){let a=e[t++];a&&(i+=a.size)}else{let a=e[--r];a&&(o+=a.size)}let s=0;return e[t-1]==null?(s=1,t--):e[t]==null&&(s=1,r++),new O0(De.of(e.slice(0,t)),s,De.of(e.slice(r)))}}function mr(n,e){return n==e?n:(n.constructor!=e.constructor&&(Zt=!0),e)}De.prototype.size=1;class Wh extends De{constructor(e,t,r){super(e,t),this.deco=r}blockAt(e,t,r,i){return new et(i,this.length,r,this.height,this.deco||0)}lineAt(e,t,r,i,o){return this.blockAt(0,r,i,o)}forEachLine(e,t,r,i,o,s){e<=o+this.length&&t>=o&&s(this.blockAt(0,r,i,o))}updateHeight(e,t=0,r=!1,i){return i&&i.from<=t&&i.more&&this.setHeight(i.heights[i.index++]),this.outdated=!1,this}toString(){return`block(${this.length})`}}class Ve extends Wh{constructor(e,t){super(e,t,null),this.collapsed=0,this.widgetHeight=0,this.breaks=0}blockAt(e,t,r,i){return new et(i,this.length,r,this.height,this.breaks)}replace(e,t,r){let i=r[0];return r.length==1&&(i instanceof Ve||i instanceof we&&i.flags&4)&&Math.abs(this.length-i.length)<10?(i instanceof we?i=new Ve(i.length,this.height):i.height=this.height,this.outdated||(i.outdated=!1),i):De.of(r)}updateHeight(e,t=0,r=!1,i){return i&&i.from<=t&&i.more?this.setHeight(i.heights[i.index++]):(r||this.outdated)&&this.setHeight(Math.max(this.widgetHeight,e.heightForLine(this.length-this.collapsed))+this.breaks*e.lineHeight),this.outdated=!1,this}toString(){return`line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`}}class we extends De{constructor(e){super(e,0)}heightMetrics(e,t){let r=e.doc.lineAt(t).number,i=e.doc.lineAt(t+this.length).number,o=i-r+1,s,a=0;if(e.lineWrapping){let l=Math.min(this.height,e.lineHeight*o);s=l/o,this.length>o+1&&(a=(this.height-l)/(this.length-o-1))}else s=this.height/o;return{firstLine:r,lastLine:i,perLine:s,perChar:a}}blockAt(e,t,r,i){let{firstLine:o,lastLine:s,perLine:a,perChar:l}=this.heightMetrics(t,i);if(t.lineWrapping){let c=i+(e<t.lineHeight?0:Math.round(Math.max(0,Math.min(1,(e-r)/this.height))*this.length)),h=t.doc.lineAt(c),u=a+h.length*l,f=Math.max(r,e-u/2);return new et(h.from,h.length,f,u,0)}else{let c=Math.max(0,Math.min(s-o,Math.floor((e-r)/a))),{from:h,length:u}=t.doc.line(o+c);return new et(h,u,r+a*c,a,0)}}lineAt(e,t,r,i,o){if(t==oe.ByHeight)return this.blockAt(e,r,i,o);if(t==oe.ByPosNoHeight){let{from:p,to:g}=r.doc.lineAt(e);return new et(p,g-p,0,0,0)}let{firstLine:s,perLine:a,perChar:l}=this.heightMetrics(r,o),c=r.doc.lineAt(e),h=a+c.length*l,u=c.number-s,f=i+a*u+l*(c.from-o-u);return new et(c.from,c.length,Math.max(i,Math.min(f,i+this.height-h)),h,0)}forEachLine(e,t,r,i,o,s){e=Math.max(e,o),t=Math.min(t,o+this.length);let{firstLine:a,perLine:l,perChar:c}=this.heightMetrics(r,o);for(let h=e,u=i;h<=t;){let f=r.doc.lineAt(h);if(h==e){let g=f.number-a;u+=l*g+c*(e-o-g)}let p=l+c*f.length;s(new et(f.from,f.length,u,p,0)),u+=p,h=f.to+1}}replace(e,t,r){let i=this.length-t;if(i>0){let o=r[r.length-1];o instanceof we?r[r.length-1]=new we(o.length+i):r.push(null,new we(i-1))}if(e>0){let o=r[0];o instanceof we?r[0]=new we(e+o.length):r.unshift(new we(e-1),null)}return De.of(r)}decomposeLeft(e,t){t.push(new we(e-1),null)}decomposeRight(e,t){t.push(null,new we(this.length-e-1))}updateHeight(e,t=0,r=!1,i){let o=t+this.length;if(i&&i.from<=t+this.length&&i.more){let s=[],a=Math.max(t,i.from),l=-1;for(i.from>t&&s.push(new we(i.from-t-1).updateHeight(e,t));a<=o&&i.more;){let h=e.doc.lineAt(a).length;s.length&&s.push(null);let u=i.heights[i.index++];l==-1?l=u:Math.abs(u-l)>=ar&&(l=-2);let f=new Ve(h,u);f.outdated=!1,s.push(f),a+=h+1}a<=o&&s.push(null,new we(o-a).updateHeight(e,a));let c=De.of(s);return(l<0||Math.abs(c.height-this.height)>=ar||Math.abs(l-this.heightMetrics(e,t).perLine)>=ar)&&(Zt=!0),mr(this,c)}else(r||this.outdated)&&(this.setHeight(e.heightForGap(t,t+this.length)),this.outdated=!1);return this}toString(){return`gap(${this.length})`}}class O0 extends De{constructor(e,t,r){super(e.length+t+r.length,e.height+r.height,t|(e.outdated||r.outdated?2:0)),this.left=e,this.right=r,this.size=e.size+r.size}get break(){return this.flags&1}blockAt(e,t,r,i){let o=r+this.left.height;return e<o?this.left.blockAt(e,t,r,i):this.right.blockAt(e,t,o,i+this.left.length+this.break)}lineAt(e,t,r,i,o){let s=i+this.left.height,a=o+this.left.length+this.break,l=t==oe.ByHeight?e<s:e<a,c=l?this.left.lineAt(e,t,r,i,o):this.right.lineAt(e,t,r,s,a);if(this.break||(l?c.to<a:c.from>a))return c;let h=t==oe.ByPosNoHeight?oe.ByPosNoHeight:oe.ByPos;return l?c.join(this.right.lineAt(a,h,r,s,a)):this.left.lineAt(a,h,r,i,o).join(c)}forEachLine(e,t,r,i,o,s){let a=i+this.left.height,l=o+this.left.length+this.break;if(this.break)e<l&&this.left.forEachLine(e,t,r,i,o,s),t>=l&&this.right.forEachLine(e,t,r,a,l,s);else{let c=this.lineAt(l,oe.ByPos,r,i,o);e<c.from&&this.left.forEachLine(e,c.from-1,r,i,o,s),c.to>=e&&c.from<=t&&s(c),t>c.to&&this.right.forEachLine(c.to+1,t,r,a,l,s)}}replace(e,t,r){let i=this.left.length+this.break;if(t<i)return this.balanced(this.left.replace(e,t,r),this.right);if(e>this.left.length)return this.balanced(this.left,this.right.replace(e-i,t-i,r));let o=[];e>0&&this.decomposeLeft(e,o);let s=o.length;for(let a of r)o.push(a);if(e>0&&Gs(o,s-1),t<this.length){let a=o.length;this.decomposeRight(t,o),Gs(o,a)}return De.of(o)}decomposeLeft(e,t){let r=this.left.length;if(e<=r)return this.left.decomposeLeft(e,t);t.push(this.left),this.break&&(r++,e>=r&&t.push(null)),e>r&&this.right.decomposeLeft(e-r,t)}decomposeRight(e,t){let r=this.left.length,i=r+this.break;if(e>=i)return this.right.decomposeRight(e-i,t);e<r&&this.left.decomposeRight(e,t),this.break&&e<i&&t.push(null),t.push(this.right)}balanced(e,t){return e.size>2*t.size||t.size>2*e.size?De.of(this.break?[e,null,t]:[e,t]):(this.left=mr(this.left,e),this.right=mr(this.right,t),this.setHeight(e.height+t.height),this.outdated=e.outdated||t.outdated,this.size=e.size+t.size,this.length=e.length+this.break+t.length,this)}updateHeight(e,t=0,r=!1,i){let{left:o,right:s}=this,a=t+o.length+this.break,l=null;return i&&i.from<=t+o.length&&i.more?l=o=o.updateHeight(e,t,r,i):o.updateHeight(e,t,r),i&&i.from<=a+s.length&&i.more?l=s=s.updateHeight(e,a,r,i):s.updateHeight(e,a,r),l?this.balanced(o,s):(this.height=this.left.height+this.right.height,this.outdated=!1,this)}toString(){return this.left+(this.break?" ":"-")+this.right}}function Gs(n,e){let t,r;n[e]==null&&(t=n[e-1])instanceof we&&(r=n[e+1])instanceof we&&n.splice(e-1,3,new we(t.length+1+r.length))}const E0=5;class Po{constructor(e,t){this.pos=e,this.oracle=t,this.nodes=[],this.lineStart=-1,this.lineEnd=-1,this.covering=null,this.writtenTo=e}get isCovered(){return this.covering&&this.nodes[this.nodes.length-1]==this.covering}span(e,t){if(this.lineStart>-1){let r=Math.min(t,this.lineEnd),i=this.nodes[this.nodes.length-1];i instanceof Ve?i.length+=r-this.pos:(r>this.pos||!this.isCovered)&&this.nodes.push(new Ve(r-this.pos,-1)),this.writtenTo=r,t>r&&(this.nodes.push(null),this.writtenTo++,this.lineStart=-1)}this.pos=t}point(e,t,r){if(e<t||r.heightRelevant){let i=r.widget?r.widget.estimatedHeight:0,o=r.widget?r.widget.lineBreaks:0;i<0&&(i=this.oracle.lineHeight);let s=t-e;r.block?this.addBlock(new Wh(s,i,r)):(s||o||i>=E0)&&this.addLineDeco(i,o,s)}else t>e&&this.span(e,t);this.lineEnd>-1&&this.lineEnd<this.pos&&(this.lineEnd=this.oracle.doc.lineAt(this.pos).to)}enterLine(){if(this.lineStart>-1)return;let{from:e,to:t}=this.oracle.doc.lineAt(this.pos);this.lineStart=e,this.lineEnd=t,this.writtenTo<e&&((this.writtenTo<e-1||this.nodes[this.nodes.length-1]==null)&&this.nodes.push(this.blankContent(this.writtenTo,e-1)),this.nodes.push(null)),this.pos>e&&this.nodes.push(new Ve(this.pos-e,-1)),this.writtenTo=this.pos}blankContent(e,t){let r=new we(t-e);return this.oracle.doc.lineAt(e).to==t&&(r.flags|=4),r}ensureLine(){this.enterLine();let e=this.nodes.length?this.nodes[this.nodes.length-1]:null;if(e instanceof Ve)return e;let t=new Ve(0,-1);return this.nodes.push(t),t}addBlock(e){this.enterLine();let t=e.deco;t&&t.startSide>0&&!this.isCovered&&this.ensureLine(),this.nodes.push(e),this.writtenTo=this.pos=this.pos+e.length,t&&t.endSide>0&&(this.covering=e)}addLineDeco(e,t,r){let i=this.ensureLine();i.length+=r,i.collapsed+=r,i.widgetHeight=Math.max(i.widgetHeight,e),i.breaks+=t,this.writtenTo=this.pos=this.pos+r}finish(e){let t=this.nodes.length==0?null:this.nodes[this.nodes.length-1];this.lineStart>-1&&!(t instanceof Ve)&&!this.isCovered?this.nodes.push(new Ve(0,-1)):(this.writtenTo<this.pos||t==null)&&this.nodes.push(this.blankContent(this.writtenTo,this.pos));let r=e;for(let i of this.nodes)i instanceof Ve&&i.updateHeight(this.oracle,r),r+=i?i.length:1;return this.nodes}static build(e,t,r,i){let o=new Po(r,e);return ae.spans(t,r,i,o,0),o.finish(r)}}function I0(n,e,t){let r=new P0;return ae.compare(n,e,t,r,0),r.changes}class P0{constructor(){this.changes=[]}compareRange(){}comparePoint(e,t,r,i){(e<t||r&&r.heightRelevant||i&&i.heightRelevant)&&or(e,t,this.changes,5)}}function L0(n,e){let t=n.getBoundingClientRect(),r=n.ownerDocument,i=r.defaultView||window,o=Math.max(0,t.left),s=Math.min(i.innerWidth,t.right),a=Math.max(0,t.top),l=Math.min(i.innerHeight,t.bottom);for(let c=n.parentNode;c&&c!=r.body;)if(c.nodeType==1){let h=c,u=window.getComputedStyle(h);if((h.scrollHeight>h.clientHeight||h.scrollWidth>h.clientWidth)&&u.overflow!="visible"){let f=h.getBoundingClientRect();o=Math.max(o,f.left),s=Math.min(s,f.right),a=Math.max(a,f.top),l=Math.min(c==n.parentNode?i.innerHeight:l,f.bottom)}c=u.position=="absolute"||u.position=="fixed"?h.offsetParent:h.parentNode}else if(c.nodeType==11)c=c.host;else break;return{left:o-t.left,right:Math.max(o,s)-t.left,top:a-(t.top+e),bottom:Math.max(a,l)-(t.top+e)}}function z0(n){let e=n.getBoundingClientRect(),t=n.ownerDocument.defaultView||window;return e.left<t.innerWidth&&e.right>0&&e.top<t.innerHeight&&e.bottom>0}function V0(n,e){let t=n.getBoundingClientRect();return{left:0,right:t.right-t.left,top:e,bottom:t.bottom-(t.top+e)}}class qr{constructor(e,t,r,i){this.from=e,this.to=t,this.size=r,this.displaySize=i}static same(e,t){if(e.length!=t.length)return!1;for(let r=0;r<e.length;r++){let i=e[r],o=t[r];if(i.from!=o.from||i.to!=o.to||i.size!=o.size)return!1}return!0}draw(e,t){return Re.replace({widget:new B0(this.displaySize*(t?e.scaleY:e.scaleX),t)}).range(this.from,this.to)}}class B0 extends jo{constructor(e,t){super(),this.size=e,this.vertical=t}eq(e){return e.size==this.size&&e.vertical==this.vertical}toDOM(){let e=document.createElement("div");return this.vertical?e.style.height=this.size+"px":(e.style.width=this.size+"px",e.style.height="2px",e.style.display="inline-block"),e}get estimatedHeight(){return this.vertical?this.size:-1}}class Ys{constructor(e){this.state=e,this.pixelViewport={left:0,right:window.innerWidth,top:0,bottom:0},this.inView=!0,this.paddingTop=0,this.paddingBottom=0,this.contentDOMWidth=0,this.contentDOMHeight=0,this.editorHeight=0,this.editorWidth=0,this.scrollTop=0,this.scrolledToBottom=!1,this.scaleX=1,this.scaleY=1,this.scrollAnchorPos=0,this.scrollAnchorHeight=-1,this.scaler=Qs,this.scrollTarget=null,this.printing=!1,this.mustMeasureContent=!0,this.defaultTextDirection=je.LTR,this.visibleRanges=[],this.mustEnforceCursorAssoc=!1;let t=e.facet(Oo).some(r=>typeof r!="function"&&r.class=="cm-lineWrapping");this.heightOracle=new D0(t),this.stateDeco=e.facet(Tn).filter(r=>typeof r!="function"),this.heightMap=De.empty().applyChanges(this.stateDeco,Q.empty,this.heightOracle.setDoc(e.doc),[new qe(0,0,0,e.doc.length)]);for(let r=0;r<2&&(this.viewport=this.getViewport(0,null),!!this.updateForViewport());r++);this.updateViewportLines(),this.lineGaps=this.ensureLineGaps([]),this.lineGapDeco=Re.set(this.lineGaps.map(r=>r.draw(this,!1))),this.computeVisibleRanges()}updateForViewport(){let e=[this.viewport],{main:t}=this.state.selection;for(let r=0;r<=1;r++){let i=r?t.head:t.anchor;if(!e.some(({from:o,to:s})=>i>=o&&i<=s)){let{from:o,to:s}=this.lineBlockAt(i);e.push(new Xn(o,s))}}return this.viewports=e.sort((r,i)=>r.from-i.from),this.updateScaler()}updateScaler(){let e=this.scaler;return this.scaler=this.heightMap.height<=7e6?Qs:new Lo(this.heightOracle,this.heightMap,this.viewports),e.eq(this.scaler)?0:2}updateViewportLines(){this.viewportLines=[],this.heightMap.forEachLine(this.viewport.from,this.viewport.to,this.heightOracle.setDoc(this.state.doc),0,0,e=>{this.viewportLines.push(xn(e,this.scaler))})}update(e,t=null){this.state=e.state;let r=this.stateDeco;this.stateDeco=this.state.facet(Tn).filter(h=>typeof h!="function");let i=e.changedRanges,o=qe.extendWithRanges(i,I0(r,this.stateDeco,e?e.changes:ve.empty(this.state.doc.length))),s=this.heightMap.height,a=this.scrolledToBottom?null:this.scrollAnchorAt(this.scrollTop);Us(),this.heightMap=this.heightMap.applyChanges(this.stateDeco,e.startState.doc,this.heightOracle.setDoc(this.state.doc),o),(this.heightMap.height!=s||Zt)&&(e.flags|=2),a?(this.scrollAnchorPos=e.changes.mapPos(a.from,-1),this.scrollAnchorHeight=a.top):(this.scrollAnchorPos=-1,this.scrollAnchorHeight=s);let l=o.length?this.mapViewport(this.viewport,e.changes):this.viewport;(t&&(t.range.head<l.from||t.range.head>l.to)||!this.viewportIsAppropriate(l))&&(l=this.getViewport(0,t));let c=l.from!=this.viewport.from||l.to!=this.viewport.to;this.viewport=l,e.flags|=this.updateForViewport(),(c||!e.changes.empty||e.flags&2)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps,e.changes))),e.flags|=this.computeVisibleRanges(e.changes),t&&(this.scrollTarget=t),!this.mustEnforceCursorAssoc&&e.selectionSet&&e.view.lineWrapping&&e.state.selection.main.empty&&e.state.selection.main.assoc&&!e.state.facet(Fm)&&(this.mustEnforceCursorAssoc=!0)}measure(e){let t=e.contentDOM,r=window.getComputedStyle(t),i=this.heightOracle,o=r.whiteSpace;this.defaultTextDirection=r.direction=="rtl"?je.RTL:je.LTR;let s=this.heightOracle.mustRefreshForWrapping(o),a=t.getBoundingClientRect(),l=s||this.mustMeasureContent||this.contentDOMHeight!=a.height;this.contentDOMHeight=a.height,this.mustMeasureContent=!1;let c=0,h=0;if(a.width&&a.height){let{scaleX:C,scaleY:k}=Zl(t,a);(C>.005&&Math.abs(this.scaleX-C)>.005||k>.005&&Math.abs(this.scaleY-k)>.005)&&(this.scaleX=C,this.scaleY=k,c|=16,s=l=!0)}let u=(parseInt(r.paddingTop)||0)*this.scaleY,f=(parseInt(r.paddingBottom)||0)*this.scaleY;(this.paddingTop!=u||this.paddingBottom!=f)&&(this.paddingTop=u,this.paddingBottom=f,c|=18),this.editorWidth!=e.scrollDOM.clientWidth&&(i.lineWrapping&&(l=!0),this.editorWidth=e.scrollDOM.clientWidth,c|=16);let p=e.scrollDOM.scrollTop*this.scaleY;this.scrollTop!=p&&(this.scrollAnchorHeight=-1,this.scrollTop=p),this.scrolledToBottom=nh(e.scrollDOM);let g=(this.printing?V0:L0)(t,this.paddingTop),b=g.top-this.pixelViewport.top,x=g.bottom-this.pixelViewport.bottom;this.pixelViewport=g;let v=this.pixelViewport.bottom>this.pixelViewport.top&&this.pixelViewport.right>this.pixelViewport.left;if(v!=this.inView&&(this.inView=v,v&&(l=!0)),!this.inView&&!this.scrollTarget&&!z0(e.dom))return 0;let w=a.width;if((this.contentDOMWidth!=w||this.editorHeight!=e.scrollDOM.clientHeight)&&(this.contentDOMWidth=a.width,this.editorHeight=e.scrollDOM.clientHeight,c|=16),l){let C=e.docView.measureVisibleLineHeights(this.viewport);if(i.mustRefreshForHeights(C)&&(s=!0),s||i.lineWrapping&&Math.abs(w-this.contentDOMWidth)>i.charWidth){let{lineHeight:k,charWidth:S,textHeight:A}=e.docView.measureTextSize();s=k>0&&i.refresh(o,k,S,A,Math.max(5,w/S),C),s&&(e.docView.minWidth=0,c|=16)}b>0&&x>0?h=Math.max(b,x):b<0&&x<0&&(h=Math.min(b,x)),Us();for(let k of this.viewports){let S=k.from==this.viewport.from?C:e.docView.measureVisibleLineHeights(k);this.heightMap=(s?De.empty().applyChanges(this.stateDeco,Q.empty,this.heightOracle,[new qe(0,0,0,e.state.doc.length)]):this.heightMap).updateHeight(i,0,s,new T0(k.from,S))}Zt&&(c|=2)}let y=!this.viewportIsAppropriate(this.viewport,h)||this.scrollTarget&&(this.scrollTarget.range.head<this.viewport.from||this.scrollTarget.range.head>this.viewport.to);return y&&(c&2&&(c|=this.updateScaler()),this.viewport=this.getViewport(h,this.scrollTarget),c|=this.updateForViewport()),(c&2||y)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>4e3)&&this.updateLineGaps(this.ensureLineGaps(s?[]:this.lineGaps,e)),c|=this.computeVisibleRanges(),this.mustEnforceCursorAssoc&&(this.mustEnforceCursorAssoc=!1,e.docView.enforceCursorAssoc()),c}get visibleTop(){return this.scaler.fromDOM(this.pixelViewport.top)}get visibleBottom(){return this.scaler.fromDOM(this.pixelViewport.bottom)}getViewport(e,t){let r=.5-Math.max(-.5,Math.min(.5,e/1e3/2)),i=this.heightMap,o=this.heightOracle,{visibleTop:s,visibleBottom:a}=this,l=new Xn(i.lineAt(s-r*1e3,oe.ByHeight,o,0,0).from,i.lineAt(a+(1-r)*1e3,oe.ByHeight,o,0,0).to);if(t){let{head:c}=t.range;if(c<l.from||c>l.to){let h=Math.min(this.editorHeight,this.pixelViewport.bottom-this.pixelViewport.top),u=i.lineAt(c,oe.ByPos,o,0,0),f;t.y=="center"?f=(u.top+u.bottom)/2-h/2:t.y=="start"||t.y=="nearest"&&c<l.from?f=u.top:f=u.bottom-h,l=new Xn(i.lineAt(f-1e3/2,oe.ByHeight,o,0,0).from,i.lineAt(f+h+1e3/2,oe.ByHeight,o,0,0).to)}}return l}mapViewport(e,t){let r=t.mapPos(e.from,-1),i=t.mapPos(e.to,1);return new Xn(this.heightMap.lineAt(r,oe.ByPos,this.heightOracle,0,0).from,this.heightMap.lineAt(i,oe.ByPos,this.heightOracle,0,0).to)}viewportIsAppropriate({from:e,to:t},r=0){if(!this.inView)return!0;let{top:i}=this.heightMap.lineAt(e,oe.ByPos,this.heightOracle,0,0),{bottom:o}=this.heightMap.lineAt(t,oe.ByPos,this.heightOracle,0,0),{visibleTop:s,visibleBottom:a}=this;return(e==0||i<=s-Math.max(10,Math.min(-r,250)))&&(t==this.state.doc.length||o>=a+Math.max(10,Math.min(r,250)))&&i>s-2*1e3&&o<a+2*1e3}mapLineGaps(e,t){if(!e.length||t.empty)return e;let r=[];for(let i of e)t.touchesRange(i.from,i.to)||r.push(new qr(t.mapPos(i.from),t.mapPos(i.to),i.size,i.displaySize));return r}ensureLineGaps(e,t){let r=this.heightOracle.lineWrapping,i=r?1e4:2e3,o=i>>1,s=i<<1;if(this.defaultTextDirection!=je.LTR&&!r)return[];let a=[],l=(h,u,f,p)=>{if(u-h<o)return;let g=this.state.selection.main,b=[g.from];g.empty||b.push(g.to);for(let v of b)if(v>h&&v<u){l(h,v-10,f,p),l(v+10,u,f,p);return}let x=F0(e,v=>v.from>=f.from&&v.to<=f.to&&Math.abs(v.from-h)<o&&Math.abs(v.to-u)<o&&!b.some(w=>v.from<w&&v.to>w));if(!x){if(u<f.to&&t&&r&&t.visibleRanges.some(y=>y.from<=u&&y.to>=u)){let y=t.moveToLineBoundary(T.cursor(u),!1,!0).head;y>h&&(u=y)}let v=this.gapSize(f,h,u,p),w=r||v<2e6?v:2e6;x=new qr(h,u,v,w)}a.push(x)},c=h=>{if(h.length<s||h.type!=nt.Text)return;let u=N0(h.from,h.to,this.stateDeco);if(u.total<s)return;let f=this.scrollTarget?this.scrollTarget.range.head:null,p,g;if(r){let b=i/this.heightOracle.lineLength*this.heightOracle.lineHeight,x,v;if(f!=null){let w=Zn(u,f),y=((this.visibleBottom-this.visibleTop)/2+b)/h.height;x=w-y,v=w+y}else x=(this.visibleTop-h.top-b)/h.height,v=(this.visibleBottom-h.top+b)/h.height;p=_n(u,x),g=_n(u,v)}else{let b=u.total*this.heightOracle.charWidth,x=i*this.heightOracle.charWidth,v=0;if(b>2e6)for(let S of e)S.from>=h.from&&S.from<h.to&&S.size!=S.displaySize&&S.from*this.heightOracle.charWidth+v<this.pixelViewport.left&&(v=S.size-S.displaySize);let w=this.pixelViewport.left+v,y=this.pixelViewport.right+v,C,k;if(f!=null){let S=Zn(u,f),A=((y-w)/2+x)/b;C=S-A,k=S+A}else C=(w-x)/b,k=(y+x)/b;p=_n(u,C),g=_n(u,k)}p>h.from&&l(h.from,p,h,u),g<h.to&&l(g,h.to,h,u)};for(let h of this.viewportLines)Array.isArray(h.type)?h.type.forEach(c):c(h);return a}gapSize(e,t,r,i){let o=Zn(i,r)-Zn(i,t);return this.heightOracle.lineWrapping?e.height*o:i.total*this.heightOracle.charWidth*o}updateLineGaps(e){qr.same(e,this.lineGaps)||(this.lineGaps=e,this.lineGapDeco=Re.set(e.map(t=>t.draw(this,this.heightOracle.lineWrapping))))}computeVisibleRanges(e){let t=this.stateDeco;this.lineGaps.length&&(t=t.concat(this.lineGapDeco));let r=[];ae.spans(t,this.viewport.from,this.viewport.to,{span(o,s){r.push({from:o,to:s})},point(){}},20);let i=0;if(r.length!=this.visibleRanges.length)i=12;else for(let o=0;o<r.length&&!(i&8);o++){let s=this.visibleRanges[o],a=r[o];(s.from!=a.from||s.to!=a.to)&&(i|=4,e&&e.mapPos(s.from,-1)==a.from&&e.mapPos(s.to,1)==a.to||(i|=8))}return this.visibleRanges=r,i}lineBlockAt(e){return e>=this.viewport.from&&e<=this.viewport.to&&this.viewportLines.find(t=>t.from<=e&&t.to>=e)||xn(this.heightMap.lineAt(e,oe.ByPos,this.heightOracle,0,0),this.scaler)}lineBlockAtHeight(e){return e>=this.viewportLines[0].top&&e<=this.viewportLines[this.viewportLines.length-1].bottom&&this.viewportLines.find(t=>t.top<=e&&t.bottom>=e)||xn(this.heightMap.lineAt(this.scaler.fromDOM(e),oe.ByHeight,this.heightOracle,0,0),this.scaler)}scrollAnchorAt(e){let t=this.lineBlockAtHeight(e+8);return t.from>=this.viewport.from||this.viewportLines[0].top-e>200?t:this.viewportLines[0]}elementAtHeight(e){return xn(this.heightMap.blockAt(this.scaler.fromDOM(e),this.heightOracle,0,0),this.scaler)}get docHeight(){return this.scaler.toDOM(this.heightMap.height)}get contentHeight(){return this.docHeight+this.paddingTop+this.paddingBottom}}class Xn{constructor(e,t){this.from=e,this.to=t}}function N0(n,e,t){let r=[],i=n,o=0;return ae.spans(t,n,e,{span(){},point(s,a){s>i&&(r.push({from:i,to:s}),o+=s-i),i=a}},20),i<e&&(r.push({from:i,to:e}),o+=e-i),{total:o,ranges:r}}function _n({total:n,ranges:e},t){if(t<=0)return e[0].from;if(t>=1)return e[e.length-1].to;let r=Math.floor(n*t);for(let i=0;;i++){let{from:o,to:s}=e[i],a=s-o;if(r<=a)return o+r;r-=a}}function Zn(n,e){let t=0;for(let{from:r,to:i}of n.ranges){if(e<=i){t+=e-r;break}t+=i-r}return t/n.total}function F0(n,e){for(let t of n)if(e(t))return t}const Qs={toDOM(n){return n},fromDOM(n){return n},scale:1,eq(n){return n==this}};class Lo{constructor(e,t,r){let i=0,o=0,s=0;this.viewports=r.map(({from:a,to:l})=>{let c=t.lineAt(a,oe.ByPos,e,0,0).top,h=t.lineAt(l,oe.ByPos,e,0,0).bottom;return i+=h-c,{from:a,to:l,top:c,bottom:h,domTop:0,domBottom:0}}),this.scale=(7e6-i)/(t.height-i);for(let a of this.viewports)a.domTop=s+(a.top-o)*this.scale,s=a.domBottom=a.domTop+(a.bottom-a.top),o=a.bottom}toDOM(e){for(let t=0,r=0,i=0;;t++){let o=t<this.viewports.length?this.viewports[t]:null;if(!o||e<o.top)return i+(e-r)*this.scale;if(e<=o.bottom)return o.domTop+(e-o.top);r=o.bottom,i=o.domBottom}}fromDOM(e){for(let t=0,r=0,i=0;;t++){let o=t<this.viewports.length?this.viewports[t]:null;if(!o||e<o.domTop)return r+(e-i)/this.scale;if(e<=o.domBottom)return o.top+(e-o.domTop);r=o.bottom,i=o.domBottom}}eq(e){return e instanceof Lo?this.scale==e.scale&&this.viewports.length==e.viewports.length&&this.viewports.every((t,r)=>t.from==e.viewports[r].from&&t.to==e.viewports[r].to):!1}}function xn(n,e){if(e.scale==1)return n;let t=e.toDOM(n.top),r=e.toDOM(n.bottom);return new et(n.from,n.length,t,r-t,Array.isArray(n._content)?n._content.map(i=>xn(i,e)):n._content)}const er=H.define({combine:n=>n.join(" ")}),Pi=H.define({combine:n=>n.indexOf(!0)>-1}),Li=Qt.newName(),qh=Qt.newName(),Kh=Qt.newName(),Uh={"&light":"."+qh,"&dark":"."+Kh};function zi(n,e,t){return new Qt(e,{finish(r){return/&/.test(r)?r.replace(/&\w*/,i=>{if(i=="&")return n;if(!t||!t[i])throw new RangeError(`Unsupported selector: ${i}`);return t[i]}):n+" "+r}})}const H0=zi("."+Li,{"&":{position:"relative !important",boxSizing:"border-box","&.cm-focused":{outline:"1px dotted #212121"},display:"flex !important",flexDirection:"column"},".cm-scroller":{display:"flex !important",alignItems:"flex-start !important",fontFamily:"monospace",lineHeight:1.4,height:"100%",overflowX:"auto",position:"relative",zIndex:0,overflowAnchor:"none"},".cm-content":{margin:0,flexGrow:2,flexShrink:0,display:"block",whiteSpace:"pre",wordWrap:"normal",boxSizing:"border-box",minHeight:"100%",padding:"4px 0",outline:"none","&[contenteditable=true]":{WebkitUserModify:"read-write-plaintext-only"}},".cm-lineWrapping":{whiteSpace_fallback:"pre-wrap",whiteSpace:"break-spaces",wordBreak:"break-word",overflowWrap:"anywhere",flexShrink:1},"&light .cm-content":{caretColor:"black"},"&dark .cm-content":{caretColor:"white"},".cm-line":{display:"block",padding:"0 2px 0 6px"},".cm-layer":{position:"absolute",left:0,top:0,contain:"size style","& > *":{position:"absolute"}},"&light .cm-selectionBackground":{background:"#d9d9d9"},"&dark .cm-selectionBackground":{background:"#222"},"&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#d7d4f0"},"&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#233"},".cm-cursorLayer":{pointerEvents:"none"},"&.cm-focused > .cm-scroller > .cm-cursorLayer":{animation:"steps(1) cm-blink 1.2s infinite"},"@keyframes cm-blink":{"0%":{},"50%":{opacity:0},"100%":{}},"@keyframes cm-blink2":{"0%":{},"50%":{opacity:0},"100%":{}},".cm-cursor, .cm-dropCursor":{borderLeft:"1.2px solid black",marginLeft:"-0.6px",pointerEvents:"none"},".cm-cursor":{display:"none"},"&dark .cm-cursor":{borderLeftColor:"#ddd"},".cm-dropCursor":{position:"absolute"},"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor":{display:"block"},".cm-iso":{unicodeBidi:"isolate"},".cm-announced":{position:"fixed",top:"-10000px"},"@media print":{".cm-announced":{display:"none"}},"&light .cm-activeLine":{backgroundColor:"#cceeff44"},"&dark .cm-activeLine":{backgroundColor:"#99eeff33"},"&light .cm-specialChar":{color:"red"},"&dark .cm-specialChar":{color:"#f78"},".cm-gutters":{flexShrink:0,display:"flex",height:"100%",boxSizing:"border-box",zIndex:200},".cm-gutters-before":{insetInlineStart:0},".cm-gutters-after":{insetInlineEnd:0},"&light .cm-gutters":{backgroundColor:"#f5f5f5",color:"#6c6c6c",border:"0px solid #ddd","&.cm-gutters-before":{borderRightWidth:"1px"},"&.cm-gutters-after":{borderLeftWidth:"1px"}},"&dark .cm-gutters":{backgroundColor:"#333338",color:"#ccc"},".cm-gutter":{display:"flex !important",flexDirection:"column",flexShrink:0,boxSizing:"border-box",minHeight:"100%",overflow:"hidden"},".cm-gutterElement":{boxSizing:"border-box"},".cm-lineNumbers .cm-gutterElement":{padding:"0 3px 0 5px",minWidth:"20px",textAlign:"right",whiteSpace:"nowrap"},"&light .cm-activeLineGutter":{backgroundColor:"#e2f2ff"},"&dark .cm-activeLineGutter":{backgroundColor:"#222227"},".cm-panels":{boxSizing:"border-box",position:"sticky",left:0,right:0,zIndex:300},"&light .cm-panels":{backgroundColor:"#f5f5f5",color:"black"},"&light .cm-panels-top":{borderBottom:"1px solid #ddd"},"&light .cm-panels-bottom":{borderTop:"1px solid #ddd"},"&dark .cm-panels":{backgroundColor:"#333338",color:"white"},".cm-dialog":{padding:"2px 19px 4px 6px",position:"relative","& label":{fontSize:"80%"}},".cm-dialog-close":{position:"absolute",top:"3px",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",fontSize:"14px",padding:"0"},".cm-tab":{display:"inline-block",overflow:"hidden",verticalAlign:"bottom"},".cm-widgetBuffer":{verticalAlign:"text-top",height:"1em",width:0,display:"inline"},".cm-placeholder":{color:"#888",display:"inline-block",verticalAlign:"top",userSelect:"none"},".cm-highlightSpace":{backgroundImage:"radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",backgroundPosition:"center"},".cm-highlightTab":{backgroundImage:`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,backgroundSize:"auto 100%",backgroundPosition:"right 90%",backgroundRepeat:"no-repeat"},".cm-trailingSpace":{backgroundColor:"#ff332255"},".cm-button":{verticalAlign:"middle",color:"inherit",fontSize:"70%",padding:".2em 1em",borderRadius:"1px"},"&light .cm-button":{backgroundImage:"linear-gradient(#eff1f5, #d9d9df)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#b4b4b4, #d0d3d6)"}},"&dark .cm-button":{backgroundImage:"linear-gradient(#393939, #111)",border:"1px solid #888","&:active":{backgroundImage:"linear-gradient(#111, #333)"}},".cm-textfield":{verticalAlign:"middle",color:"inherit",fontSize:"70%",border:"1px solid silver",padding:".2em .5em"},"&light .cm-textfield":{backgroundColor:"white"},"&dark .cm-textfield":{border:"1px solid #555",backgroundColor:"inherit"}},Uh),W0={childList:!0,characterData:!0,subtree:!0,attributes:!0,characterDataOldValue:!0},Kr=D.ie&&D.ie_version<=11;class q0{constructor(e){this.view=e,this.active=!1,this.editContext=null,this.selectionRange=new $m,this.selectionChanged=!1,this.delayedFlush=-1,this.resizeTimeout=-1,this.queue=[],this.delayedAndroidKey=null,this.flushingAndroidKey=-1,this.lastChange=0,this.scrollTargets=[],this.intersection=null,this.resizeScroll=null,this.intersecting=!1,this.gapIntersection=null,this.gaps=[],this.printQuery=null,this.parentCheck=-1,this.dom=e.contentDOM,this.observer=new MutationObserver(t=>{for(let r of t)this.queue.push(r);(D.ie&&D.ie_version<=11||D.ios&&e.composing)&&t.some(r=>r.type=="childList"&&r.removedNodes.length||r.type=="characterData"&&r.oldValue.length>r.target.nodeValue.length)?this.flushSoon():this.flush()}),window.EditContext&&D.android&&e.constructor.EDIT_CONTEXT!==!1&&!(D.chrome&&D.chrome_version<126)&&(this.editContext=new U0(e),e.state.facet(at)&&(e.contentDOM.editContext=this.editContext.editContext)),Kr&&(this.onCharData=t=>{this.queue.push({target:t.target,type:"characterData",oldValue:t.prevValue}),this.flushSoon()}),this.onSelectionChange=this.onSelectionChange.bind(this),this.onResize=this.onResize.bind(this),this.onPrint=this.onPrint.bind(this),this.onScroll=this.onScroll.bind(this),window.matchMedia&&(this.printQuery=window.matchMedia("print")),typeof ResizeObserver=="function"&&(this.resizeScroll=new ResizeObserver(()=>{var t;((t=this.view.docView)===null||t===void 0?void 0:t.lastUpdate)<Date.now()-75&&this.onResize()}),this.resizeScroll.observe(e.scrollDOM)),this.addWindowListeners(this.win=e.win),this.start(),typeof IntersectionObserver=="function"&&(this.intersection=new IntersectionObserver(t=>{this.parentCheck<0&&(this.parentCheck=setTimeout(this.listenForScroll.bind(this),1e3)),t.length>0&&t[t.length-1].intersectionRatio>0!=this.intersecting&&(this.intersecting=!this.intersecting,this.intersecting!=this.view.inView&&this.onScrollChanged(document.createEvent("Event")))},{threshold:[0,.001]}),this.intersection.observe(this.dom),this.gapIntersection=new IntersectionObserver(t=>{t.length>0&&t[t.length-1].intersectionRatio>0&&this.onScrollChanged(document.createEvent("Event"))},{})),this.listenForScroll(),this.readSelectionRange()}onScrollChanged(e){this.view.inputState.runHandlers("scroll",e),this.intersecting&&this.view.measure()}onScroll(e){this.intersecting&&this.flush(!1),this.editContext&&this.view.requestMeasure(this.editContext.measureReq),this.onScrollChanged(e)}onResize(){this.resizeTimeout<0&&(this.resizeTimeout=setTimeout(()=>{this.resizeTimeout=-1,this.view.requestMeasure()},50))}onPrint(e){(e.type=="change"||!e.type)&&!e.matches||(this.view.viewState.printing=!0,this.view.measure(),setTimeout(()=>{this.view.viewState.printing=!1,this.view.requestMeasure()},500))}updateGaps(e){if(this.gapIntersection&&(e.length!=this.gaps.length||this.gaps.some((t,r)=>t!=e[r]))){this.gapIntersection.disconnect();for(let t of e)this.gapIntersection.observe(t);this.gaps=e}}onSelectionChange(e){let t=this.selectionChanged;if(!this.readSelectionRange()||this.delayedAndroidKey)return;let{view:r}=this,i=this.selectionRange;if(r.state.facet(at)?r.root.activeElement!=this.dom:!ir(this.dom,i))return;let o=i.anchorNode&&r.docView.nearest(i.anchorNode);if(o&&o.ignoreEvent(e)){t||(this.selectionChanged=!1);return}(D.ie&&D.ie_version<=11||D.android&&D.chrome)&&!r.state.selection.main.empty&&i.focusNode&&yn(i.focusNode,i.focusOffset,i.anchorNode,i.anchorOffset)?this.flushSoon():this.flush(!1)}readSelectionRange(){let{view:e}=this,t=jn(e.root);if(!t)return!1;let r=D.safari&&e.root.nodeType==11&&e.root.activeElement==this.dom&&K0(this.view,t)||t;if(!r||this.selectionRange.eq(r))return!1;let i=ir(this.dom,r);return i&&!this.selectionChanged&&e.inputState.lastFocusTime>Date.now()-200&&e.inputState.lastTouchTime<Date.now()-300&&Sm(this.dom,r)?(this.view.inputState.lastFocusTime=0,e.docView.updateSelection(),!1):(this.selectionRange.setRange(r),i&&(this.selectionChanged=!0),!0)}setSelectionRange(e,t){this.selectionRange.set(e.node,e.offset,t.node,t.offset),this.selectionChanged=!1}clearSelectionRange(){this.selectionRange.set(null,0,null,0)}listenForScroll(){this.parentCheck=-1;let e=0,t=null;for(let r=this.dom;r;)if(r.nodeType==1)!t&&e<this.scrollTargets.length&&this.scrollTargets[e]==r?e++:t||(t=this.scrollTargets.slice(0,e)),t&&t.push(r),r=r.assignedSlot||r.parentNode;else if(r.nodeType==11)r=r.host;else break;if(e<this.scrollTargets.length&&!t&&(t=this.scrollTargets.slice(0,e)),t){for(let r of this.scrollTargets)r.removeEventListener("scroll",this.onScroll);for(let r of this.scrollTargets=t)r.addEventListener("scroll",this.onScroll)}}ignore(e){if(!this.active)return e();try{return this.stop(),e()}finally{this.start(),this.clear()}}start(){this.active||(this.observer.observe(this.dom,W0),Kr&&this.dom.addEventListener("DOMCharacterDataModified",this.onCharData),this.active=!0)}stop(){this.active&&(this.active=!1,this.observer.disconnect(),Kr&&this.dom.removeEventListener("DOMCharacterDataModified",this.onCharData))}clear(){this.processRecords(),this.queue.length=0,this.selectionChanged=!1}delayAndroidKey(e,t){var r;if(!this.delayedAndroidKey){let i=()=>{let o=this.delayedAndroidKey;o&&(this.clearDelayedAndroidKey(),this.view.inputState.lastKeyCode=o.keyCode,this.view.inputState.lastKeyTime=Date.now(),!this.flush()&&o.force&&Ht(this.dom,o.key,o.keyCode))};this.flushingAndroidKey=this.view.win.requestAnimationFrame(i)}(!this.delayedAndroidKey||e=="Enter")&&(this.delayedAndroidKey={key:e,keyCode:t,force:this.lastChange<Date.now()-50||!!(!((r=this.delayedAndroidKey)===null||r===void 0)&&r.force)})}clearDelayedAndroidKey(){this.win.cancelAnimationFrame(this.flushingAndroidKey),this.delayedAndroidKey=null,this.flushingAndroidKey=-1}flushSoon(){this.delayedFlush<0&&(this.delayedFlush=this.view.win.requestAnimationFrame(()=>{this.delayedFlush=-1,this.flush()}))}forceFlush(){this.delayedFlush>=0&&(this.view.win.cancelAnimationFrame(this.delayedFlush),this.delayedFlush=-1),this.flush()}pendingRecords(){for(let e of this.observer.takeRecords())this.queue.push(e);return this.queue}processRecords(){let e=this.pendingRecords();e.length&&(this.queue=[]);let t=-1,r=-1,i=!1;for(let o of e){let s=this.readMutation(o);s&&(s.typeOver&&(i=!0),t==-1?{from:t,to:r}=s:(t=Math.min(s.from,t),r=Math.max(s.to,r)))}return{from:t,to:r,typeOver:i}}readChange(){let{from:e,to:t,typeOver:r}=this.processRecords(),i=this.selectionChanged&&ir(this.dom,this.selectionRange);if(e<0&&!i)return null;e>-1&&(this.lastChange=Date.now()),this.view.inputState.lastFocusTime=0,this.selectionChanged=!1;let o=new a0(this.view,e,t,r);return this.view.docView.domChanged={newSel:o.newSel?o.newSel.main:null},o}flush(e=!0){if(this.delayedFlush>=0||this.delayedAndroidKey)return!1;e&&this.readSelectionRange();let t=this.readChange();if(!t)return this.view.requestMeasure(),!1;let r=this.view.state,i=Ph(this.view,t);return this.view.state==r&&(t.domChanged||t.newSel&&!t.newSel.main.eq(this.view.state.selection.main))&&this.view.update([]),i}readMutation(e){let t=this.view.docView.nearest(e.target);if(!t||t.ignoreMutation(e))return null;if(t.markDirty(e.type=="attributes"),e.type=="attributes"&&(t.flags|=4),e.type=="childList"){let r=Js(t,e.previousSibling||e.target.previousSibling,-1),i=Js(t,e.nextSibling||e.target.nextSibling,1);return{from:r?t.posAfter(r):t.posAtStart,to:i?t.posBefore(i):t.posAtEnd,typeOver:!1}}else return e.type=="characterData"?{from:t.posAtStart,to:t.posAtEnd,typeOver:e.target.nodeValue==e.oldValue}:null}setWindow(e){e!=this.win&&(this.removeWindowListeners(this.win),this.win=e,this.addWindowListeners(this.win))}addWindowListeners(e){e.addEventListener("resize",this.onResize),this.printQuery?this.printQuery.addEventListener?this.printQuery.addEventListener("change",this.onPrint):this.printQuery.addListener(this.onPrint):e.addEventListener("beforeprint",this.onPrint),e.addEventListener("scroll",this.onScroll),e.document.addEventListener("selectionchange",this.onSelectionChange)}removeWindowListeners(e){e.removeEventListener("scroll",this.onScroll),e.removeEventListener("resize",this.onResize),this.printQuery?this.printQuery.removeEventListener?this.printQuery.removeEventListener("change",this.onPrint):this.printQuery.removeListener(this.onPrint):e.removeEventListener("beforeprint",this.onPrint),e.document.removeEventListener("selectionchange",this.onSelectionChange)}update(e){this.editContext&&(this.editContext.update(e),e.startState.facet(at)!=e.state.facet(at)&&(e.view.contentDOM.editContext=e.state.facet(at)?this.editContext.editContext:null))}destroy(){var e,t,r;this.stop(),(e=this.intersection)===null||e===void 0||e.disconnect(),(t=this.gapIntersection)===null||t===void 0||t.disconnect(),(r=this.resizeScroll)===null||r===void 0||r.disconnect();for(let i of this.scrollTargets)i.removeEventListener("scroll",this.onScroll);this.removeWindowListeners(this.win),clearTimeout(this.parentCheck),clearTimeout(this.resizeTimeout),this.win.cancelAnimationFrame(this.delayedFlush),this.win.cancelAnimationFrame(this.flushingAndroidKey),this.editContext&&(this.view.contentDOM.editContext=null,this.editContext.destroy())}}function Js(n,e,t){for(;e;){let r=ie.get(e);if(r&&r.parent==n)return r;let i=e.parentNode;e=i!=n.dom?i:t>0?e.nextSibling:e.previousSibling}return null}function Xs(n,e){let t=e.startContainer,r=e.startOffset,i=e.endContainer,o=e.endOffset,s=n.docView.domAtPos(n.state.selection.main.anchor);return yn(s.node,s.offset,i,o)&&([t,r,i,o]=[i,o,t,r]),{anchorNode:t,anchorOffset:r,focusNode:i,focusOffset:o}}function K0(n,e){if(e.getComposedRanges){let i=e.getComposedRanges(n.root)[0];if(i)return Xs(n,i)}let t=null;function r(i){i.preventDefault(),i.stopImmediatePropagation(),t=i.getTargetRanges()[0]}return n.contentDOM.addEventListener("beforeinput",r,!0),n.dom.ownerDocument.execCommand("indent"),n.contentDOM.removeEventListener("beforeinput",r,!0),t?Xs(n,t):null}class U0{constructor(e){this.from=0,this.to=0,this.pendingContextChange=null,this.handlers=Object.create(null),this.composing=null,this.resetRange(e.state);let t=this.editContext=new window.EditContext({text:e.state.doc.sliceString(this.from,this.to),selectionStart:this.toContextPos(Math.max(this.from,Math.min(this.to,e.state.selection.main.anchor))),selectionEnd:this.toContextPos(e.state.selection.main.head)});this.handlers.textupdate=r=>{let i=e.state.selection.main,{anchor:o,head:s}=i,a=this.toEditorPos(r.updateRangeStart),l=this.toEditorPos(r.updateRangeEnd);e.inputState.composing>=0&&!this.composing&&(this.composing={contextBase:r.updateRangeStart,editorBase:a,drifted:!1});let c={from:a,to:l,insert:Q.of(r.text.split(`
`))};if(c.from==this.from&&o<this.from?c.from=o:c.to==this.to&&o>this.to&&(c.to=o),c.from==c.to&&!c.insert.length){let h=T.single(this.toEditorPos(r.selectionStart),this.toEditorPos(r.selectionEnd));h.main.eq(i)||e.dispatch({selection:h,userEvent:"select"});return}if((D.mac||D.android)&&c.from==s-1&&/^\. ?$/.test(r.text)&&e.contentDOM.getAttribute("autocorrect")=="off"&&(c={from:a,to:l,insert:Q.of([r.text.replace("."," ")])}),this.pendingContextChange=c,!e.state.readOnly){let h=this.to-this.from+(c.to-c.from+c.insert.length);Io(e,c,T.single(this.toEditorPos(r.selectionStart,h),this.toEditorPos(r.selectionEnd,h)))}this.pendingContextChange&&(this.revertPending(e.state),this.setSelection(e.state))},this.handlers.characterboundsupdate=r=>{let i=[],o=null;for(let s=this.toEditorPos(r.rangeStart),a=this.toEditorPos(r.rangeEnd);s<a;s++){let l=e.coordsForChar(s);o=l&&new DOMRect(l.left,l.top,l.right-l.left,l.bottom-l.top)||o||new DOMRect,i.push(o)}t.updateCharacterBounds(r.rangeStart,i)},this.handlers.textformatupdate=r=>{let i=[];for(let o of r.getTextFormats()){let s=o.underlineStyle,a=o.underlineThickness;if(s!="None"&&a!="None"){let l=this.toEditorPos(o.rangeStart),c=this.toEditorPos(o.rangeEnd);if(l<c){let h=`text-decoration: underline ${s=="Dashed"?"dashed ":s=="Squiggle"?"wavy ":""}${a=="Thin"?1:2}px`;i.push(Re.mark({attributes:{style:h}}).range(l,c))}}}e.dispatch({effects:Ah.of(Re.set(i))})},this.handlers.compositionstart=()=>{e.inputState.composing<0&&(e.inputState.composing=0,e.inputState.compositionFirstChange=!0)},this.handlers.compositionend=()=>{if(e.inputState.composing=-1,e.inputState.compositionFirstChange=null,this.composing){let{drifted:r}=this.composing;this.composing=null,r&&this.reset(e.state)}};for(let r in this.handlers)t.addEventListener(r,this.handlers[r]);this.measureReq={read:r=>{this.editContext.updateControlBounds(r.contentDOM.getBoundingClientRect());let i=jn(r.root);i&&i.rangeCount&&this.editContext.updateSelectionBounds(i.getRangeAt(0).getBoundingClientRect())}}}applyEdits(e){let t=0,r=!1,i=this.pendingContextChange;return e.changes.iterChanges((o,s,a,l,c)=>{if(r)return;let h=c.length-(s-o);if(i&&s>=i.to)if(i.from==o&&i.to==s&&i.insert.eq(c)){i=this.pendingContextChange=null,t+=h,this.to+=h;return}else i=null,this.revertPending(e.state);if(o+=t,s+=t,s<=this.from)this.from+=h,this.to+=h;else if(o<this.to){if(o<this.from||s>this.to||this.to-this.from+c.length>3e4){r=!0;return}this.editContext.updateText(this.toContextPos(o),this.toContextPos(s),c.toString()),this.to+=h}t+=h}),i&&!r&&this.revertPending(e.state),!r}update(e){let t=this.pendingContextChange,r=e.startState.selection.main;this.composing&&(this.composing.drifted||!e.changes.touchesRange(r.from,r.to)&&e.transactions.some(i=>!i.isUserEvent("input.type")&&i.changes.touchesRange(this.from,this.to)))?(this.composing.drifted=!0,this.composing.editorBase=e.changes.mapPos(this.composing.editorBase)):!this.applyEdits(e)||!this.rangeIsValid(e.state)?(this.pendingContextChange=null,this.reset(e.state)):(e.docChanged||e.selectionSet||t)&&this.setSelection(e.state),(e.geometryChanged||e.docChanged||e.selectionSet)&&e.view.requestMeasure(this.measureReq)}resetRange(e){let{head:t}=e.selection.main;this.from=Math.max(0,t-1e4),this.to=Math.min(e.doc.length,t+1e4)}reset(e){this.resetRange(e),this.editContext.updateText(0,this.editContext.text.length,e.doc.sliceString(this.from,this.to)),this.setSelection(e)}revertPending(e){let t=this.pendingContextChange;this.pendingContextChange=null,this.editContext.updateText(this.toContextPos(t.from),this.toContextPos(t.from+t.insert.length),e.doc.sliceString(t.from,t.to))}setSelection(e){let{main:t}=e.selection,r=this.toContextPos(Math.max(this.from,Math.min(this.to,t.anchor))),i=this.toContextPos(t.head);(this.editContext.selectionStart!=r||this.editContext.selectionEnd!=i)&&this.editContext.updateSelection(r,i)}rangeIsValid(e){let{head:t}=e.selection.main;return!(this.from>0&&t-this.from<500||this.to<e.doc.length&&this.to-t<500||this.to-this.from>1e4*3)}toEditorPos(e,t=this.to-this.from){e=Math.min(e,t);let r=this.composing;return r&&r.drifted?r.editorBase+(e-r.contextBase):e+this.from}toContextPos(e){let t=this.composing;return t&&t.drifted?t.contextBase+(e-t.editorBase):e-this.from}destroy(){for(let e in this.handlers)this.editContext.removeEventListener(e,this.handlers[e])}}class te{get state(){return this.viewState.state}get viewport(){return this.viewState.viewport}get visibleRanges(){return this.viewState.visibleRanges}get inView(){return this.viewState.inView}get composing(){return!!this.inputState&&this.inputState.composing>0}get compositionStarted(){return!!this.inputState&&this.inputState.composing>=0}get root(){return this._root}get win(){return this.dom.ownerDocument.defaultView||window}constructor(e={}){var t;this.plugins=[],this.pluginMap=new Map,this.editorAttrs={},this.contentAttrs={},this.bidiCache=[],this.destroyed=!1,this.updateState=2,this.measureScheduled=-1,this.measureRequests=[],this.contentDOM=document.createElement("div"),this.scrollDOM=document.createElement("div"),this.scrollDOM.tabIndex=-1,this.scrollDOM.className="cm-scroller",this.scrollDOM.appendChild(this.contentDOM),this.announceDOM=document.createElement("div"),this.announceDOM.className="cm-announced",this.announceDOM.setAttribute("aria-live","polite"),this.dom=document.createElement("div"),this.dom.appendChild(this.announceDOM),this.dom.appendChild(this.scrollDOM),e.parent&&e.parent.appendChild(this.dom);let{dispatch:r}=e;this.dispatchTransactions=e.dispatchTransactions||r&&(i=>i.forEach(o=>r(o,this)))||(i=>this.update(i)),this.dispatch=this.dispatch.bind(this),this._root=e.root||Cm(e.parent)||document,this.viewState=new Ys(e.state||se.create(e)),e.scrollTo&&e.scrollTo.is(Yn)&&(this.viewState.scrollTarget=e.scrollTo.value.clip(this.viewState.state)),this.plugins=this.state.facet(Nt).map(i=>new Fr(i));for(let i of this.plugins)i.update(this);this.observer=new q0(this),this.inputState=new u0(this),this.inputState.ensureHandlers(this.plugins),this.docView=new Rs(this),this.mountStyles(),this.updateAttrs(),this.updateState=0,this.requestMeasure(),!((t=document.fonts)===null||t===void 0)&&t.ready&&document.fonts.ready.then(()=>this.requestMeasure())}dispatch(...e){let t=e.length==1&&e[0]instanceof Me?e:e.length==1&&Array.isArray(e[0])?e[0]:[this.state.update(...e)];this.dispatchTransactions(t,this)}update(e){if(this.updateState!=0)throw new Error("Calls to EditorView.update are not allowed while an update is in progress");let t=!1,r=!1,i,o=this.state;for(let f of e){if(f.startState!=o)throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");o=f.state}if(this.destroyed){this.viewState.state=o;return}let s=this.hasFocus,a=0,l=null;e.some(f=>f.annotation(Nh))?(this.inputState.notifiedFocused=s,a=1):s!=this.inputState.notifiedFocused&&(this.inputState.notifiedFocused=s,l=Fh(o,s),l||(a=1));let c=this.observer.delayedAndroidKey,h=null;if(c?(this.observer.clearDelayedAndroidKey(),h=this.observer.readChange(),(h&&!this.state.doc.eq(o.doc)||!this.state.selection.eq(o.selection))&&(h=null)):this.observer.clear(),o.facet(se.phrases)!=this.state.facet(se.phrases))return this.setState(o);i=gr.create(this,o,e),i.flags|=a;let u=this.viewState.scrollTarget;try{this.updateState=2;for(let f of e){if(u&&(u=u.map(f.changes)),f.scrollIntoView){let{main:p}=f.state.selection;u=new Wt(p.empty?p:T.cursor(p.head,p.head>p.anchor?-1:1))}for(let p of f.effects)p.is(Yn)&&(u=p.value.clip(this.state))}this.viewState.update(i,u),this.bidiCache=br.update(this.bidiCache,i.changes),i.empty||(this.updatePlugins(i),this.inputState.update(i)),t=this.docView.update(i),this.state.facet(mn)!=this.styleModules&&this.mountStyles(),r=this.updateAttrs(),this.showAnnouncements(e),this.docView.updateSelection(t,e.some(f=>f.isUserEvent("select.pointer")))}finally{this.updateState=0}if(i.startState.facet(er)!=i.state.facet(er)&&(this.viewState.mustMeasureContent=!0),(t||r||u||this.viewState.mustEnforceCursorAssoc||this.viewState.mustMeasureContent)&&this.requestMeasure(),t&&this.docViewUpdate(),!i.empty)for(let f of this.state.facet(Oi))try{f(i)}catch(p){ct(this.state,p,"update listener")}(l||h)&&Promise.resolve().then(()=>{l&&this.state==l.startState&&this.dispatch(l),h&&!Ph(this,h)&&c.force&&Ht(this.contentDOM,c.key,c.keyCode)})}setState(e){if(this.updateState!=0)throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");if(this.destroyed){this.viewState.state=e;return}this.updateState=2;let t=this.hasFocus;try{for(let r of this.plugins)r.destroy(this);this.viewState=new Ys(e),this.plugins=e.facet(Nt).map(r=>new Fr(r)),this.pluginMap.clear();for(let r of this.plugins)r.update(this);this.docView.destroy(),this.docView=new Rs(this),this.inputState.ensureHandlers(this.plugins),this.mountStyles(),this.updateAttrs(),this.bidiCache=[]}finally{this.updateState=0}t&&this.focus(),this.requestMeasure()}updatePlugins(e){let t=e.startState.facet(Nt),r=e.state.facet(Nt);if(t!=r){let i=[];for(let o of r){let s=t.indexOf(o);if(s<0)i.push(new Fr(o));else{let a=this.plugins[s];a.mustUpdate=e,i.push(a)}}for(let o of this.plugins)o.mustUpdate!=e&&o.destroy(this);this.plugins=i,this.pluginMap.clear()}else for(let i of this.plugins)i.mustUpdate=e;for(let i=0;i<this.plugins.length;i++)this.plugins[i].update(this);t!=r&&this.inputState.ensureHandlers(this.plugins)}docViewUpdate(){for(let e of this.plugins){let t=e.value;if(t&&t.docViewUpdate)try{t.docViewUpdate(this)}catch(r){ct(this.state,r,"doc view update listener")}}}measure(e=!0){if(this.destroyed)return;if(this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.observer.delayedAndroidKey){this.measureScheduled=-1,this.requestMeasure();return}this.measureScheduled=0,e&&this.observer.forceFlush();let t=null,r=this.scrollDOM,i=r.scrollTop*this.scaleY,{scrollAnchorPos:o,scrollAnchorHeight:s}=this.viewState;Math.abs(i-this.viewState.scrollTop)>1&&(s=-1),this.viewState.scrollAnchorHeight=-1;try{for(let a=0;;a++){if(s<0)if(nh(r))o=-1,s=this.viewState.heightMap.height;else{let p=this.viewState.scrollAnchorAt(i);o=p.from,s=p.top}this.updateState=1;let l=this.viewState.measure(this);if(!l&&!this.measureRequests.length&&this.viewState.scrollTarget==null)break;if(a>5){console.warn(this.measureRequests.length?"Measure loop restarted more than 5 times":"Viewport failed to stabilize");break}let c=[];l&4||([this.measureRequests,c]=[c,this.measureRequests]);let h=c.map(p=>{try{return p.read(this)}catch(g){return ct(this.state,g),_s}}),u=gr.create(this,this.state,[]),f=!1;u.flags|=l,t?t.flags|=l:t=u,this.updateState=2,u.empty||(this.updatePlugins(u),this.inputState.update(u),this.updateAttrs(),f=this.docView.update(u),f&&this.docViewUpdate());for(let p=0;p<c.length;p++)if(h[p]!=_s)try{let g=c[p];g.write&&g.write(h[p],this)}catch(g){ct(this.state,g)}if(f&&this.docView.updateSelection(!0),!u.viewportChanged&&this.measureRequests.length==0){if(this.viewState.editorHeight)if(this.viewState.scrollTarget){this.docView.scrollIntoView(this.viewState.scrollTarget),this.viewState.scrollTarget=null,s=-1;continue}else{let p=(o<0?this.viewState.heightMap.height:this.viewState.lineBlockAt(o).top)-s;if(p>1||p<-1){i=i+p,r.scrollTop=i/this.scaleY,s=-1;continue}}break}}}finally{this.updateState=0,this.measureScheduled=-1}if(t&&!t.empty)for(let a of this.state.facet(Oi))a(t)}get themeClasses(){return Li+" "+(this.state.facet(Pi)?Kh:qh)+" "+this.state.facet(er)}updateAttrs(){let e=Zs(this,jh,{class:"cm-editor"+(this.hasFocus?" cm-focused ":" ")+this.themeClasses}),t={spellcheck:"false",autocorrect:"off",autocapitalize:"off",writingsuggestions:"false",translate:"no",contenteditable:this.state.facet(at)?"true":"false",class:"cm-content",style:`${D.tabSize}: ${this.state.tabSize}`,role:"textbox","aria-multiline":"true"};this.state.readOnly&&(t["aria-readonly"]="true"),Zs(this,Oo,t);let r=this.observer.ignore(()=>{let i=Ai(this.contentDOM,this.contentAttrs,t),o=Ai(this.dom,this.editorAttrs,e);return i||o});return this.editorAttrs=e,this.contentAttrs=t,r}showAnnouncements(e){let t=!0;for(let r of e)for(let i of r.effects)if(i.is(te.announce)){t&&(this.announceDOM.textContent=""),t=!1;let o=this.announceDOM.appendChild(document.createElement("div"));o.textContent=i.value}}mountStyles(){this.styleModules=this.state.facet(mn);let e=this.state.facet(te.cspNonce);Qt.mount(this.root,this.styleModules.concat(H0).reverse(),e?{nonce:e}:void 0)}readMeasured(){if(this.updateState==2)throw new Error("Reading the editor layout isn't allowed during an update");this.updateState==0&&this.measureScheduled>-1&&this.measure(!1)}requestMeasure(e){if(this.measureScheduled<0&&(this.measureScheduled=this.win.requestAnimationFrame(()=>this.measure())),e){if(this.measureRequests.indexOf(e)>-1)return;if(e.key!=null){for(let t=0;t<this.measureRequests.length;t++)if(this.measureRequests[t].key===e.key){this.measureRequests[t]=e;return}}this.measureRequests.push(e)}}plugin(e){let t=this.pluginMap.get(e);return(t===void 0||t&&t.plugin!=e)&&this.pluginMap.set(e,t=this.plugins.find(r=>r.plugin==e)||null),t&&t.update(this).value}get documentTop(){return this.contentDOM.getBoundingClientRect().top+this.viewState.paddingTop}get documentPadding(){return{top:this.viewState.paddingTop,bottom:this.viewState.paddingBottom}}get scaleX(){return this.viewState.scaleX}get scaleY(){return this.viewState.scaleY}elementAtHeight(e){return this.readMeasured(),this.viewState.elementAtHeight(e)}lineBlockAtHeight(e){return this.readMeasured(),this.viewState.lineBlockAtHeight(e)}get viewportLineBlocks(){return this.viewState.viewportLines}lineBlockAt(e){return this.viewState.lineBlockAt(e)}get contentHeight(){return this.viewState.contentHeight}moveByChar(e,t,r){return Wr(this,e,Is(this,e,t,r))}moveByGroup(e,t){return Wr(this,e,Is(this,e,t,r=>r0(this,e.head,r)))}visualLineSide(e,t){let r=this.bidiSpans(e),i=this.textDirectionAt(e.from),o=r[t?r.length-1:0];return T.cursor(o.side(t,i)+e.from,o.forward(!t,i)?1:-1)}moveToLineBoundary(e,t,r=!0){return n0(this,e,t,r)}moveVertically(e,t,r){return Wr(this,e,i0(this,e,t,r))}domAtPos(e){return this.docView.domAtPos(e)}posAtDOM(e,t=0){return this.docView.posFromDOM(e,t)}posAtCoords(e,t=!0){return this.readMeasured(),Ih(this,e,t)}coordsAtPos(e,t=1){this.readMeasured();let r=this.docView.coordsAt(e,t);if(!r||r.left==r.right)return r;let i=this.state.doc.lineAt(e),o=this.bidiSpans(i),s=o[mt.find(o,e-i.from,-1,t)];return Ar(r,s.dir==je.LTR==t>0)}coordsForChar(e){return this.readMeasured(),this.docView.coordsForChar(e)}get defaultCharacterWidth(){return this.viewState.heightOracle.charWidth}get defaultLineHeight(){return this.viewState.heightOracle.lineHeight}get textDirection(){return this.viewState.defaultTextDirection}textDirectionAt(e){return!this.state.facet(kh)||e<this.viewport.from||e>this.viewport.to?this.textDirection:(this.readMeasured(),this.docView.textDirectionAt(e))}get lineWrapping(){return this.viewState.heightOracle.lineWrapping}bidiSpans(e){if(e.length>G0)return bh(e.length);let t=this.textDirectionAt(e.from),r;for(let o of this.bidiCache)if(o.from==e.from&&o.dir==t&&(o.fresh||mh(o.isolates,r=js(this,e))))return o.order;r||(r=js(this,e));let i=Vm(e.text,t,r);return this.bidiCache.push(new br(e.from,e.to,t,r,!0,i)),i}get hasFocus(){var e;return(this.dom.ownerDocument.hasFocus()||D.safari&&((e=this.inputState)===null||e===void 0?void 0:e.lastContextMenu)>Date.now()-3e4)&&this.root.activeElement==this.contentDOM}focus(){this.observer.ignore(()=>{eh(this.contentDOM),this.docView.updateSelection()})}setRoot(e){this._root!=e&&(this._root=e,this.observer.setWindow((e.nodeType==9?e:e.ownerDocument).defaultView||window),this.mountStyles())}destroy(){this.root.activeElement==this.contentDOM&&this.contentDOM.blur();for(let e of this.plugins)e.destroy(this);this.plugins=[],this.inputState.destroy(),this.docView.destroy(),this.dom.remove(),this.observer.destroy(),this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.destroyed=!0}static scrollIntoView(e,t={}){return Yn.of(new Wt(typeof e=="number"?T.cursor(e):e,t.y,t.x,t.yMargin,t.xMargin))}scrollSnapshot(){let{scrollTop:e,scrollLeft:t}=this.scrollDOM,r=this.viewState.scrollAnchorAt(e);return Yn.of(new Wt(T.cursor(r.from),"start","start",r.top-e,t,!0))}setTabFocusMode(e){e==null?this.inputState.tabFocusMode=this.inputState.tabFocusMode<0?0:-1:typeof e=="boolean"?this.inputState.tabFocusMode=e?0:-1:this.inputState.tabFocusMode!=0&&(this.inputState.tabFocusMode=Date.now()+e)}static domEventHandlers(e){return Dn.define(()=>({}),{eventHandlers:e})}static domEventObservers(e){return Dn.define(()=>({}),{eventObservers:e})}static theme(e,t){let r=Qt.newName(),i=[er.of(r),mn.of(zi(`.${r}`,e))];return t&&t.dark&&i.push(Pi.of(!0)),i}static baseTheme(e){return om.lowest(mn.of(zi("."+Li,e,Uh)))}static findFromDOM(e){var t;let r=e.querySelector(".cm-content"),i=r&&ie.get(r)||ie.get(e);return((t=i?.rootView)===null||t===void 0?void 0:t.view)||null}}te.styleModule=mn;te.inputHandler=Ch;te.clipboardInputFilter=Do;te.clipboardOutputFilter=To;te.scrollHandler=Mh;te.focusChangeEffect=Sh;te.perLineTextDirection=kh;te.exceptionSink=$h;te.updateListener=Oi;te.editable=at;te.mouseSelectionStyle=yh;te.dragMovesSelection=wh;te.clickAddsSelectionRange=vh;te.decorations=Tn;te.outerDecorations=Rh;te.atomicRanges=Eo;te.bidiIsolatedRanges=Dh;te.scrollMargins=Th;te.darkTheme=Pi;te.cspNonce=H.define({combine:n=>n.length?n[0]:""});te.contentAttributes=Oo;te.editorAttributes=jh;te.lineWrapping=te.contentAttributes.of({class:"cm-lineWrapping"});te.announce=pe.define();const G0=4096,_s={};class br{constructor(e,t,r,i,o,s){this.from=e,this.to=t,this.dir=r,this.isolates=i,this.fresh=o,this.order=s}static update(e,t){if(t.empty&&!e.some(o=>o.fresh))return e;let r=[],i=e.length?e[e.length-1].dir:je.LTR;for(let o=Math.max(0,e.length-10);o<e.length;o++){let s=e[o];s.dir==i&&!t.touchesRange(s.from,s.to)&&r.push(new br(t.mapPos(s.from,1),t.mapPos(s.to,-1),s.dir,s.isolates,!1,s.order))}return r}}function Zs(n,e,t){for(let r=n.state.facet(e),i=r.length-1;i>=0;i--){let o=r[i],s=typeof o=="function"?o(n):o;s&&Mi(s,t)}return t}class en extends Yt{compare(e){return this==e||this.constructor==e.constructor&&this.eq(e)}eq(e){return!1}destroy(e){}}en.prototype.elementClass="";en.prototype.toDOM=void 0;en.prototype.mapMode=Be.TrackBefore;en.prototype.startSide=en.prototype.endSide=-1;en.prototype.point=!0;const Gh=pe.define(),Yh=pe.define(),Y0=Re.mark({attributes:{style:"background-color: yellow; color: black"}}),Q0=Pt.define({create(){return Re.none},update(n,e){return n=n.map(e.changes),e.effects.forEach(t=>{t.is(Gh)?n=n.update({add:t.value,sort:!0}):t.is(Yh)&&(n=n.update({filter:t.value}))}),n},provide:n=>te.decorations.from(n)});m.forwardRef(({hasError:n,required:e,id:t,value:r="",disabled:i=!1,onChange:o=()=>null,...s},a)=>{const l=m.useRef(),c=m.useRef(),h=m.useRef(),{error:u,...f}=Fe("JsonInput"),p=!!u||n,g=f.id??t,b=f.required||e;let x;u?x=`${g}-error`:f.hint&&(x=`${g}-hint`);const v=z=>{var P,G;const V=(P=c.current)==null?void 0:P.doc;if(V){const{text:I,to:B}=V.line(z),_=B-I.trimStart().length;B>_&&((G=h.current)==null||G.dispatch({effects:Gh.of([Y0.range(_,B)])}))}},w=()=>{var z,P;const G=(z=c.current)==null?void 0:z.doc;if(G){const V=G.length||0;(P=h.current)==null||P.dispatch({effects:Yh.of((I,B)=>B<=0||I>=V)})}},y=({state:z,view:P})=>{h.current=P,c.current=z,w();const G=Id()(P);G.length&&v(z.doc.lineAt(G[0].from).number)},C=(z,P)=>{y(P),o(z)},k=(z,P)=>{h.current=z,c.current=P,y({view:z,state:P})},{setContainer:S,view:A}=dd({value:r,onCreateEditor:k,container:l.current,editable:!i,extensions:[ud(),Q0],onChange:C,theme:"dark",basicSetup:{lineNumbers:!0,bracketMatching:!0,closeBrackets:!0,indentOnInput:!0,syntaxHighlighting:!0,highlightSelectionMatches:!0,tabSize:2}}),L=Pe(l,S);return m.useImperativeHandle(a,()=>({...A?.dom,focus(){A&&A.focus()},scrollIntoView(z){A&&A.dom.scrollIntoView(z)}}),[A]),d.jsx(J0,{ref:L,$disabled:i,$hasError:p,alignItems:"stretch",hasRadius:!0,"aria-required":b,id:g,"aria-describedby":x,...s})});const J0=$(j)`
  font-size: ${({theme:n})=>n.fontSizes[3]};
  line-height: ${({theme:n})=>n.lineHeights[6]};

  ${({theme:n})=>n.breakpoints.medium} {
    font-size: ${({theme:n})=>n.fontSizes[2]};
    line-height: ${({theme:n})=>n.lineHeights[2]};
  }
  .cm-editor {
    /** 
     * Hard coded since the color is the same between themes,
     * theme.colors.neutral800 changes between themes 
     */
    background-color: #32324d;
    width: 100%;
    outline: none;
    cursor: ${({$disabled:n})=>n?"not-allowed":"text"};
  }

  .cm-scroller {
    border: 1px solid ${({theme:n,$hasError:e})=>e?n.colors.danger600:n.colors.neutral200};
    /* inputFocusStyle will receive hasError prop */
    ${yt()}
  }

  .cm-editor,
  .cm-scroller {
    border-radius: ${({theme:n})=>n.borderRadius};
  }

  .cm-gutters,
  .cm-activeLineGutter {
    /** 
     * Hard coded since the color is the same between themes,
     * theme.colors.neutral700 changes between themes 
     */
    background-color: #4a4a6a;
  }
`,X0=Te(({disabled:n,...e},t)=>d.jsx(oi,{ref:t,tag:an,tabIndex:n?-1:void 0,disabled:n,...e}));$(M)`
  // To prevent global outline on focus visible to force an outline when Main is focused
  &:focus-visible {
    outline: none;
  }
`;$(M)`
  text-decoration: none;

  &:focus {
    left: ${({theme:n})=>n.spaces[3]};
    top: ${({theme:n})=>n.spaces[3]};
  }
`;m.forwardRef((n,e)=>d.jsx(fd,{...n,asChild:!0,ref:e}));m.forwardRef((n,e)=>d.jsx(pd,{children:d.jsx(_0,{children:d.jsx(Z0,{ref:e,...n})})}));const _0=$(gd)`
  background: ${n=>Sl(n.theme.colors.neutral800,.2)};
  position: fixed;
  inset: 0;
  z-index: ${n=>n.theme.zIndices.overlay};
  will-change: opacity;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${de.overlayFadeIn} ${n=>n.theme.motion.timings[200]}
      ${n=>n.theme.motion.easings.authenticMotion};
  }
`,Z0=$(md)`
  max-width: 83rem;
  max-height: 90vh;
  height: auto;
  width: calc(100% - ${({theme:n})=>n.spaces[8]});
  overflow: hidden;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  border-radius: ${n=>n.theme.borderRadius};
  background-color: ${n=>n.theme.colors.neutral0};
  box-shadow: ${n=>n.theme.shadows.popupShadow};
  z-index: ${n=>n.theme.zIndices.modal};

  ${({theme:n})=>n.breakpoints.medium} {
    width: calc(100% - ${({theme:n})=>n.spaces[9]});
  }
  > form {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  @media (prefers-reduced-motion: no-preference) {
    &[data-state='open'] {
      animation-duration: ${n=>n.theme.motion.timings[200]};
      animation-timing-function: ${n=>n.theme.motion.easings.authenticMotion};
      animation-name: ${de.modalPopIn};
    }

    &[data-state='closed'] {
      animation-duration: ${n=>n.theme.motion.timings[120]};
      animation-timing-function: ${n=>n.theme.motion.easings.easeOutQuad};
      animation-name: ${de.modalPopOut};
    }
  }
`,eb=m.forwardRef((n,e)=>d.jsx(bd,{...n,asChild:!0,ref:e}));m.forwardRef(({children:n,closeLabel:e="Close modal",...t},r)=>d.jsxs(tb,{ref:r,padding:4,paddingLeft:5,paddingRight:5,background:"neutral100",justifyContent:"space-between",...t,tag:"header",children:[n,d.jsx(eb,{children:d.jsx(xt,{withTooltip:!1,label:e,children:d.jsx(nn,{})})})]}));const tb=$(j)`
  border-bottom: solid 1px ${n=>n.theme.colors.neutral150};
`;m.forwardRef((n,e)=>d.jsx(xd,{asChild:!0,children:d.jsx(O,{tag:"h2",variant:"omega",fontWeight:"bold",ref:e,...n})}));m.forwardRef(({children:n,...e},t)=>d.jsx(nb,{ref:t,...e,children:n}));const nb=$(Sr)`
  padding-inline: ${n=>n.theme.spaces[7]};

  & > div {
    padding-block: ${n=>n.theme.spaces[8]};
    /* Add negative margin and padding to avoid cropping the box shadow when the inputs are focused */
    margin: 0 -2px 0 -2px;
    padding-left: 2px;
    padding-right: 2px;

    & > div {
      // the scroll area component applies a display: table to the child, which we don't want.
      display: block !important;
    }
  }
`;m.forwardRef((n,e)=>d.jsx(rb,{ref:e,padding:4,paddingLeft:5,paddingRight:5,background:"neutral100",justifyContent:"space-between",...n,tag:"footer"}));const rb=$(j)`
  border-top: solid 1px ${n=>n.theme.colors.neutral150};
  flex: 1;
`,ib="";m.forwardRef(({startAction:n,locale:e,onValueChange:t,value:r,step:i=1,disabled:o=!1,...s},a)=>{const l=kr("NumberInput"),c=e||l.locale,h=m.useRef(new vd(c,{style:"decimal"})),u=m.useRef(new wd(c,{maximumFractionDigits:20})),[f,p]=ob({prop(y){const C=String(r);return isNaN(Number(C))||C!==y&&y!==""?y:u.current.format(Number(r))},defaultProp:ib,onChange(y){if(!t)return;const C=h.current.parse(y??"");t(isNaN(C)?void 0:C)}}),g=y=>{p(String(y))},b=({target:{value:y}})=>{h.current.isValidPartialNumber(y)&&g(y)},x=(y=>{const C=y.toString();return C.includes(".")?C.split(".")[1].length:0})(i),v=()=>{if(!f){g(i);return}const y=h.current.parse(f),C=isNaN(y)?i:y+i,k=parseFloat(C.toFixed(x));g(u.current.format(k))},w=()=>{if(!f){g(-i);return}const y=h.current.parse(f),C=isNaN(y)?-i:y-i,k=parseFloat(C.toFixed(x));g(u.current.format(k))};return d.jsx(yo,{ref:a,startAction:n,disabled:o,type:"text",inputMode:"decimal",onChange:b,onKeyDown:y=>{if(!o)switch(y.key){case Ce.DOWN:{y.preventDefault(),w();break}case Ce.UP:{y.preventDefault(),v();break}}},onBlur:()=>{if(f){const y=h.current.parse(f),C=isNaN(y)?"":u.current.format(y);g(C)}},value:f,endAction:d.jsxs(j,{direction:"column",children:[d.jsx(ea,{disabled:o,"aria-hidden":!0,$reverse:!0,onClick:v,tabIndex:-1,type:"button","data-testid":"ArrowUp",children:d.jsx(jt,{fill:"neutral500"})}),d.jsx(ea,{disabled:o,"aria-hidden":!0,onClick:w,tabIndex:-1,type:"button","data-testid":"ArrowDown",children:d.jsx(jt,{fill:"neutral500"})})]}),...s})});const ea=$.button`
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateY(${({$reverse:n})=>n?"-2px":"2px"});
  cursor: ${({disabled:n})=>n?"not-allowed":void 0};
  height: 1.1rem;

  svg {
    width: 1.2rem;
    transform: ${({$reverse:n})=>n?"rotateX(180deg)":void 0};
  }
`;function ob({prop:n,defaultProp:e,onChange:t=()=>{}}){const[r,i]=sl({defaultProp:e,onChange:t}),o=n!==void 0,s=n instanceof Function?n(r):n,a=o?s:r,l=Qi(t),c=m.useCallback(h=>{if(o){const u=typeof h=="function"?h(s):h;u!==s&&(l(u),i(h))}else i(h)},[o,s,i,l]);return[a,c]}const sb=m.createContext({activePage:1,pageCount:1}),zo=()=>m.useContext(sb);Te(({children:n,...e},t)=>{const{activePage:r}=zo(),i=r===1;return d.jsxs(Jh,{ref:t,"aria-disabled":i,tabIndex:i?-1:void 0,...e,children:[d.jsx(sn,{children:n}),d.jsx(xa,{"aria-hidden":!0})]})});Te(({children:n,...e},t)=>{const{activePage:r,pageCount:i}=zo(),o=r===i;return d.jsxs(Jh,{ref:t,"aria-disabled":o,tabIndex:o?-1:void 0,...e,children:[d.jsx(sn,{children:n}),d.jsx(Hi,{"aria-hidden":!0})]})});const Qh=$(an)`
  padding: ${({theme:n})=>n.spaces[3]};
  border-radius: ${({theme:n})=>n.borderRadius};
  box-shadow: ${({$active:n,theme:e})=>n?e.shadows.filterShadow:void 0};
  text-decoration: none;
  display: flex;

  ${yr}
`,Jh=$(Qh)`
  font-size: 1.1rem;

  svg path {
    fill: ${n=>n["aria-disabled"]?n.theme.colors.neutral300:n.theme.colors.neutral600};
  }

  &:focus,
  &:hover {
    svg path {
      fill: ${n=>n["aria-disabled"]?n.theme.colors.neutral300:n.theme.colors.neutral700};
    }
  }

  ${n=>n["aria-disabled"]?`
  pointer-events: none;
    `:void 0}
`;Te(({number:n,children:e,...t},r)=>{const{activePage:i}=zo(),o=i===n;return d.jsxs(ab,{ref:r,...t,"aria-current":o,$active:o,children:[d.jsx(sn,{children:e}),d.jsx(O,{"aria-hidden":!0,fontWeight:o?"bold":void 0,lineHeight:"revert",variant:"pi",children:n})]})});const ab=$(Qh)`
  color: ${({theme:n,$active:e})=>e?n.colors.primary700:n.colors.neutral800};
  background: ${({theme:n,$active:e})=>e?n.colors.neutral0:void 0};

  &:hover {
    box-shadow: ${({theme:n})=>n.shadows.filterShadow};
  }
`;m.forwardRef((n,e)=>d.jsx(yd,{...n,asChild:!0,ref:e}));m.forwardRef((n,e)=>d.jsx($d,{children:d.jsx(lb,{sideOffset:4,side:"bottom",align:"start",...n,ref:e})}));const lb=$(Cd)`
  box-shadow: ${({theme:n})=>n.shadows.filterShadow};
  z-index: ${({theme:n})=>n.zIndices.popover};
  background-color: ${n=>n.theme.colors.neutral0};
  border: 1px solid ${({theme:n})=>n.colors.neutral150};
  border-radius: ${({theme:n})=>n.borderRadius};

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${n=>n.theme.motion.timings[200]};

    &[data-state='open'] {
      animation-timing-function: ${n=>n.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${de.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${de.slideDownIn};
      }
    }

    &[data-state='closed'] {
      animation-timing-function: ${n=>n.theme.motion.easings.easeOutQuad};

      &[data-side='top'] {
        animation-name: ${de.slideUpOut};
      }

      &[data-side='bottom'] {
        animation-name: ${de.slideDownOut};
      }
    }
  }
`;m.forwardRef(({children:n,intersectionId:e,onReachEnd:t,...r},i)=>{const o=m.useRef(null),s=Pe(o,i),a=Xe();return Ln(o,t??(()=>{}),{selectorToWatch:`#${Kt(a)}`,skipWhen:!e||!t}),d.jsxs(hb,{ref:s,...r,children:[n,e&&t&&d.jsx(M,{id:Kt(a),width:"100%",height:"1px"})]})});const hb=$(Sr)`
  height: 20rem;
`;m.forwardRef(({size:n="M",value:e,...t},r)=>d.jsx(cb,{ref:r,$size:n,...t,children:d.jsx(db,{style:{transform:`translate3D(-${100-(e??0)}%, 0, 0)`}})}));const cb=$(Sd)`
  position: relative;
  overflow: hidden;
  width: ${n=>n.$size==="S"?"7.8rem":"10.2rem"};
  height: ${n=>n.$size==="S"?"0.4rem":"0.8rem"};
  background-color: ${n=>n.theme.colors.neutral600};
  border-radius: ${n=>n.theme.borderRadius};

  /* Fix overflow clipping in Safari */
  /* https://gist.github.com/domske/b66047671c780a238b51c51ffde8d3a0 */
  transform: translateZ(0);
`,db=$(kd)`
  background-color: ${({theme:n})=>n.colors.neutral0};
  border-radius: ${({theme:n})=>n.borderRadius};
  width: 100%;
  height: 100%;

  @media (prefers-reduced-motion: no-preference) {
    transition: transform ${n=>n.theme.motion.timings[320]}
      ${n=>n.theme.motion.easings.authenticMotion};
  }
`;m.forwardRef((n,e)=>d.jsx(ub,{ref:e,...n}));const ub=$(Md)`
  display: flex;
  flex-direction: column;
  gap: ${n=>n.theme.spaces[3]};
`;m.forwardRef(({children:n,id:e,...t},r)=>{const i=Xe(e);return d.jsxs(j,{gap:2,children:[d.jsx(fb,{id:i,ref:r,...t,children:d.jsx(pb,{})}),d.jsx(O,{tag:"label",htmlFor:i,children:n})]})});const fb=$(Ad)`
  background: ${n=>n.theme.colors.neutral0};
  width: 2rem;
  height: 2rem;
  flex: 0 0 2rem;
  border-radius: 50%;
  border: 1px solid ${n=>n.theme.colors.neutral300};
  position: relative;
  cursor: pointer;
  z-index: 0;

  @media (prefers-reduced-motion: no-preference) {
    transition: border-color ${n=>n.theme.motion.timings[120]}
      ${n=>n.theme.motion.easings.easeOutQuad};
  }

  &[data-state='checked'] {
    border: 1px solid ${n=>n.theme.colors.primary600};
  }

  &[data-disabled] {
    cursor: not-allowed;
    background-color: ${n=>n.theme.colors.neutral200};
  }

  /* increase target size for touch devices https://www.w3.org/WAI/WCAG21/Understanding/target-size.html */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    min-width: 44px;
    min-height: 44px;
  }
`,pb=$(jd)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  position: relative;

  &[data-state='checked'] {
    @media (prefers-reduced-motion: no-preference) {
      animation: ${de.popIn} ${n=>n.theme.motion.timings[200]};
    }
  }

  &::after {
    content: '';
    display: block;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background: ${n=>n.theme.colors.primary600};
  }
`,gb=n=>{const e=n.querySelector('[tabindex="0"]');e&&e.focus()},Xh=m.createContext({rowIndex:0,colIndex:0,setTableValues(){throw new Error("setTableValues must be initialized via the RawTableContext.Provider")}}),mb=()=>m.useContext(Xh),bb=m.forwardRef(({colCount:n,rowCount:e,jumpStep:t=3,initialCol:r=0,initialRow:i=0,...o},s)=>{const a=m.useRef(null),l=m.useRef(!1),c=Pe(a,s),[h,u]=m.useState(i),[f,p]=m.useState(r),g=m.useCallback(({colIndex:v,rowIndex:w})=>{p(v),u(w)},[]);m.useEffect(()=>{l.current&&gb(a.current),l.current||(l.current=!0)},[f,h]);const b=v=>{switch(v.key){case Ce.RIGHT:{v.preventDefault(),p(w=>w<n-1?w+1:w);break}case Ce.LEFT:{v.preventDefault(),p(w=>w>0?w-1:w);break}case Ce.UP:{v.preventDefault(),u(w=>w>0?w-1:w);break}case Ce.DOWN:{v.preventDefault(),u(w=>w<e-1?w+1:w);break}case Ce.HOME:{v.preventDefault(),v.ctrlKey&&u(0),p(0);break}case Ce.END:{v.preventDefault(),v.ctrlKey&&u(e-1),p(n-1);break}case Ce.PAGE_DOWN:{v.preventDefault(),u(w=>w+t<e?w+t:e-1);break}case Ce.PAGE_UP:{v.preventDefault(),u(w=>w-t>0?w-t:0);break}}},x=m.useMemo(()=>({rowIndex:h,colIndex:f,setTableValues:g}),[f,h,g]);return d.jsx(Xh.Provider,{value:x,children:d.jsx("table",{role:"grid",ref:c,"aria-rowcount":e,"aria-colcount":n,onKeyDown:b,...o})})}),fn=(n,e)=>[...n.querySelectorAll('a, button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])')].filter(t=>!t.hasAttribute("disabled")),Ur=n=>n.filter(e=>e.tagName==="INPUT"?e.type!=="checkbox"&&e.type!=="radio":!1),_h=m.forwardRef(({coords:n={col:0,row:0},tag:e="td",...t},r)=>{const i=m.useRef(null),o=Pe(r,i),{rowIndex:s,colIndex:a,setTableValues:l}=mb(),[c,h]=m.useState(!1),u=g=>{var b;const x=fn(i.current);if(x.length===0||x.length===1&&Ur(x).length===0)return;if(x.length>1&&!x.find(w=>w.tagName!=="BUTTON")){g.preventDefault();const w=x.findIndex(y=>y===document.activeElement);if(g.key===Ce.RIGHT){const y=x[w+1];y&&(g.stopPropagation(),y.focus())}else if(g.key===Ce.LEFT){const y=x[w-1];y&&(g.stopPropagation(),y.focus())}return}const v=g.key===Ce.ENTER;if(v&&!c)h(!0);else if((g.key===Ce.ESCAPE||v)&&c){if(v&&((b=document.activeElement)==null?void 0:b.tagName)==="A")return;h(!1),i.current.focus()}else c&&g.stopPropagation()},f=s===n.row-1&&a===n.col-1;bt(()=>{const g=fn(i.current);g.length===0||g.length===1&&Ur(g).length!==0||g.length>1&&g.find(b=>b.tagName!=="BUTTON")?(i.current.setAttribute("tabIndex",!c&&f?"0":"-1"),g.forEach((b,x)=>{b.setAttribute("tabIndex",c?"0":"-1"),c&&x===0&&b.focus()})):g.forEach(b=>{b.setAttribute("tabIndex",f?"0":"-1")})},[c,f]);const p=m.useCallback(()=>{const g=fn(i.current);g.length>=1&&(Ur(g).length!==0||!g.find(b=>b.tagName!=="BUTTON"))&&h(!0),l({rowIndex:n.row-1,colIndex:n.col-1})},[n,l]);return bt(()=>{const g=i.current;return fn(g).forEach(b=>{b.addEventListener("focus",p)}),()=>{fn(g).forEach(b=>{b.removeEventListener("focus",p)})}},[p]),d.jsx(M,{role:"gridcell",tag:e,ref:o,onKeyDown:u,...t})}),xb=n=>d.jsx(_h,{...n,tag:"th"}),vb=({children:n,...e})=>{const t=m.Children.toArray(n).map(r=>m.isValidElement(r)?m.cloneElement(r,{"aria-rowindex":1}):r);return d.jsx("thead",{...e,children:t})},wb=({children:n,...e})=>{const t=m.Children.toArray(n).map((r,i)=>m.isValidElement(r)?m.cloneElement(r,{"aria-rowindex":i+2}):r);return d.jsx("tbody",{...e,children:t})},yb=({children:n,...e})=>{const t=m.Children.toArray(n).map((r,i)=>m.isValidElement(r)?m.cloneElement(r,{"aria-colindex":i+1,coords:{col:i+1,row:e["aria-rowindex"]}}):r);return d.jsx(M,{tag:"tr",...e,children:t})},$b=$(nn)`
  font-size: 0.5rem;
  path {
    fill: ${({theme:n})=>n.colors.neutral500};
  }
`,Zh=$(Rd)`
  font-size: 1rem;
  path {
    fill: ${({theme:n})=>n.colors.neutral500};
  }
`,Cb=$.div`
  border-radius: ${({theme:n})=>n.borderRadius};
  border: 1px solid ${({theme:n})=>n.colors.neutral150};

  &:focus-within {
    ${Zh} {
      fill: ${({theme:n})=>n.colors.primary600};
    }
  }
`,Sb=$(yo)`
  border: 1px solid ${({theme:n})=>n.colors.neutral150};
  padding: 0 0 0 8px;
  color: ${({theme:n})=>n.colors.neutral800};

  &:hover {
    button {
      cursor: pointer;
    }
  }

  ${yt()}

  > input::-ms-clear {
    display: none;
    width: 0;
    height: 0;
  }

  > input::-ms-reveal {
    display: none;
    width: 0;
    height: 0;
  }

  > input::-webkit-search-decoration,
  > input::-webkit-search-cancel-button,
  > input::-webkit-search-results-button,
  > input::-webkit-search-results-decoration {
    display: none;
  }
`;m.forwardRef(({name:n,children:e,value:t="",onClear:r,clearLabel:i="Clear",...o},s)=>{const a=m.useRef(null),l=t.length>0,c=u=>{r(u),a.current.focus()},h=dl(s,a);return d.jsx(Cb,{children:d.jsxs(Ut,{name:n,children:[d.jsx(sn,{children:d.jsx(yl,{children:e})}),d.jsx(Sb,{size:"S",type:"search",ref:h,value:t,startAction:d.jsx(Zh,{"aria-hidden":!0}),onKeyDown:u=>{u.stopPropagation(),u.key==="Escape"&&l&&c(u)},endAction:l?d.jsx(xt,{onClick:c,onMouseDown:u=>{u.preventDefault()},label:i,size:"XS",variant:"ghost",type:"button",children:d.jsx($b,{})}):void 0,...o})]})})});const kb=$(M)`
  display: inline-flex;
  border: none;

  & > svg {
    height: 1.2rem;
    width: 1.2rem;
  }

  & > svg path {
    fill: ${({theme:n,...e})=>e["aria-disabled"]?n.colors.neutral600:n.colors.primary600};
  }

  &:hover {
    cursor: ${({$iconAction:n})=>n?"pointer":"initial"};
  }
`,Mb=({children:n,icon:e,label:t,disabled:r=!1,onClick:i,...o})=>d.jsxs(j,{inline:!0,background:r?"neutral200":"primary100",color:r?"neutral700":"primary600",paddingLeft:3,paddingRight:1,borderColor:r?"neutral300":"primary200",hasRadius:!0,height:"3.2rem",...o,children:[d.jsx(Ab,{$disabled:r,variant:"pi",fontWeight:"bold",children:n}),d.jsx(kb,{tag:"button",disabled:r,"aria-disabled":r,"aria-label":t,padding:2,onClick:s=>{r||!i||i(s)},$iconAction:!!i,children:e})]}),Ab=$(O)`
  color: inherit;
  border-right: 1px solid ${({theme:n,$disabled:e})=>e?n.colors.neutral300:n.colors.primary200};
  padding-right: ${({theme:n})=>n.spaces[2]};
`;m.forwardRef(({children:n,clearLabel:e="Clear",customizeContent:t,disabled:r,hasError:i,id:o,name:s,onChange:a,onClear:l,onCloseAutoFocus:c,onReachEnd:h,placeholder:u,required:f,size:p,startIcon:g,value:b,withTags:x,...v},w)=>{const y=m.useRef(null),[C,k]=m.useState(),[S,A]=m.useState(!1),L=ne=>{a?a(ne):k(ne)},z=ne=>()=>{const me=Array.isArray(b)?b.filter(be=>be!==ne):(C??[]).filter(be=>be!==ne);a?a(me):k(me)},P=ne=>{A(ne)},G=Xe(),V=`intersection-${Kt(G)}`;Ln(y,ne=>{h&&h(ne)},{selectorToWatch:`#${V}`,skipWhen:!S});const I=typeof b<"u"&&b!==null?b:C,B=ne=>ne&&typeof ne=="object"&&ne.value?d.jsx(Mb,{tabIndex:-1,disabled:r,icon:d.jsx(nn,{width:`${14/16}rem`,height:`${14/16}rem`}),onClick:z(ne.value),children:ne.textValue},ne.value):null,{error:_,...Z}=Fe("MultiSelect"),N=!!_||i,W=Z.id??o,J=Z.name??s,X=Z.required??f;let ge;return _?ge=`${W}-error`:Z.hint&&(ge=`${W}-hint`),d.jsxs(Ml,{onOpenChange:P,disabled:r,required:X,onValueChange:L,value:I,...v,multi:!0,children:[d.jsx(Al,{ref:w,id:W,name:J,"aria-label":v["aria-label"],"aria-describedby":ge??v["aria-describedby"],startIcon:g,hasError:N,disabled:r,clearLabel:e,onClear:I!=null&&I.length?l:void 0,withTags:!!(x&&(I?.length??!1)),size:p,children:d.jsx(jl,{placeholder:u,textColor:I!=null&&I.length?"neutral800":"neutral600",withTags:x,children:I!=null&&I.length?x?B:t?t(I):void 0:void 0})}),d.jsx(Rl,{children:d.jsx(Dl,{position:"popper",sideOffset:4,onCloseAutoFocus:c,children:d.jsxs(Tl,{ref:y,children:[n,d.jsx(M,{id:V,width:"100%",height:"1px"})]})})})]})});const jb=m.forwardRef(({value:n,children:e,startIcon:t,...r},i)=>d.jsxs(Co,{ref:i,value:n.toString(),...r,children:[t&&d.jsx(M,{tag:"span","aria-hidden":!0,children:t}),d.jsx(Ol,{children:({isSelected:o,isIntermediate:s})=>d.jsx(wo,{checked:s?"indeterminate":o})}),d.jsx(O,{children:d.jsx(El,{children:e})})]}));m.forwardRef(({children:n,label:e,startIcon:t,values:r=[],...i},o)=>d.jsxs(vg,{ref:o,children:[d.jsxs(Co,{value:r,...i,children:[t&&d.jsx(M,{tag:"span","aria-hidden":!0,children:t}),d.jsx(Ol,{children:({isSelected:s,isIntermediate:a})=>d.jsx(wo,{checked:a?"indeterminate":s})}),d.jsx(O,{children:e})]}),n]}));$(jb)`
  padding-left: ${({theme:n})=>n.spaces[7]};
`;const Rb="23.2rem";m.forwardRef(({...n},e)=>d.jsx(Db,{ref:e,...n,tag:"nav"}));const Db=$(M)`
  width: ${Rb};
  background: ${({theme:n})=>n.colors.neutral100};
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  border-right: 1px solid ${({theme:n})=>n.colors.neutral200};
  z-index: 1;
`;$(Jg)`
  width: 2.4rem;
  background-color: ${({theme:n})=>n.colors.neutral200};
`;Te(({active:n,children:e,icon:t=null,withBullet:r=!1,isSubSectionChild:i=!1,...o},s)=>d.jsxs(Tb,{background:"neutral100",paddingLeft:i?9:7,paddingBottom:2,paddingTop:2,ref:s,...o,children:[d.jsxs(j,{children:[t?d.jsx(Ob,{children:t}):d.jsx(Vi,{$active:n}),d.jsx(O,{paddingLeft:2,children:e})]}),r&&d.jsx(j,{paddingRight:4,children:d.jsx(Vi,{$active:!0})})]}));const Vi=$.span`
  width: 0.4rem;
  height: 0.4rem;
  background-color: ${({theme:n,$active:e})=>e?n.colors.primary600:n.colors.neutral600};
  border-radius: 50%;
`,Tb=$(an)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-decoration: none;
  color: ${({theme:n})=>n.colors.neutral800};
  svg > * {
    fill: ${({theme:n})=>n.colors.neutral600};
  }

  &.active {
    ${({theme:n})=>R`
        background-color: ${n.colors.primary100};
        border-right: 2px solid ${n.colors.primary600};
        color: ${n.colors.primary700};
        font-weight: 500;
      `}

    ${Vi} {
      background-color: ${({theme:n})=>n.colors.primary600};
    }
  }

  &:focus-visible {
    outline-offset: -2px;
  }
`,Ob=$.div`
  svg {
    height: 1.6rem;
    width: 1.6rem;
  }
`;$.button`
  border: none;
  padding: 0;
  background: transparent;
  display: flex;
  align-items: center;
`;$(M)`
  & > svg {
    height: 0.4rem;
    fill: ${({theme:n})=>n.colors.neutral500};
  }
`;m.forwardRef(({visibleLabels:n,onLabel:e="On",offLabel:t="Off",onCheckedChange:r,checked:i,defaultChecked:o,disabled:s,...a},l)=>{const[c,h]=tt({prop:i,defaultProp:o});return d.jsxs(j,{gap:3,children:[d.jsx(Eb,{ref:l,onCheckedChange:At(r,u=>{h(u)}),checked:c,disabled:s,...a,children:d.jsx(Ib,{})}),n?d.jsx(Pb,{"aria-hidden":!0,"data-disabled":s,"data-state":c?"checked":"unchecked",children:c?e:t}):null]})});const Eb=$(Dd)`
  width: 4rem;
  height: 2.4rem;
  border-radius: 1.2rem;
  background-color: ${({theme:n})=>n.colors.danger500};

  &[data-state='checked'] {
    background-color: ${({theme:n})=>n.colors.success500};
  }

  &[data-disabled] {
    background-color: ${({theme:n})=>n.colors.neutral300};
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: ${n=>n.theme.transitions.backgroundColor};
  }
`,Ib=$(Td)`
  display: block;
  height: 1.6rem;
  width: 1.6rem;
  border-radius: 50%;
  background-color: ${({theme:n})=>n.colors.neutral0};
  transform: translateX(4px);

  &[data-state='checked'] {
    transform: translateX(20px);
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: transform ${n=>n.theme.motion.timings[120]}
      ${n=>n.theme.motion.easings.authenticMotion};
  }
`,Pb=$(O)`
  color: ${n=>n.theme.colors.danger600};

  &[data-state='checked'] {
    color: ${n=>n.theme.colors.success600};
  }

  &[data-disabled='true'] {
    color: ${({theme:n})=>n.colors.neutral500};
  }
`,[Lb,Vo]=on("Tabs"),zb=m.forwardRef(({disabled:n=!1,variant:e="regular",hasError:t,...r},i)=>d.jsx(Lb,{disabled:n,hasError:t,variant:e,children:d.jsx(Vb,{ref:i,...r})})),Vb=$(mc)`
  width: 100%;
  position: relative;
`,Bb=m.forwardRef((n,e)=>{const{variant:t}=Vo("List");return d.jsx(Nb,{ref:e,...n,$variant:t})}),Nb=$(bc)`
  display: flex;
  align-items: ${n=>n.$variant==="regular"?"flex-end":"unset"};
  position: relative;
  z-index: 0;
`,Fb=m.forwardRef(({children:n,disabled:e,...t},r)=>{const{disabled:i,variant:o,hasError:s}=Vo("Trigger"),a=i===!0||i===t.value||e,l=s===t.value;return d.jsxs(Hb,{ref:r,...t,$hasError:l,$variant:o,disabled:a,children:[d.jsx(tc,{fontWeight:"bold",variant:o==="simple"?"sigma":void 0,children:n}),o==="simple"?d.jsx(ec,{}):null]})}),ec=$.span`
  display: block;
  width: 100%;
  background-color: currentColor;
  position: absolute;
  bottom: 0;
  left: 0;
  opacity: 0;
  height: 0.2rem;
`,tc=$(O)``,Hb=$(gc)`
  position: relative;
  color: ${n=>n.$hasError?n.theme.colors.danger600:n.theme.colors.neutral600};
  cursor: pointer;
  z-index: 0;

  ${n=>n.$variant==="simple"?R`
        padding-block: ${e=>e.theme.spaces[4]};
        padding-inline: ${e=>e.theme.spaces[4]};

        & > ${tc} {
          line-height: 1.2rem;
        }

        &[data-state='active'] {
          color: ${n.$hasError?n.theme.colors.danger600:n.theme.colors.primary700};

          & > ${ec} {
            opacity: 1;
          }
        }
      `:R`
        padding-block: ${e=>e.theme.spaces[3]};
        padding-inline: ${e=>e.theme.spaces[3]};
        flex: 1;
        background-color: ${e=>e.theme.colors.neutral100};
        border-bottom: solid 1px ${e=>e.theme.colors.neutral150};

        &:not([data-state='active']) + &:not([data-state='active']) {
          border-left: solid 1px ${e=>e.theme.colors.neutral150};
        }

        &[data-state='active'] {
          padding-block: ${e=>e.theme.spaces[4]};
          padding-inline: ${e=>e.theme.spaces[4]};
          color: ${n.$hasError?n.theme.colors.danger600:n.theme.colors.primary700};
          border-top-right-radius: ${e=>e.theme.borderRadius};
          border-top-left-radius: ${e=>e.theme.borderRadius};
          background-color: ${e=>e.theme.colors.neutral0};
          border-bottom: solid 1px ${e=>e.theme.colors.neutral0};
          box-shadow: ${n.theme.shadows.tableShadow};
          z-index: 1;
        }
      `}

  &[data-disabled] {
    cursor: not-allowed;
    color: ${n=>n.theme.colors.neutral400};
  }
`,Wb=m.forwardRef((n,e)=>{const{variant:t}=Vo("Content");return d.jsx(qb,{$variant:t,ref:e,...n})}),qb=$(xc)`
  ${n=>n.$variant==="simple"?R`
        
      `:R`
        position: relative;
        z-index: 1;
        background-color: ${e=>e.theme.colors.neutral0};
      `}
`,He=Object.freeze(Object.defineProperty({__proto__:null,Content:Wb,List:Bb,Root:zb,Trigger:Fb},Symbol.toStringTag,{value:"Module"})),Kb=$(M)`
  overflow: hidden;
  border: 1px solid ${({theme:n})=>n.colors.neutral150};
`,Ub=$(bb)`
  width: 100%;
  white-space: nowrap;
`,Gb=$(M)`
  &:before {
    // TODO: make sure to add a token for this weird stuff
    background: linear-gradient(90deg, #c0c0cf 0%, rgba(0, 0, 0, 0) 100%);
    opacity: 0.2;
    position: absolute;
    height: 100%;
    content: ${({$overflowing:n})=>n==="both"||n==="left"?"''":void 0};
    box-shadow: ${({theme:n})=>n.shadows.tableShadow};
    width: ${({theme:n})=>n.spaces[2]};
    left: 0;
  }

  &:after {
    // TODO: make sure to add a token for this weird stuff
    background: linear-gradient(270deg, #c0c0cf 0%, rgba(0, 0, 0, 0) 100%);
    opacity: 0.2;
    position: absolute;
    height: 100%;
    content: ${({$overflowing:n})=>n==="both"||n==="right"?"''":void 0};
    box-shadow: ${({theme:n})=>n.shadows.tableShadow};
    width: ${({theme:n})=>n.spaces[2]};
    right: 0;
    top: 0;
  }
`,Yb=$(M)`
  overflow-x: auto;
`;m.forwardRef(({footer:n,...e},t)=>{const r=m.useRef(null),[i,o]=m.useState(),s=a=>{const l=a.target.scrollWidth-a.target.clientWidth;if(a.target.scrollLeft===0){o("right");return}if(a.target.scrollLeft===l){o("left");return}a.target.scrollLeft>0&&o("both")};return m.useEffect(()=>{r.current.scrollWidth>r.current.clientWidth&&o("right")},[]),d.jsxs(Kb,{shadow:"tableShadow",hasRadius:!0,background:"neutral0",children:[d.jsx(Gb,{$overflowing:i,position:"relative",children:d.jsx(Yb,{ref:r,onScroll:s,paddingLeft:6,paddingRight:6,children:d.jsx(Ub,{ref:t,...e})})}),n]})});$(wb)`
  & tr:last-of-type {
    border-bottom: none;
  }
`;$(vb)`
  border-bottom: 1px solid ${({theme:n})=>n.colors.neutral150};
`;$(yb)`
  border-bottom: 1px solid ${({theme:n})=>n.colors.neutral150};

  & td,
  & th {
    padding: ${({theme:n})=>n.spaces[4]};
  }

  & td:first-of-type,
  & th:first-of-type {
    padding: 0 ${({theme:n})=>n.spaces[1]};
  }

  // Resetting padding values and fixing a height
  th {
    padding-top: 0;
    padding-bottom: 0;
    height: 5.6rem;
  }
`;const nc=$(_h)`
  vertical-align: middle;
  text-align: left;
  outline-offset: -4px;

  /**
  * Hack to make sure the checkbox looks aligned
  */
  input {
    vertical-align: sub;
  }
`;m.forwardRef(({children:n,action:e,...t},r)=>d.jsx(nc,{color:"neutral600",as:xb,ref:r,...t,children:d.jsxs(j,{children:[n,e]})}));m.forwardRef(({children:n,...e},t)=>d.jsx(nc,{color:"neutral800",ref:t,...e,children:n}));$(M)`
  height: 2.4rem;
  width: 2.4rem;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    height: 1rem;
    width: 1rem;
  }

  svg path {
    fill: ${({theme:n})=>n.colors.primary600};
  }
`;$(M)`
  border-radius: 0 0 ${({theme:n})=>n.borderRadius} ${({theme:n})=>n.borderRadius};
  display: block;
  width: 100%;
  border: none;
`;Te(({children:n,startIcon:e,endIcon:t,disabled:r=!1,loading:i=!1,type:o="button",...s},a)=>{const l=r||i;return d.jsxs(Xb,{ref:a,disabled:l,"aria-disabled":l,tag:"button",type:o,gap:2,...s,children:[i?d.jsx(Jb,{"aria-hidden":!0,children:d.jsx(ua,{})}):e,d.jsx(O,{variant:"pi",children:n}),t]})});const Qb=$e`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
`,Jb=$.span`
  display: flex;
  animation: ${Qb} 2s infinite linear;
  will-change: transform;
`,Xb=$(j)`
  border: none;
  background-color: transparent;
  color: ${n=>n.theme.colors.primary600};
  cursor: pointer;

  &[aria-disabled='true'] {
    pointer-events: none;
    color: ${n=>n.theme.colors.neutral600};
  }

  ${yr}
`,_b=m.forwardRef((n,e)=>d.jsx(yo,{ref:e,...n}));_b.displayName="TextInput";m.forwardRef(({disabled:n,hasError:e,id:t,name:r,required:i,resizable:o=!0,...s},a)=>{const{error:l,...c}=Fe("Textarea"),h=!!l||e,u=c.id??t,f=c.name??r,p=c.required||i;let g;return l?g=`${u}-error`:c.hint&&(g=`${u}-hint`),d.jsx(Zb,{borderColor:h?"danger600":"neutral200",$hasError:h,hasRadius:!0,children:d.jsx(e1,{"aria-invalid":h,"aria-required":p,tag:"textarea",background:n?"neutral150":"neutral0",color:n?"neutral600":"neutral800",disabled:n,hasRadius:!0,ref:a,lineHeight:4,padding:4,width:"100%",height:"100%",id:u,name:f,"aria-describedby":g,$resizable:o,...s})})});const Zb=$(M)`
  ${yt()}
`,e1=$(M)`
  display: block;
  border: none;
  resize: ${({$resizable:n})=>n?"vertical":"none"};
  min-height: ${({minHeight:n})=>n||"10.5rem"};
  font-size: ${({theme:n})=>n.fontSizes[3]};

  ${({theme:n})=>n.breakpoints.small} {
    font-size: ${({theme:n})=>n.fontSizes[2]};
  }

  &::placeholder {
    color: ${({theme:n})=>n.colors.neutral600};
    font-size: ${({theme:n})=>n.fontSizes[3]};
    opacity: 1;

    ${({theme:n})=>n.breakpoints.small} {
      font-size: ${({theme:n})=>n.fontSizes[2]};
    }
  }

  &:focus-within {
    outline: none;
  }

  &:disabled {
    cursor: not-allowed;
  }
`;m.forwardRef(({offLabel:n,onLabel:e,disabled:t,hasError:r,required:i,id:o,name:s,checked:a,onChange:l,...c},h)=>{const[u=!1,f]=tt({prop:a}),p=u!==null&&!u,{error:g,...b}=Fe("Toggle"),x=!!g||r,v=b.id??o,w=b.name??s,y=b.required||i;let C;return g?C=`${v}-error`:b.hint&&(C=`${v}-hint`),d.jsxs(t1,{position:"relative",hasRadius:!0,padding:1,background:t?"neutral150":"neutral100",borderStyle:"solid",borderWidth:"1px",borderColor:x?"danger600":"neutral200",wrap:"wrap",cursor:t?"not-allowed":"pointer",$hasError:x,children:[d.jsx(ta,{hasRadius:!0,flex:"1 1 50%",paddingTop:2,paddingBottom:2,paddingLeft:3,paddingRight:3,justifyContent:"center",background:t&&p?"neutral200":p?"neutral0":"transparent",borderColor:t&&p?"neutral300":p?"neutral200":t?"neutral150":"neutral100",children:d.jsx(O,{variant:"pi",fontWeight:"bold",textTransform:"uppercase",textColor:t?"neutral700":p?"danger700":"neutral600",children:n})}),d.jsx(ta,{hasRadius:!0,flex:"1 1 50%",paddingLeft:3,paddingRight:3,justifyContent:"center",background:t&&u?"neutral200":u?"neutral0":"transparent",borderColor:t&&u?"neutral300":u?"neutral200":t?"neutral150":"neutral100",children:d.jsx(O,{variant:"pi",fontWeight:"bold",textTransform:"uppercase",textColor:t?"neutral700":u?"primary600":"neutral600",children:e})}),d.jsx(n1,{...c,id:v,name:w,ref:h,onChange:k=>{f(k.currentTarget.checked),l?.(k)},type:"checkbox","aria-required":y,disabled:t,"aria-disabled":t,checked:!!u,"aria-describedby":C})]})});const t1=$(j)`
  ${yt()}
`,ta=$(j)`
  padding-block: 0.6rem;
`,n1=$.input`
  height: 100%;
  left: 0;
  opacity: 0;
  position: absolute;
  top: 0;
  z-index: 0;
  width: 100%;
`,Ie=n=>`${Pd}.${n}`,na=({command:n})=>{const{formatMessage:e}=On(),{copy:t}=Ld(),r=e({id:Ie("Homepage.deploy.cli.copy"),defaultMessage:"Copy"}),i=async()=>await t(n);return d.jsx(vo,{label:r,children:d.jsx(xt,{size:"XS",variant:"ghost",label:r,onClick:i,children:d.jsx(zd,{})})})},r1=()=>{const{formatMessage:n}=On();return d.jsx(M,{minWidth:"28em",maxWidth:"28em",paddingTop:8,children:d.jsxs(He.Root,{defaultValue:"yarn",children:[d.jsxs(He.List,{"aria-label":n({id:Ie("Homepage.deploy.cli.ariaLabel"),defaultMessage:"Package manager"}),children:[d.jsx(He.Trigger,{value:"yarn",children:d.jsx(O,{variant:"omega",children:"Yarn"})}),d.jsx(He.Trigger,{value:"npm",children:d.jsx(O,{variant:"omega",children:"NPM"})})]}),d.jsx(He.Content,{value:"yarn",children:d.jsx(M,{background:"neutral100",children:d.jsx(M,{padding:4,children:d.jsxs(j,{direction:"row",justifyContent:"space-between",alignItems:"center",children:[d.jsx(O,{tag:"code",textColor:"neutral800",children:"yarn strapi deploy"}),d.jsx(na,{command:"yarn strapi deploy"})]})})})}),d.jsx(He.Content,{value:"npm",children:d.jsx(M,{background:"neutral100",children:d.jsx(M,{padding:4,children:d.jsxs(j,{direction:"row",justifyContent:"space-between",alignItems:"center",children:[d.jsx(O,{tag:"code",textColor:"neutral800",children:"npm run deploy"}),d.jsx(na,{command:"npm run deploy"})]})})})})]})})},i1=()=>{const{formatMessage:n}=On(),e=n({id:Ie("Homepage.deploy.documentation"),defaultMessage:"Having trouble? Check our documentation"});return d.jsxs(M,{paddingBottom:5,children:[d.jsx(j,{direction:"column",children:d.jsx(O,{variant:"delta",paddingBottom:5,paddingTop:2,children:n({id:Ie("Homepage.deploy.title"),defaultMessage:"Choose your preferred deployment method"})})}),d.jsxs(He.Root,{defaultValue:"cloud",variant:"simple",children:[d.jsx(j,{direction:"column",children:d.jsxs(He.List,{"aria-label":n({id:Ie("Homepage.deploy.ariaLabel"),defaultMessage:"Deployment options"}),children:[d.jsx(He.Trigger,{value:"cloud",children:d.jsx(M,{minWidth:{initial:"10em",medium:"20em"},children:d.jsxs(j,{direction:"row",gap:2,justifyContent:"center",children:[d.jsx(O,{variant:"omega",children:"Cloud"}),d.jsx(hl,{active:!0,children:n({id:Ie("Homepage.deploy.git.badge"),defaultMessage:"Recommended"})})]})})}),d.jsx(He.Trigger,{value:"cli",children:d.jsx(M,{minWidth:{initial:"10em",medium:"20em"},children:d.jsx(j,{justifyContent:"center",children:d.jsx(O,{variant:"omega",children:"CLI"})})})})]})}),d.jsxs(M,{children:[d.jsx(He.Content,{value:"cloud",children:d.jsxs(j,{direction:"column",paddingTop:6,children:[d.jsx(M,{children:d.jsx(an,{isExternal:!0,href:"https://cloud.strapi.io/login?utm_campaign=Strapi%20Cloud%20Plugin&utm_source=In-Product&utm_medium=CTA",children:d.jsx(Vd,{height:40,width:40,fill:"buttonPrimary600"})})}),d.jsx(M,{paddingBottom:2,paddingTop:5,children:d.jsx(O,{variant:"delta",textColor:"neutral1000",children:n({id:Ie("Homepage.deploy.git.title"),defaultMessage:"Deploy to Strapi Cloud"})})}),d.jsx(O,{variant:"omega",textColor:"neutral600",children:n({id:Ie("Homepage.deploy.git.subTitle"),defaultMessage:"Deploy a GitHub or GitLab project directly within Strapi Cloud"})}),d.jsx(M,{paddingTop:8,children:d.jsx(X0,{variant:"default",endIcon:d.jsx(da,{fill:"neutral0"}),href:"https://cloud.strapi.io/login?utm_campaign=Strapi%20Cloud%20Plugin&utm_source=In-Product&utm_medium=CTA",isExternal:!0,size:"M",children:n({id:Ie("Homepage.deploy.git.button"),defaultMessage:"Deploy to Strapi Cloud"})})}),d.jsx(M,{paddingTop:5,children:d.jsx(si,{isExternal:!0,href:"https://docs.strapi.io/cloud/getting-started/deployment",children:e})})]})}),d.jsx(He.Content,{value:"cli",children:d.jsxs(j,{direction:"column",paddingTop:6,children:[d.jsx(Bd,{height:40,width:40,fill:"buttonPrimary600"}),d.jsx(M,{paddingBottom:2,paddingTop:5,children:d.jsx(O,{variant:"delta",textColor:"neutral1000",children:n({id:Ie("Homepage.deploy.cli.title"),defaultMessage:"Deploy via CLI"})})}),d.jsx(O,{variant:"omega",textColor:"neutral600",children:n({id:Ie("Homepage.deploy.cli.subTitle"),defaultMessage:"Use the command line to deploy your Strapi project directly"})}),d.jsx(r1,{}),d.jsx(M,{paddingTop:5,children:d.jsx(si,{isExternal:!0,href:"https://docs.strapi.io/cloud/getting-started/deployment-cli",children:e})})]})})]})]})]})},o1=()=>{const{formatMessage:n}=On(),e=[{id:"api",message:"2.5K API requests"},{id:"storage",message:"10 GB storage"},{id:"bandwidth",message:"10 GB asset bandwidth"},{id:"cdn",message:"Global CDN"},{id:"pushToDeploy",message:"Push to deploy"}];return d.jsx(M,{children:d.jsx(M,{paddingBottom:10,children:d.jsx(j,{direction:"column",children:d.jsx(j,{direction:"row",wrap:"wrap",children:e.map(({id:t,message:r})=>d.jsxs(j,{paddingRight:5,children:[d.jsx(Nd,{fill:"primary500"}),d.jsx(O,{variant:"omega",paddingLeft:1,children:n({id:Ie(`Homepage.freePlan.${t}`),defaultMessage:r})})]},t))})})})})},s1=()=>{const{formatMessage:n}=On();return d.jsxs(M,{paddingLeft:6,paddingRight:6,paddingTop:5,paddingBottom:3,background:"neutral100",children:[d.jsxs(j,{direction:"column",gap:2,children:[d.jsx(O,{variant:"alpha",children:n({id:Ie("Homepage.title"),defaultMessage:"Deploy with Strapi Cloud for Free!"})}),d.jsx(j,{direction:{initial:"row",medium:"column"},children:d.jsx(O,{variant:"epsilon",textColor:"neutral600",children:n({id:Ie("Homepage.subTitle"),defaultMessage:"Start with our completely free plan - no credit card required, no time limits."})})})]}),d.jsxs(M,{padding:8,children:[d.jsx(o1,{}),d.jsx(M,{paddingTop:8,children:d.jsx(M,{padding:6,background:"neutral0",shadow:"tableShadow",children:d.jsx(i1,{})})})]})]})},c1=()=>d.jsx("div",{children:d.jsxs(Fd,{children:[d.jsx(Wo,{index:!0,element:d.jsx(s1,{})}),d.jsx(Wo,{path:"*",element:d.jsx(Hd.Error,{})})]})});export{c1 as App};
