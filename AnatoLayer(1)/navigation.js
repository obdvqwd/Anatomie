// ---- Navigation ----
let tab='entd';const TABS=[['entd','Entdecken'],['find','Finden'],['name','Benennen'],['them','Zusammenhänge']];
$('nav').append(...TABS.map(([i,n])=>el('button',{id:'t-'+i,textContent:n,onclick:()=>{location.hash=i;geh(i)}})));
function geh(i){if(!TABS.some(t=>t[0]==i))i='entd';if(i==tab&&bereit&&$('t-'+i).hasAttribute('aria-current'))return;tab=i;TABS.forEach(([t])=>t==i?$('t-'+t).setAttribute('aria-current','page'):$('t-'+t).removeAttribute('aria-current'));$('s-entd').hidden=i!='entd';$('s-quiz').hidden=i!='find'&&i!='name';$('s-them').hidden=i!='them';document.querySelector('aside').scrollTop=0;if(!bereit)return;
 if(i=='entd'){ziel=null;setzVor(1);ort='ganz';fahr(bereich('ganz'),VORN)}else if(i=='them'){TH=null;themen();ort='ganz';fahr(bereich('ganz'),VORN)}else quiz()}
addEventListener('hashchange',()=>geh(location.hash.slice(1)));
