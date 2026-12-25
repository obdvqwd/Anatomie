// ---- Üben: Runden mit Rückkopplung ----
// Karte {k,art}: frei oder hilfe. Nicht gewusst kommt nach 3 Karten mit Hilfe wieder, danach frei. Unsicher nach 7 Karten. Verwechslungen werden gegenübergestellt.
let qs='m',qr='alle',nurSchwach=false,Q=[],R={},ziel=null,karte=null,vers=0,falsch=null,ges=0,fertig=false;const RUNDE=12;
const INNEN=new Set(['bron','gcin','mitr','trik','pulk','papi','pand','taen','koro','test','samb','pros','harn','icin','icim','trth','vpul','hven','samd','ging','sept','v4','aqua','comm','zwis','cain','plch','weis','insu','isp','itv','rot','leva','cocc','spha','loca','rcan','rcla','loco','lc','kvom','klac','kpal','keth','kcon','ksph','duod','rekt','appe']);
const RG={alle:'Ganzer Körper',ko:'Kopf und Hals',ru:'Rumpf',ar:'Arm und Hand',be:'Bein und Fuß'},gr=r=>r=='ha'?'ar':r=='fu'?'be':r;
const menge=(q=qr)=>Object.keys(TEILE).filter(k=>TEILE[k].s==qs&&(q=='alle'||gr(TEILE[k].r)==q)&&!(tab=='find'&&INNEN.has(k))&&!/^(ph|d_|rk|[ul]z)/.test(k));
const stand=k=>!S[k]?-1:S[k][3],schwach=k=>{const s=stand(k);return s==0||s==1};
function quiz(){solo=null;$('qs').replaceChildren(...Object.keys(SYS).map(k=>el('button',{textContent:SYS[k],'aria-pressed':String(k==qs),onclick:()=>{qs=k;qr='alle';nurSchwach=false;quiz()}})));
 const da=new Set(Object.values(TEILE).filter(t=>t.s==qs).map(t=>gr(t.r)));$('qr').hidden=da.size<2;$('qr').replaceChildren(...Object.entries(RG).filter(([r])=>r=='alle'||da.has(r)).map(([r,n])=>el('button',{textContent:n,'aria-pressed':String(r==qr),onclick:()=>{qr=r;nurSchwach=false;quiz()}})));
 const l=menge(),j=Date.now(),sch=l.filter(schwach);if(!sch.length)nurSchwach=false;
 const rang=a=>misch(a).sort((x,y)=>stand(x)-stand(y)||S[x][1]-S[y][1]);let w;
 if(nurSchwach)w=rang(sch).slice(0,RUNDE);else{w=rang(l.filter(k=>S[k]&&(S[k][1]<=j||S[k][3]==0))).slice(0,8);w.push(...misch(l.filter(k=>!S[k])).slice(0,RUNDE-w.length));if(w.length<RUNDE)w.push(...rang(l.filter(k=>S[k]&&!w.includes(k))).slice(0,RUNDE-w.length))}
 Q=w.map(k=>({k,art:'frei'}));R={};ges=Q.length;frage()}
function lage(){const l=menge(),n=[0,0,0];l.forEach(k=>{const s=stand(k);if(s>=0)n[s]++});const b=el('div',{class:'balken'},...[2,1,0].map(i=>{const x=el('i',{class:'b'+i});x.style.width=n[i]/l.length*100+'%';return x}));
 const sch=n[0]+n[1];return el('div',{style:'margin-bottom:14px'},b,el('p',{class:'mut',style:'margin:6px 0 0',textContent:`${n[2]} sicher, ${n[1]} wackelig, ${n[0]} nicht gewusst, ${l.length-n[0]-n[1]-n[2]} neu`}),sch?el('button',{style:'margin-top:8px','aria-pressed':String(nurSchwach),textContent:nurSchwach?'Nur Schwachstellen, an':`Nur Schwachstellen üben (${sch})`,onclick:()=>{nurSchwach=!nurSchwach;quiz()}}):null)}
function kulisse(k){const t=TEILE[k];nur=null;solo=null;weg=[];wahl=null;farbe=farbe=='nerv'?'natur':farbe;for(const s in SYS)an[s]=0;an.k=1;an[t.s]=1;geist=t.s!='k'&&t.s!='m'&&glas(k);schicht=0;
 const l=teile.filter(p=>p.k==k);if(t.s=='m')schicht=Math.max(0,Math.min(...l.map(p=>p.s||1))-1);if(t.s=='h'&&tief(k))weg=[teile.filter(p=>RINDE.has(p.k))];
 ort=t.s=='h'?'ko':t.s=='o'?(t.r=='ko'?'ko':'ru'):t.r}
// die ähnlichsten Alternativen: zuerst frühere Verwechslungen, dann die nächsten Nachbarn
const mitteVon=k=>{const l=teile.filter(p=>p.k==k),e=l.filter(p=>p.d!='l');return box(e.length?e:l).getCenter(new THREE.Vector3())};
function alternativen(k){const l=menge('alle').filter(x=>x!=k),v=(S[k]?.[4]||[]).filter(x=>l.includes(x)),m=mitteVon(k),nah=l.filter(x=>!v.includes(x)&&TEILE[x].n!=TEILE[k].n).map(x=>[x,mitteVon(x).distanceTo(m)]).sort((a,b)=>a[1]-b[1]).slice(0,6).map(x=>x[0]);return [...v.slice(0,2),...misch(nah)].slice(0,3)}
const blick=(l,t)=>HINTEN(l)?HINT:t.s=='h'?V(-1,-.3,.15):VORN,rechts=k=>{const l=teile.filter(p=>p.k==k),e=l.filter(p=>p.d!='l');return e.length?e:l};
function kopf(){const s=R[ziel];return[el('p',{class:'mut',textContent:`${SYS[TEILE[ziel].s]}, noch ${Q.length} ${Q.length==1?'Karte':'Karten'} in dieser Runde`}),s?el('p',{class:'marke',textContent:karte.art=='hilfe'?'Nochmal, diesmal mit Hilfe':karte.kontrast?'Zum Vergleich, das hattest du verwechselt':s.f?'Jetzt ohne Hilfe':'Warst du unsicher, also nochmal'}):karte.kontrast?el('p',{class:'marke',textContent:'Zum Vergleich, das hattest du verwechselt'}):null].filter(Boolean)}
function frage(){fertig=false;vers=0;falsch=null;if(!Q.length){ende();return}
 karte=Q[0];ziel=karte.k;kulisse(ziel);const l=teile.filter(p=>p.k==ziel),t=TEILE[ziel],hilfe=karte.art=='hilfe',vier=hilfe?misch([ziel,...alternativen(ziel)]):null;regler();
 if(tab=='find'){if(hilfe)nur=new Set(vier);zeichne();schild('Finde: '+t.n);fahr(hilfe?gross(box(vier.flatMap(rechts))):bereich(ort),blick(l,t));
  $('qf').replaceChildren(lage(),el('div',{class:'info'},...kopf(),el('h2',{style:'margin-top:4px',textContent:t.n}),el('p',{id:'qm',style:'margin-top:8px',textContent:hilfe?`Nur ${vier.length} Strukturen sind zu sehen. Tippe die richtige an.`:'Dreh den Körper und tippe die Struktur an.'}),el('div',{class:'reihe',style:'margin-top:12px'},el('button',{textContent:'Zeig sie mir',onclick:()=>loese(false)}))))}
 else{wahl={k:ziel,alle:true};zeichne();schild('Was ist gelb markiert?');fahr(gross(box(rechts(ziel))),blick(l,t));
  const inp=el('input',{type:'text',id:'qn',placeholder:'Name eintippen oder laut sagen',autocomplete:'off','aria-label':'Name der Struktur'}),aw=el('div',{class:'liste',style:'margin-top:8px'}),wahlen=()=>aw.append(...(vier||misch([ziel,...alternativen(ziel)])).map(k=>el('button',{textContent:TEILE[k].n,onclick:()=>auf(TEILE[k].n,k)})));inp.onkeydown=e=>{if(e.key=='Enter')auf(inp.value)};if(hilfe)wahlen();
  $('qf').replaceChildren(lage(),el('div',{class:'info'},...kopf(),el('h3',{style:'margin:4px 0 10px',textContent:'Wie heißt die gelbe Struktur?'}),...(hilfe?[]:[inp]),el('div',{class:'reihe',style:'margin-top:10px'},el('button',{class:'p',textContent:'Aufdecken',onclick:()=>auf(inp.value)}),hilfe?null:el('button',{textContent:'4 Vorschläge',onclick:e=>{e.currentTarget.remove();vers=1;wahlen()}})),aw))}}
function gross(b){const g=b.getSize(new THREE.Vector3()),m=Math.max(g.x,g.y,g.z)*.2+18;return b.clone().expandByScalar(m)}
const tage=n=>n==1?'morgen wieder':`in ${n} Tagen wieder`;
// Antwortknöpfe. ohne=true: die Struktur wurde nicht selbst gefunden, dann gibt es kein „Gewusst“
function noten(ohne){const s=S[ziel]?.[0]||0,b=R[ziel]?.f?1:Math.min(s+1,5),x=[['Nicht gewusst','gleich mit Hilfe'],['Unsicher','später nochmal'],['Gewusst',karte.art=='hilfe'?'gleich ohne Hilfe':tage(INT[b])]];return el('div',{class:'reihe note',style:'margin-top:14px'},...x.map(([n,u],i)=>i==2&&ohne?null:el('button',{class:'n'+i,onclick:()=>bewerte(i)},n,el('small',{textContent:u}))))}
function bewerte(n){const c=Q.shift(),k=c.k,s=R[k]??={f:0,u:0},rein=(p,x)=>{if(!Q.some(q=>q.k==x.k))Q.splice(Math.min(p,Q.length),0,x)};s.n=n;
 if(n==0){s.f++;werte(k,0);if(s.f<4)rein(3,{k,art:'hilfe'})}
 else if(n==1){s.u++;werte(k,1);if(s.u<3)rein(7,{k,art:'frei'})}
 else if(c.art=='hilfe')rein(5,{k,art:'frei'});else s.f||s.u?werte(k,1,1):werte(k,2);
 if(falsch&&menge('alle').includes(falsch)&&!R[falsch]&&!Q.some(q=>q.k==falsch&&q.kontrast)){Q=Q.filter(q=>q.k!=falsch);rein(1,{k:falsch,art:'frei',kontrast:true})}
 frage()}
// Gegenüberstellung nach einer Verwechslung
function vergleich(){if(!falsch)return null;const a=TEILE[ziel],b=TEILE[falsch],z=a.s=='m'&&b.s=='m'?[['Ansatz','a'],['Funktion','f'],['Innervation','i']]:[['Merke','t']];
 return el('div',{class:'vgl'},el('h3',{textContent:'Verwechselt mit: '+b.n}),el('dl',{},...z.filter(([,f])=>a[f]!=b[f]).map(([n,f])=>el('div',{},el('dt',{textContent:n}),el('dd',{},el('strong',{textContent:a.n+': '}),a[f]),el('dd',{style:'margin-top:4px'},el('strong',{textContent:b.n+': '}),b[f])))),el('button',{style:'margin-top:10px',textContent:'Beide zeigen',onclick:e=>{solo=null;nur=new Set([ziel,falsch]);wahl={k:ziel,alle:true};zeichne();schild('Gelb: '+a.n);fahr(gross(box([...rechts(ziel),...rechts(falsch)])))}}))}
function auf(x,k){if(fertig)return;fertig=true;const t=TEILE[ziel],e=norm(x||''),r=k?k==ziel||TEILE[k].n==t.n:e&&(norm(t.n)==e||e.length>4&&norm(t.n).startsWith(e));if(e&&!r){falsch=k||INDEX.find(i=>i[0]!=ziel&&TEILE[i[0]].s==t.s&&i[1]==e)?.[0]||null;if(falsch)verwechselt(ziel,falsch)}schild(t.n);
 $('qf').replaceChildren(lage(),el('div',{class:'info'},el('p',{class:'mut',textContent:e?r?'Richtig':'Deine Antwort: '+x:'Lösung'}),el('h2',{textContent:t.n}),felder(t,true),vergleich(),noten(!!e&&!r||vers>0&&karte.art!='hilfe')));$('qf').scrollIntoView({block:'nearest'})}
function rate(p){if(fertig||!ziel)return;if(!p){$('qm').textContent='Daneben. Tippe direkt auf eine Struktur.';return}if(p.k==ziel||TEILE[p.k].n==TEILE[ziel].n){loese(true,p);return}
 if(TEILE[p.k].s!=TEILE[ziel].s){$('qm').textContent=`Das ist: ${TEILE[p.k].n}. Gesucht ist etwas aus: ${SYS[TEILE[ziel].s]}.`;return}
 vers++;falsch=p.k;verwechselt(ziel,p.k);$('qm').textContent=`Das ist: ${TEILE[p.k].n}.`+(vers>2?' Tipp: '+REG[TEILE[ziel].r]+'.':' Versuch es noch einmal.')}
// Nach dem Lösen bleibt bis zur Bewertung nur die gesuchte Struktur am Skelett stehen
function loese(ok,p){fertig=true;const t=TEILE[ziel],l=teile.filter(q=>q.k==ziel);wahl=null;nur=null;solo=ziel;zeichne();if(!ok||karte.art=='hilfe')fahr(gross(box(rechts(ziel))),ok?null:blick(l,t));schild(t.n);
 const um=el('button',{style:'margin-top:12px',textContent:'Umgebung zeigen',onclick:()=>{if(solo){solo=null;wahl={k:ziel,alle:true};um.textContent='Nur diese Struktur zeigen'}else{solo=ziel;wahl=null;nur=null;um.textContent='Umgebung zeigen'}zeichne()}});
 $('qf').replaceChildren(lage(),el('div',{class:'info'},el('p',{class:'mut',textContent:ok?vers?`Gefunden nach ${vers+1} Versuchen`:'Richtig':'Hier liegt sie'}),el('h2',{textContent:t.n}),felder(t,true),um,vergleich(),el('p',{class:'mut',style:'margin-top:14px',textContent:'Wie sicher warst du? Damit geht es weiter.'}),noten(!ok||vers>0)));$('qf').scrollIntoView({block:'nearest'})}
function ende(){ziel=null;karte=null;solo=null;wahl=null;nur=null;zeichne();schild('');const E=Object.entries(R),a=E.filter(([,s])=>s.f),b=E.filter(([,s])=>!s.f&&s.u),c=E.filter(([,s])=>!s.f&&!s.u);
 const liste=(n,l)=>l.length?[el('p',{class:'mut',style:'margin:14px 0 6px',textContent:n}),el('div',{class:'chips'},...l.map(([k])=>el('button',{textContent:TEILE[k].n,onclick:()=>{location.hash='entd';geh('entd');waehle(k,null,true)}})))]:[];
 $('qf').replaceChildren(lage(),el('div',{class:'info'},el('h2',{textContent:'Runde fertig'}),el('p',{style:'margin-top:6px',textContent:`${c.length} von ${E.length} direkt gewusst.`+(a.length||b.length?' Der Rest kommt in der nächsten Runde zuerst dran.':'')}),el('div',{class:'reihe',style:'margin-top:12px'},el('button',{class:'p',textContent:'Nächste Runde',onclick:()=>{nurSchwach=false;quiz()}}),a.length||b.length?el('button',{textContent:'Nur Schwachstellen üben',onclick:()=>{nurSchwach=true;quiz()}}):null),...liste('Nicht gewusst, tippen zum Nachlesen',a),...liste('Unsicher',b)))}
