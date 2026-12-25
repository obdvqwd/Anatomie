// ---- Lernstand {key:[Stufe,fällig,zuletzt,Note]} ----
let S={};const LS='anatolayer';
try{S=JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){}
const INT=[0,1,3,7,16,35];
function werte(id,n,b){const v=S[id]?.[0]||0;b??=n==2?Math.min(v+1,5):n==1?Math.min(v,1):0;S[id]=[b,Date.now()+INT[b]*TAG,Date.now(),n,S[id]?.[4]||[]];sichern()}
function verwechselt(id,x){const v=S[id]||[0,Date.now(),Date.now(),0,[]];v[4]=[x,...(v[4]||[]).filter(y=>y!=x)].slice(0,3);S[id]=v}
function sichern(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
$('sichern').onclick=()=>{const l=el('a',{href:URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),download:'AnatoLayer Lernstand.json'});l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5e3)};
$('holen').onclick=()=>$('datei').click();$('datei').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const o=JSON.parse(await f.text());let n=0;for(const k in o)if(TEILE[k]&&Array.isArray(o[k])&&o[k].slice(0,4).every(Number.isFinite)&&(!S[k]||o[k][2]>S[k][2])){S[k]=o[k];n++}sichern();$('holen').textContent=n+' Einträge übernommen'}catch(x){$('holen').textContent='Datei nicht lesbar'}};
