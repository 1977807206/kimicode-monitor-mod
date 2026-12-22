/* KimiCode+ Monitor · 结构源自 bfjnbvf/kimi-code-monitor (MIT)，见同目录 LICENSE */

var U=["used","remaining"],P="remaining";function Q(n){return U.includes(n)?n:P}var l="kimi-statusbar.config",f="kimi-statusbar.mini",D="ekdp-monitor-storage-changed";function T(n,r){typeof CustomEvent=="function"&&globalThis.dispatchEvent?.(new CustomEvent(D,{detail:{key:n,value:r}}))}function v(n){return n!=null&&typeof n=="object"&&!Array.isArray(n)}function h(n){let r=v(n)?structuredClone(n):{},s=v(r.modules)?r.modules:{};return r.modules={...s,usageChart:{chartRange:"week",...s.usageChart},pet:{sidebarTidy:!1,...s.pet}},r.quotaDisplayMode=Q(r.quotaDisplayMode),r}function M(n,r,s){if(JSON.stringify(r)===JSON.stringify(s))return n;if(!v(s))return s;let i=v(n)?{...n}:{};for(let[c,p]of Object.entries(s))JSON.stringify(r?.[c])!==JSON.stringify(p)&&(i[c]=M(i[c],r?.[c],p));return i}async function _(n,r,s,i){for(let c=0;c<5;c+=1){let p=await n.get(r),d=s(p);if(!n.compareAndSet)return await i(d),d;if((await n.compareAndSet(r,p,d)).swapped)return d}throw new Error("面板设置同时发生了变化，请重试")}var F={day:"24 小时",week:"7 天",month:"30 天"},J={used:"已用百分比",remaining:"剩余百分比"};function u(n,r,s){let i=document.createElement(n);return r&&(i.className=r),s!=null&&(i.textContent=s),i}function W(n,r){let s=document.createElement("style");s.textContent=`.ekdp-mon-settings {
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: var(--ekds-text, var(--color-text, inherit));
  font: 13px/1.55 var(--font-ui, system-ui, sans-serif);
}
.ekdp-mon-intro {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--ekds-muted, var(--color-text-muted, var(--color-text-secondary, light-dark(#5c6370, #a3aab8))));
}
.ekdp-mon-group {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: var(--ekds-hairline, 1px solid var(--color-line, rgba(128, 128, 128, 0.22)));
  border-radius: var(--ekds-radius, 12px);
  background: var(--ekds-surface, var(--color-surface, light-dark(#f8f9fb, rgba(255, 255, 255, 0.04))));
}
.ekdp-mon-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border-top: var(--ekds-hairline, 1px solid var(--color-line, rgba(128, 128, 128, 0.2)));
}
.ekdp-mon-row:first-child { border-top: 0; }
.ekdp-mon-row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.ekdp-mon-row-text strong {
  font-size: 13px;
  font-weight: 500;
  color: var(--ekds-text, var(--color-text, inherit));
}
.ekdp-mon-seg {
  display: inline-flex;
  flex: none;
  gap: 2px;
  padding: 3px;
  border: var(--ekds-hairline, 1px solid var(--color-line, rgba(128, 128, 128, 0.22)));
  border-radius: 8px;
  background: var(--ekds-bg, var(--color-bg, light-dark(#eef0f4, rgba(0, 0, 0, 0.26))));
}
.ekdp-mon-seg button {
  height: 26px;
  padding: 0 10px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ekds-muted, var(--color-text-muted, var(--color-text-secondary, light-dark(#5c6370, #a3aab8))));
  font: 500 12px/1 var(--font-ui, system-ui, sans-serif);
  cursor: pointer;
  white-space: nowrap;
  transition: background 120ms ease, color 120ms ease;
}
.ekdp-mon-seg button:hover {
  color: var(--ekds-text, var(--color-text, inherit));
}
.ekdp-mon-seg button[aria-pressed="true"] {
  background: var(--ekds-surface, var(--color-surface-raised, light-dark(#ffffff, rgba(255, 255, 255, 0.14))));
  color: var(--ekds-text, var(--color-text, inherit));
  box-shadow: 0 1px 2px light-dark(rgba(15, 23, 42, 0.08), rgba(0, 0, 0, 0.35));
}
.ekdp-mon-switch {
  flex: none;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--ekds-line, rgba(128, 128, 128, 0.3)) 85%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--ekds-muted, #888) 26%, transparent);
  cursor: pointer;
  position: relative;
  transition: background 140ms ease, border-color 140ms ease;
}
.ekdp-mon-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 140ms ease;
}
.ekdp-mon-switch[aria-pressed="true"] {
  border-color: transparent;
  background: var(--ekds-accent, var(--color-accent, #2563eb));
}
.ekdp-mon-switch[aria-pressed="true"]::after {
  transform: translateX(16px);
}
.ekdp-mon-switch:focus-visible,
.ekdp-mon-seg button:focus-visible {
  outline: none;
  box-shadow: var(--ekds-ring, 0 0 0 2px var(--color-accent, #2563eb));
}
.ekdp-mon-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--ekds-muted, var(--color-text-muted, var(--color-text-secondary, light-dark(#5c6370, #a3aab8))));
}
.ekdp-mon-ok {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--success, #27865a);
}
.ekdp-mon-error {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-danger, var(--danger, #c64b52));
}

.ekdp-mon-group[hidden] { display: none; }
@media (max-width: 480px) {
  .ekdp-mon-row { flex-wrap: wrap; gap: 8px 16px; }
}
`,r.append(s);let i=u("div","ekdp-mon-settings"),c=u("p","ekdp-mon-note","正在读取已保存的设置…");c.setAttribute("role","status");let p=u("div","ekdp-mon-group");p.hidden=!0,i.append(u("p","ekdp-mon-intro","在聊天旁查看本会话用量、额度与重置时间。数据来自本机缓存指标与核心余额读取。"),p,c),r.append(i);let d,m="0",g=!1,x=Promise.resolve(),O=new Set,L=new Map;function b(t,e){g||(c.className=e==="error"?"ekdp-mon-error":e==="ok"?"ekdp-mon-ok":"ekdp-mon-note",c.textContent=t)}function w(t){x=x.then(()=>{if(!g)return t()})}async function C(t){try{let e=await _(n.storage,l,a=>{let y=h(a),R=structuredClone(y);return t(R),M(a??{},y,R)},async a=>{await n.storage.set(l,a)}),o=h(e);g||(d=o,k()),T(l,e),b("已保存","ok")}catch(e){b(`保存失败，仍在使用上次保存的设置：${e?.message||e}`,"error")}}function E(t,e,o){let a=u("div","ekdp-mon-row"),y=u("div","ekdp-mon-row-text");return y.append(u("strong","",t),u("span","ekdp-mon-note",e)),a.append(y,o),a}function N(t,e){let o=u("button","ekdp-mon-switch");return o.type="button",o.setAttribute("role","switch"),o.setAttribute("aria-label",t),o.addEventListener("click",()=>w(e)),o}let S=u("div","ekdp-mon-seg");S.setAttribute("role","group"),S.setAttribute("aria-label","消耗图默认窗口");for(let[t,e]of Object.entries(F)){let o=u("button","",e);o.type="button",o.addEventListener("click",()=>w(()=>C(a=>{a.modules.usageChart.chartRange=t}))),L.set(t,o),S.append(o)}let q=N("侧栏整理",()=>C(t=>{t.modules.pet.sidebarTidy=!t.modules.pet.sidebarTidy})),A=u("div","ekdp-mon-seg");A.setAttribute("role","group"),A.setAttribute("aria-label","额度显示方式");let I=new Map;for(let[t,e]of Object.entries(J)){let o=u("button","",e);o.type="button",o.addEventListener("click",()=>w(()=>C(a=>{a.quotaDisplayMode=t}))),I.set(t,o),A.append(o)}let j=N("迷你模式",async()=>{try{let t=await _(n.storage,f,e=>e==="1"?"0":"1",e=>n.storage.set(f,e));g||(m=t,k()),T(f,t),b("已保存","ok")}catch(t){b(`保存失败，仍在使用上次保存的设置：${t?.message||t}`,"error")}});p.append(E("消耗图默认窗口","打开面板时图表显示的区间。",S),E("额度显示方式","侧栏额度条显示已用百分比还是剩余百分比。",A),E("迷你模式","保留宠物与额度条，点击面板可展开完整区。",j),E("侧栏整理","隐藏官方侧栏顶部的品牌标志，对齐新建对话行与折叠按钮。",q));function k(){for(let[t,e]of L)e.setAttribute("aria-pressed",String(d?.modules.usageChart.chartRange===t));for(let[t,e]of I)e.setAttribute("aria-pressed",String((d?.quotaDisplayMode??"remaining")===t));for(let[t,e]of[[j,m==="1"],[q,d?.modules.pet.sidebarTidy===!0]])t.setAttribute("aria-pressed",String(e)),t.setAttribute("aria-checked",String(e))}let Y=t=>{let{key:e,value:o}=t.detail||{};e!==l&&e!==f||(O.add(e),e===l?d=h(o):m=o==="1"?"1":"0",k())};return globalThis.addEventListener?.(D,Y),Promise.allSettled([n.storage.get(l),n.storage.get(f)]).then(([t,e])=>{if(g)return;O.has(l)||(d=h(t.value)),O.has(f)||(m=e.value==="1"?"1":"0"),k(),p.hidden=!1;let o=[t,e].find(a=>a.status==="rejected");b(o?`读取设置失败，可在保存时重试：${o.reason?.message||o.reason}`:"",o?"error":"")}),()=>{g=!0,globalThis.removeEventListener?.(D,Y),s.remove(),i.remove()}}export{W as renderSettings};
