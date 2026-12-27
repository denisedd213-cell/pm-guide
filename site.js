{
const $=s=>document.querySelector(s),root=document.documentElement.dataset.root;
const L=$("#list"),on=$("#list [aria-current]");if(on){const y=on.offsetTop-L.offsetTop;if(y>L.clientHeight-60)L.scrollTop=y-120}
addEventListener("keydown",e=>{if(e.key=="Escape")$("#open").checked=false});
L.addEventListener("click",e=>{if(e.target.closest("a"))$("#open").checked=false});
let asked=false;const q=$("#q");
q.addEventListener("focus",()=>{if(asked)return;asked=true;const s=document.createElement("script");s.src=root+"search.js";s.onload=find;document.head.append(s)});
const find=()=>{const k=q.value.toLowerCase().split(/\s+/).filter(Boolean);let c=0;document.querySelectorAll("#list details").forEach(d=>{let m=0;d.querySelectorAll("a[data-i]").forEach(a=>{const s=(window.SEARCH?.[a.dataset.i]||a.textContent).toLowerCase(),y=k.every(w=>s.includes(w));a.style.display=y?"":"none";m+=y});d.hidden=!m;d.open=k.length?!!m:!!d.querySelector("[aria-current]");c+=m});$("#none").hidden=!!c};
q.addEventListener("input",find);
const layer=()=>{const e=$(".hero");$("#snow").style.zIndex=e&&scrollY<e.offsetHeight*.7?2:0};addEventListener("scroll",layer,{passive:true});layer();
const cv=$("#snow"),x=cv.getContext("2d");let F=[],W,H,raf=0,t0=0;let snow=!matchMedia("(prefers-reduced-motion:reduce)").matches;try{const s=localStorage.getItem("snow");if(s)snow=s=="1"}catch{}
const draw=()=>{x.clearRect(0,0,W,H);x.fillStyle="#fff";for(const f of F){x.globalAlpha=f.a;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}};
const size=()=>{const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;x.setTransform(r,0,0,r,0,0);const n=Math.min(170,Math.round(W*H/7500));while(F.length<n){const z=Math.random();F.push({x:Math.random()*W,y:Math.random()*H,r:.8+z*z*3.2,v:18+z*48,a:.25+z*.45,p:Math.random()*7})}F.length=n;draw()};
const step=t=>{const d=Math.min(.05,(t-t0)/1e3);t0=t;const w=Math.sin(t/7e3)*14;for(const f of F){f.y+=f.v*d;f.x+=(w+Math.sin(t/900+f.p)*12)*d;if(f.y>H+5){f.y=-5;f.x=Math.random()*W}if(f.x>W+5)f.x=-5;if(f.x<-5)f.x=W+5}draw();raf=requestAnimationFrame(step)};
const go=()=>{cancelAnimationFrame(raf);if(snow){t0=performance.now();raf=requestAnimationFrame(step)}$("#tog").textContent=snow?"暫停下雪":"開始下雪"};
$("#tog").addEventListener("click",()=>{snow=!snow;try{localStorage.setItem("snow",snow?"1":"0")}catch{}go()});addEventListener("resize",size);size();go();
}
