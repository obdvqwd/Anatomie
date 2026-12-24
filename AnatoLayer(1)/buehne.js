// ---- 3D Bühne ----
const bu=$('buehne'),szene=new THREE.Scene(),kam=new THREE.PerspectiveCamera(32,1,5,9000);kam.up.set(0,0,1);
let ren;try{ren=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){$('ltext').textContent='Dein Browser zeigt hier kein 3D an. Probier es am Computer oder in einem anderen Browser.';throw e}
ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setClearColor(0,0);ren.outputEncoding=THREE.sRGBEncoding;bu.prepend(ren.domElement);ren.domElement.setAttribute('aria-label','Drehbarer 3D Körper');
szene.add(new THREE.HemisphereLight(0xfff6ee,0x6a5060,.62));for(const[c,i,x,y,z]of[[0xfff2e2,.95,-420,620,500],[0xbfd0ff,.3,700,120,200],[0xffe3d6,.34,250,350,-900]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);kam.add(l);l.target=kam}szene.add(kam);
const ste=new THREE.OrbitControls(kam,ren.domElement);ste.enableDamping=false;ste.enableZoom=false;ste.touches.TWO=-1;
let faellig=false;const mal=()=>{if(!faellig){faellig=true;requestAnimationFrame(()=>{faellig=false;{const d=kam.position.distanceTo(ste.target);DICK.value=Math.min(1.5,Math.max(0,d-500)*.0006);kam.near=Math.max(.6,Math.min(d*.03,40));kam.updateProjectionMatrix();ren.render(szene,kam)}})}};
ste.addEventListener('change',mal);
const ro=new ResizeObserver(()=>{const w=bu.clientWidth,h=bu.clientHeight-62;if(w<1||h<1)return;ren.setSize(w,h,false);kam.aspect=w/h;kam.updateProjectionMatrix();mal()});ro.observe(bu);

const teile=[],nach={};const MAT={};
// Oberfläche: Muskelfasern, Sehnenglanz und eingebackene Schatten im Shader. art: 0 Knochen, 1 Muskel, 2 glatt, 3 Organ, 4 durchsichtig, 5 markiert
const RAU=[.62,.5,.42,.34,.6,.55,.38],DICK={value:0},RAUSCH=`varying vec2 vEx;varying vec3 vFa;
float ha(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ra(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(ha(i),ha(i+vec3(1,0,0)),f.x),mix(ha(i+vec3(0,1,0)),ha(i+vec3(1,1,0)),f.x),f.y),mix(mix(ha(i+vec3(0,0,1)),ha(i+vec3(1,0,1)),f.x),mix(ha(i+vec3(0,1,1)),ha(i+vec3(1,1,1)),f.x),f.y),f.z);}
float weit(float w){return 1.-smoothstep(.25,1.1,w);}`;
const HOEHE=[`float w=max(length(fwidth(vFa)),1e-4);float hh=(ra(vFa*.22)-.5)*.5*weit(w*.22)+(ra(vFa*1.3)-.5)*.32*weit(w*1.3);`,
 `float w=max(length(fwidth(vFa.xy)),1e-4);vec3 q=vFa+vec3(ra(vFa*.03)*5.,ra(vFa.yzx*.03)*5.,0.);float hh=(ra(q*vec3(.33,.33,.012))-.5)*.9*weit(w*.33)+(ra(q*vec3(1.25,1.25,.03))-.5)*.75*weit(w*1.25);`,
 `float w=max(length(fwidth(vFa)),1e-4);float hh=(ra(vFa*.8)-.5)*.3*weit(w*.8);`,`float w=max(length(fwidth(vFa)),1e-4);float hh=(ra(vFa*.12)-.5)*.5+(ra(vFa*.5)-.5)*.3*weit(w*.5);`];
const mat=(f,art,vor)=>MAT[f+art+!!vor]||(MAT[f+art+!!vor]=neuMat(f,art,vor));
function neuMat(f,art,vor){const g=art==4,m=new THREE.MeshStandardMaterial({color:new THREE.Color(f).convertSRGBToLinear(),roughness:RAU[art],metalness:0,side:THREE.DoubleSide,transparent:g,depthWrite:!g});if(vor){m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-4}if(art==5)m.emissive=new THREE.Color('#4a3000');
 m.extensions={derivatives:true};m.customProgramCacheKey=()=>'ka'+art;const h=HOEHE[art>3?2:art];
 m.onBeforeCompile=s=>{s.uniforms.dick=DICK;s.vertexShader='uniform float dick;attribute vec2 ex;attribute vec3 fa;varying vec2 vEx;varying vec3 vFa;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvEx=ex;vFa=fa;'+(art==6?'transformed+=objectNormal*dick;':''));
  s.fragmentShader=RAUSCH+'\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+h+(art==1?'diffuseColor.rgb*=1.+hh*.55;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.72,.60)*(1.+hh*.16),smoothstep(.12,.78,vEx.y));':art==4?'':'diffuseColor.rgb*=1.+hh*.3;')+(art==4?'':'float ao=vEx.x;diffuseColor.rgb*=mix(vec3(.30,.20,.19),vec3(1.),smoothstep(0.,.92,ao));'))
   .replace('#include <normal_fragment_maps>',art==4?'float rd=1.-abs(dot(normalize(vViewPosition),normal));diffuseColor.a=.035+.42*rd*rd*rd;':`#include <normal_fragment_maps>
   {vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1);vec3 gr=sign(de)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(de)*normal-gr*${art==1?'.32*(1.-.6*vEx.y)':'.3'});}`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(art==1?'roughnessFactor=mix(roughnessFactor,.36,vEx.y);':''))};return m}
const ART={k:0,m:1,s:2,b:2,a:6,v:6,n:6,o:3,h:3};
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7)/997;
const NATUR={k:[.125,.34,.8],m:[.994,.5,.35],s:[.11,.3,.87],b:[.13,.26,.78],a:[.995,.76,.45],v:[.61,.48,.45],n:[.128,.85,.6],o:[.03,.42,.58],h:[.97,.34,.72]};
const ORGF={lebe:'#8e3a2c',gall:'#4f8a3c',milz:'#7b2d4e',nier:'#9c4036',nebe:'#e0b04a',panc:'#e3b173',maga:'#d98b7a',lob:'#e2a3a0',lmi:'#d99591',lun:'#cf8984',trac:'#cfd9dc',bron:'#bccbd0',herz:'#b5322f',blas:'#e0c06a',uret:'#e7cf8a',harn:'#e7cf8a',auge:'#f4f4ee',thym:'#d8b48f',oeso:'#c98276',weis:'#f1e9dc',vela:'#69b4e0',v3:'#69b4e0',v4:'#69b4e0',aqua:'#69b4e0',plch:'#c64f6b'};
const KEIM={k:'#4c8df0',m:'#e2574c',e:'#f2c037'},KN={k:'Ektoderm und Neuralleiste',m:'Mesoderm',e:'Entoderm'};
let farbe='natur';
function farb(p){const t=TEILE[p.k];if(farbe=='keim')return KEIM[t.kb];if(farbe=='nerv'&&t.s=='m')return NERVEN[t.nk][1];
 if(ORGF[p.k])return ORGF[p.k];if(p.k=='apul')return '#3f62b0';if(p.k=='vpul')return '#c62f2f';if(ohneM&&farbe=='natur'&&(t.s=='s'||t.s=='b'))return t.s=='s'?'#8fd0e6':'#9ad79a';
 const[h,s,l]=NATUR[t.s],q=hash(p.k)-.5;return '#'+new THREE.Color().setHSL((h+q*(t.s=='o'?.06:t.s=='h'?.42:t.s=='m'?.014:DUENN.includes(t.s)?.01:.02)+1)%1,s,l+q*(t.s=='k'?.04:t.s=='m'?.09:.07)).getHexString()}
