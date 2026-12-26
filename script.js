const $=id=>document.getElementById(id),root=document.documentElement;
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const label=()=>$('theme').textContent=dark()?'Light mode':'Dark mode';
try{const s=localStorage.getItem('theme');if(s)root.dataset.theme=s}catch(e){}
label();
$('theme').onclick=()=>{root.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};
if($('slots')){
const M=8,HOLD=2.5,cells=[...Array(M)].map(()=>$('slots').appendChild(document.createElement('div')));
let E=5,ends,tot,blk,next,timer;
const now=()=>performance.now()/1000,expo=m=>-m*Math.log(1-Math.random());
const erlang=()=>{let v=1;for(let i=1;i<=M;i++)v=1+v*i/E;return 1/v};
const show=()=>{const t=now();cells.forEach((c,i)=>c.className=ends[i]>t?'busy':'');$('tot').textContent=tot;$('blk').textContent=blk;$('obs').textContent=tot>=20?(100*blk/tot).toFixed(1)+'%':'–';$('thy').textContent=(100*erlang()).toFixed(1)+'%'};
const reset=()=>{ends=Array(M).fill(0);tot=blk=0;next=now()+expo(HOLD/E);show()};
const tick=()=>{const t=now();while(t>=next){tot++;const f=ends.findIndex(x=>x<=t);f<0?blk++:ends[f]=t+expo(HOLD);next+=expo(HOLD/E)}show()};
$('load').oninput=e=>{E=+e.target.value;$('loadv').textContent=E;reset()};
$('pp').onclick=e=>{if(timer){clearInterval(timer);timer=0}else{reset();timer=setInterval(tick,100)}e.target.textContent=timer?'Pause':'Start'};
reset();
}
