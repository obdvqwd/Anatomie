// ---- Laden ----
// koerper.dat ist gzip. Darin stehen Punkte und Dreiecke als kleine Differenzen, hier werden sie zurückgerechnet.
async function modell(){const r=await fetch('koerper.dat');if(!r.ok)throw Error('Modell fehlt: '+r.status);const ganz=+r.headers.get('content-length')||0;let o=0;
 const zaehl=new TransformStream({transform(c,k){o+=c.length;$('lbal').style.width=Math.min(100,o/(ganz||5.8e6)*100)+'%';$('ltext').textContent=`Der Körper wird geladen, ${(o/1e6).toFixed(1).replace('.',',')} MB`;k.enqueue(c)}});
 const b=new Uint8Array(await new Response(r.body.pipeThrough(zaehl).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 const nv=NETZE.reduce((s,n)=>s+n[3],0),ni=NETZE.reduce((s,n)=>s+n[4]*3,0),A=[0,nv*2,nv*4,nv*6];let v0=0,i0=0;const puf=new Uint8Array(Math.max(...NETZE.map(n=>n[2]+n[3]*7+n[4]*6))+2),lies=(s,n,i)=>{const z=b[s+i]|b[s+n+i]<<8;return z>>1^-(z&1)};
 for(const n of NETZE){const[,,of,p,t]=n,q=new Uint16Array(puf.buffer,of,p*3),x=new Uint16Array(puf.buffer,of+p*6,t*3);for(let a=0;a<3;a++){let w=0;for(let i=0;i<p;i++)q[i*3+a]=w=w+lies(A[a],nv,v0+i)&65535}let w=0;for(let i=0;i<t*3;i++)x[i]=w=w+lies(A[3],ni,i0+i)&65535;
  puf.set(b.subarray(nv*6+ni*2+v0,nv*6+ni*2+v0+p),of+p*6+t*6);v0+=p;i0+=t*3}return puf}
// Faserkoordinaten: Hauptachse des Muskels, damit die Streifen längs laufen
function faser(v){const n=v.length/3,m=[0,0,0],c=[0,0,0,0,0,0];for(let i=0;i<v.length;i++)m[i%3]+=v[i]/n;for(let i=0;i<v.length;i+=3){const x=v[i]-m[0],y=v[i+1]-m[1],z=v[i+2]-m[2];c[0]+=x*x;c[1]+=x*y;c[2]+=x*z;c[3]+=y*y;c[4]+=y*z;c[5]+=z*z}
 let a=[.3,.2,1];for(let k=0;k<24;k++){const[x,y,z]=a,b=[c[0]*x+c[1]*y+c[2]*z,c[1]*x+c[3]*y+c[4]*z,c[2]*x+c[4]*y+c[5]*z],l=Math.hypot(...b)||1;a=b.map(q=>q/l)}
 const A=V(...a),B=V(Math.abs(a[0])<.8?1:0,Math.abs(a[0])<.8?0:1,0).cross(A).normalize(),C=A.clone().cross(B),o=new Float32Array(v.length);for(let i=0;i<v.length;i+=3){const x=v[i],y=v[i+1],z=v[i+2];o[i]=B.x*x+B.y*y+B.z*z;o[i+1]=C.x*x+C.y*y+C.z*z;o[i+2]=A.x*x+A.y*y+A.z*z}return o}
let bereit=false;
(async()=>{info();regler();geh(location.hash.slice(1));try{const puf=await modell();$('ltext').textContent='Der Körper wird aufgebaut';await new Promise(r=>setTimeout(r,30));
 const SC=1690/65535;NETZE.forEach(([k,d,of,nv,nt,mi,ma,s,st,sb],i)=>{const q=new Uint16Array(puf.buffer.slice(of,of+nv*6)),g=new THREE.BufferGeometry(),v=new Float32Array(nv*3);for(let j=0;j<nv*3;j+=3){v[j]=q[j]*SC-330;v[j+1]=q[j+1]*SC-240;v[j+2]=q[j+2]*SC-14}
  g.setAttribute('position',new THREE.BufferAttribute(v,3));g.setIndex(new THREE.BufferAttribute(new Uint16Array(puf.buffer.slice(of+nv*6,of+nv*6+nt*6)),1));g.computeVertexNormals();g.computeBoundingSphere();
  const zu=puf.subarray(of+nv*6+nt*6,of+nv*7+nt*6),ex=new Uint8Array(nv*2);for(let j=0;j<nv;j++){ex[j*2]=(zu[j]>>3)*8.226;ex[j*2+1]=(zu[j]&7)*36.4}
  g.setAttribute('ex',new THREE.BufferAttribute(ex,2,true));g.setAttribute('fa',new THREE.BufferAttribute(TEILE[k].s=='m'?faser(v):v,3));
  g.boundingBox=null;const p={k,d,s,b:new THREE.Box3(V(...mi),V(...ma))};p.m=new THREE.Mesh(g);p.m.matrixAutoUpdate=false;p.m.userData.p=p;teile.push(p);szene.add(p.m);
  if(st){const h=new THREE.BufferGeometry();for(const a in g.attributes)h.setAttribute(a,g.attributes[a]);h.setIndex(new THREE.BufferAttribute(g.index.array.slice((nt-st)*3),1));const b=new THREE.Box3(V(...sb.slice(0,3)),V(...sb.slice(3)));h.boundingSphere=b.getBoundingSphere(new THREE.Sphere());const q={k:'s_'+k,d,s:0,b,von:p};q.m=new THREE.Mesh(h);q.m.matrixAutoUpdate=false;q.m.userData.p=q;teile.push(q);szene.add(q.m)}});
 $('lade').remove();bereit=true;kam.position.set(-900,-3300,1100);ste.target.set(0,-95,830);ste.update();const t=tab;tab='';geh(t);
 }catch(e){console.error(e);$('ltext')&&($('ltext').textContent=(location.protocol=='file:'?'Bitte über start.bat oder die Website öffnen, nicht per Doppelklick auf index.html.':window.DecompressionStream?'Der Körper konnte nicht geladen werden. Lade die Seite bitte neu.':'Dein Browser ist zu alt für den Atlas. Bitte aktualisieren.'))}})();
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('offline.js').catch(()=>{});
