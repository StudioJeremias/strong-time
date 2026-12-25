{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5519989766080?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Strong Time e quero saber como começar a treinar."));$("[data-year]").textContent=new Date().getFullYear();
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const parte=el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))};
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// as metades da logo abrem e travam de novo com o mouse ou o toque
const lg=$(".topo__l"),t0=performance.now(),bate=()=>{if(performance.now()-t0<3400||lg.classList.contains("de-novo"))return;lg.classList.add("de-novo");setTimeout(()=>lg.classList.remove("de-novo"),850)};lg.onpointerenter=bate;lg.onclick=bate;
// força e tempo: cada escolha encaixa uma metade
const enc=$(".jun .enc"),pega=s=>$(`[data-${s}] [aria-pressed=true]`),pisca=c=>{enc.classList.remove(c);void enc.getBoundingClientRect();enc.classList.add(c)};
const diz=()=>{const f=pega("forca"),t=pega("tempo"),p=$("[data-sua]"),e=$("[data-envia]");
p.textContent=f&&t?`Encaixou: ${f.textContent}, ${t.dataset.m}.`:f?`${f.textContent}. Agora escolha o tempo.`:t?`${t.textContent}. Agora escolha a força.`:"Falta escolher as duas metades.";
liga(e,f&&t?`Olá! Vi o site da Strong Time e quero fazer ${f.dataset.m.replace(/^[ao] /,"")} ${t.dataset.m}. Tem horário?`:f?`Olá! Vi o site da Strong Time e quero saber sobre ${f.dataset.m}. Como funciona?`:t?`Olá! Vi o site da Strong Time e quero treinar ${t.dataset.m}. O que tem nesse horário?`:"Olá! Vi o site da Strong Time e quero saber como começar a treinar.")};
[["forca","f"],["tempo","t"]].forEach(([s,c])=>$$(`[data-${s}] button`).forEach(b=>b.onclick=()=>{const era=pega(s);if(era)era.setAttribute("aria-pressed",false);if(era!=b)b.setAttribute("aria-pressed",true);enc.classList.toggle(c,era!=b);if(era&&era!=b)pisca("troca-"+c);if(enc.matches(".f.t"))pisca("trava");diz()}));diz();
// carpas
const cv=$(".agua"),cx=cv.getContext("2d"),R=Math.random;let W=0,H=0,comida=null,ondas=[],vis=false,roda=0;
const LARG=[.36,.72,.95,1,.93,.78,.58,.38,.22],LJ="#FF5000",BR="#FAF6EF",PT="#111";
const nova=i=>{const x=R()*W,y=R()*H,a=R()*6.28,s=(W<600?.62:.9)*(.8+R()*.5);return{s,a,o:48+i%3*42,v:.8+R()*.5,f:R()*6,p:Array.from({length:9},(_,k)=>[x-Math.cos(a)*k*12*s,y-Math.sin(a)*k*12*s]),al:[R()*W,R()*H],cor:i%3==0?LJ:BR,m:i%3==0?[[3,BR,.7,.3],[6,BR,.6,-.3]]:i%3==1?[[1,LJ,1,.1],[4,LJ,1.15,-.35],[7,LJ,.8,.2]]:[[2,LJ,1.1,.35],[5,LJ,.95,.1],[4,PT,.32,-.7]]}};
let peixes=[];
const mede=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width||r.width==W)return;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);peixes=Array.from({length:W<600?9:15},(_,i)=>nova(i))};
const anda=()=>{for(const p of peixes){const h=p.p[0];let [ax,ay]=p.al;if(comida){const g=Math.atan2(h[1]-comida.y,h[0]-comida.x)+.75;ax=comida.x+Math.cos(g)*p.o*p.s;ay=comida.y+Math.sin(g)*p.o*.8*p.s}else if(Math.hypot(ax-h[0],ay-h[1])<60)p.al=[-40+R()*(W+80),30+R()*(H-60)];
const q=Math.atan2(ay-h[1],ax-h[0]);let d=((q-p.a)%6.283+9.425)%6.283-3.1416;
for(const o of peixes)if(o!=p){const dx=h[0]-o.p[0][0],dy=h[1]-o.p[0][1],k=Math.hypot(dx,dy);if(k<52*p.s&&k>0){h[0]+=dx/k*1.1;h[1]+=dy/k*1.1}}
const gir=comida?.075:.028;p.a+=Math.max(-gir,Math.min(gir,d));const vel=p.v*p.s*(comida?2.7:1.25);p.f+=.09+vel*.03;const a=p.a+Math.sin(p.f)*.22;h[0]+=Math.cos(a)*vel;h[1]+=Math.sin(a)*vel;
for(let i=1;i<9;i++){const b=p.p[i-1],c=p.p[i],dx=c[0]-b[0],dy=c[1]-b[1],k=Math.hypot(dx,dy)||1,l=11.5*p.s;c[0]=b[0]+dx/k*l;c[1]=b[1]+dy/k*l}}
ondas=ondas.filter(o=>(o.r+=1.6)<130);if(comida&&--comida.t<0)comida=null};
const pinta=()=>{cx.clearRect(0,0,W,H);for(const o of ondas){cx.strokeStyle=`rgba(255,255,255,${.5*(1-o.r/130)})`;cx.lineWidth=2;cx.beginPath();cx.ellipse(o.x,o.y,o.r,o.r*.8,0,0,7);cx.stroke()}
for(const p of peixes){const P=p.p,s=p.s,n=P.map((c,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(8,i+1)];return Math.atan2(a[1]-b[1],a[0]-b[0])}),pt=(i,l,f=0)=>[P[i][0]+Math.cos(n[i]+1.571)*l*s+Math.cos(n[i])*f*s,P[i][1]+Math.sin(n[i]+1.571)*l*s+Math.sin(n[i])*f*s];
const corpo=(ox=0,oy=0)=>{const e=LARG.map((w,i)=>pt(i,w*13)),d=LARG.map((w,i)=>pt(i,-w*13)).reverse(),b=pt(0,0,9),l=[b,...e,...d];cx.beginPath();l.forEach((c,i)=>{const z=l[(i+1)%l.length],mx=(c[0]+z[0])/2+ox,my=(c[1]+z[1])/2+oy;i?cx.quadraticCurveTo(c[0]+ox,c[1]+oy,mx,my):cx.moveTo(mx,my)});cx.quadraticCurveTo(b[0]+ox,b[1]+oy,(b[0]+l[1][0])/2+ox,(b[1]+l[1][1])/2+oy);cx.closePath()};
cx.fillStyle="rgba(0,0,0,.22)";corpo(9*s,15*s);cx.fill();
cx.fillStyle=p.cor;cx.globalAlpha=.72;for(const l of[1,-1]){const a=pt(2,l*11),b=pt(3,l*(30+Math.sin(p.f)*3),-2),c=pt(4,l*20,-4),d=pt(3,l*11,-4);cx.beginPath();cx.moveTo(...a);cx.quadraticCurveTo(...pt(2,l*27),...b);cx.quadraticCurveTo(...c,...d);cx.fill()}
const t=Math.sin(p.f-2.4)*9,r=pt(8,0,6);cx.beginPath();cx.moveTo(...r);cx.quadraticCurveTo(...pt(8,10+t,-14),...pt(8,15+t,-34));cx.quadraticCurveTo(...pt(8,3+t,-20),...pt(8,t,-20));cx.quadraticCurveTo(...pt(8,-3+t,-20),...pt(8,-15+t,-34));cx.quadraticCurveTo(...pt(8,-10+t,-14),...r);cx.fill();cx.globalAlpha=1;
cx.fillStyle=p.cor;corpo();cx.fill();cx.save();corpo();cx.clip();for(const[i,c,g,l]of p.m){cx.fillStyle=c;cx.beginPath();cx.ellipse(...pt(i,l*13),14*g*s,10.5*g*s,n[i],0,7);cx.fill()}cx.restore();
cx.fillStyle=PT;for(const l of[1,-1]){cx.beginPath();cx.arc(...pt(0,l*5.6,1),1.7*s,0,7);cx.fill()}}};
const volta=()=>{if(!vis){roda=0;return}anda();pinta();roda=requestAnimationFrame(volta)};
const parado=n=>{for(let i=0;i<n;i++)anda();pinta()};
cv.addEventListener("click",e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;comida={x,y,t:260};ondas.push({x,y,r:4},{x,y,r:-22});ondas.forEach(o=>o.r=Math.max(0,o.r));if(calmo)parado(150)});
new IntersectionObserver(([e])=>{vis=e.isIntersecting;mede();if(!vis||!W)return;if(calmo)return parado(120);if(!roda)roda=requestAnimationFrame(volta)}).observe(cv);addEventListener("resize",()=>{mede();if(calmo&&W)parado(60)});
// horário de Leme
const S=[[5,22]],T={0:[[8,12]],1:S,2:S,3:S,4:S,5:S,6:[[8,12],[14,17]]},D2=n=>String(n).padStart(2,"0");let fr="";
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),n=+p.hour+p.minute/60+p.second/3600,ag=T[d].find(([a,z])=>n>=a&&n<z),px=T[d].find(([a])=>a>n),on=!!ag,alvo=on?ag[1]:px?px[0]:24+T[(d+1)%7][0][0],seg=Math.round((alvo-n)*3600);
const e=on?"Aberta agora":"Fechada agora",s=on?`até as ${alvo}h`:px?`abre hoje às ${alvo}h`:`abre amanhã às ${alvo-24}h`,q=on?"Ainda dá tempo.":px?"Hoje ainda dá tempo.":"Amanhã é outro tempo.";
document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;$("[data-rot]").textContent=on?"Fecha em":"Abre em";$("[data-conta]").textContent=`${D2(seg/3600|0)}:${D2((seg/60|0)%60)}:${D2(seg%60)}`;
if(q!=fr){fr=q;const h=$("[data-frase]");h.textContent=q;parte(h)}
$$(".dias li").forEach(l=>{const h=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",h);const u=l.querySelector("u");u.style.left=Math.max(0,Math.min(100,(n-5)/17*100))+"%";u.style.visibility=n>=5&&n<=22?"":"hidden"})};
hora();setInterval(hora,1000);
$$("h2:not([data-frase])").forEach(parte);
// cada bloco entra uma vez
const conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}
