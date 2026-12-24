// Kleine Helfer, Systeme und Regionen. Alle Skripte teilen sich dieselben Namen.
const $=i=>document.getElementById(i),TAG=864e5;
const el=(t,p={},...k)=>{const e=document.createElement(t);for(const x in p)x=='class'?e.className=p[x]:x.startsWith('on')?e[x]=p[x]:x.includes('-')?e.setAttribute(x,p[x]):e[x]=p[x];e.append(...k.filter(y=>y!=null));return e};
const misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').replace(/\b(mm|m|os|ossa|nn|n|a|v|vv|aa|lig|proc)\b\.?/g,'').replace(/[^a-z0-9]/g,'');
const SYS={k:'Knochen',m:'Muskeln',s:'Sehnen',b:'Ligamente',a:'Arterien',v:'Venen',n:'Nerven',o:'Organe',h:'Gehirn'};const DUENN='sbavn';
const REG={ko:'Kopf und Hals',ru:'Rumpf',ar:'Schulter und Arm',ha:'Hand',be:'Hüfte und Bein',fu:'Fuß'};
