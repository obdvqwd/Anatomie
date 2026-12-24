// ---- Sichtbarkeit ----
const an={k:1,m:1,s:0,b:1,a:0,v:0,n:0,o:0,h:0};let schicht=0,weg=[],nur=null,wahl=null,geist=false,solo=null;
const glas=k=>{const t=TEILE[k];return t.s=='o'||t.s=='h'||'avn'.includes(t.s)&&(t.r=='ko'||t.r=='ru')||t.s=='k'};
function zustand(p){const t=TEILE[p.k];if(solo)return p.k==solo?(t.s=='k'?2:1):t.s=='k'?(glas(solo)?.5:1):0;if(wahl&&(p==wahl.p||wahl.alle&&p.k==wahl.k))return 2;if(nur&&TH!=null&&tab=='them'&&p.d=='l'&&/INNEN|SEIT/.test(THEMEN[TH][6]))return 0;if(nur)return nur.has(p.k)?1:t.s=='k'?(geist||nur.size==1&&glas([...nur][0])||nur.size>4?.5:1):0;if(weg.some(w=>w.includes(p)))return 0;
 if(!an[t.s]&&!(t.s=='s'&&!p.von&&an.m))return 0;if(t.s=='m'&&p.s&&p.s<=schicht)return 0;if(t.s=='b'&&schicht>1&&an.m&&!an.b2)return 0;return geist&&t.s=='k'?.5:1}
let ohneM=false;function zeichne(){ohneM=true;for(const p of teile){p.z=zustand(p);if(p.z&&TEILE[p.k].s=='m')ohneM=false}for(const p of teile){const z=p.z,t=TEILE[p.k];p.m.visible=z>0;if(z)p.m.material=z==2?mat('#ffcf33',5,p.von):z==.5?mat('#cdbbe6',4):mat(farb(p),ART[t.s],p.von);p.m.renderOrder=z==.5?1:0}mal()}
const box=l=>{const b=new THREE.Box3();l.forEach(p=>b.union(p.b));return b};
let ani=0;
function fahr(b,r){const c=b.getCenter(new THREE.Vector3()),g=b.getSize(new THREE.Vector3());r=(r||kam.position.clone().sub(ste.target)).normalize();
 const f=Math.tan(kam.fov*Math.PI/360),br=Math.abs(r.x)>.7?g.y:g.x,d=Math.max(g.z/f/2,br/f/2/kam.aspect,40)*1.16+Math.min(g.x,g.y)/2,ziel=c.clone().addScaledVector(r,d);
 const a0=kam.position.clone(),t0=ste.target.clone(),s=performance.now(),n=++ani,ru=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sch=j=>{if(n!=ani)return;const q=ru?1:Math.min(1,(j-s)/420),e=q*q*(3-2*q);kam.position.lerpVectors(a0,ziel,e);ste.target.lerpVectors(t0,c,e);const w=kam.position.clone().sub(ste.target),dd=a0.distanceTo(t0)*(1-e)+d*e;kam.position.copy(ste.target).addScaledVector(w.lengthSq()>1?w.normalize():r,dd);ste.update();mal();if(q<1)requestAnimationFrame(sch)};requestAnimationFrame(sch)}
ste.addEventListener('start',()=>ani++);
const V=(x,y,z)=>new THREE.Vector3(x,y,z),VORN=V(0,-1,.04),HINT=V(0,1,.04),SEIT=V(-1,-.02,.04);
const bereich=r=>r=='ganz'?box(teile):box(teile.filter(p=>{const t=TEILE[p.k];if(t.s!='k'&&(t.s!='m'||r!='ru'))return false;return r=='ko'?t.r=='ko'&&p.b.min.z>1430:r=='ru'?t.r=='ru':t.r==r&&p.d!='l'||r=='ar'&&t.r=='ha'&&p.d!='l'&&t.s=='k'}));
const SICHT=[['Vorn',()=>fahr(aktuell(),VORN)],['Hinten',()=>fahr(aktuell(),HINT)],['Seite',()=>fahr(aktuell(),SEIT)],...[['ganz','Ganzer Körper'],['ko','Kopf'],['ru','Rumpf'],['ar','Arm'],['ha','Hand'],['be','Bein'],['fu','Fuß']].map(([r,n])=>[n,()=>{ort=r;fahr(bereich(r))}])];
let ort='ganz';const aktuell=()=>wahl&&tab=='entd'?box(teile.filter(p=>p==wahl.p||wahl.alle&&p.k==wahl.k)):solo?box(teile.filter(p=>p.k==solo)):nur&&tab=='them'?box(teile.filter(p=>nur.has(p.k))):bereich(ort);
$('sicht').append(...SICHT.map(([n,f])=>el('button',{textContent:n,onclick:f})));
