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
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
