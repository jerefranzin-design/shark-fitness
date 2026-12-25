const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5511999615014";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Shark Fitness e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.72);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// desculpas: tocar come, tocar de novo devolve
const bs=$$(".mar button"),conta=()=>{const c=bs.filter(b=>b.getAttribute("aria-pressed")=="true"),n=c.length,q=c.map(b=>{const t=b.dataset.d.replace(/\.$/,"");return`"${t[0].toLowerCase()+t.slice(1)}"`}),l=n>1?q.slice(0,-1).join(", ")+" e "+q[n-1]:q[0];
$("[data-frase]").textContent=!n?"O tubarão está com fome.":n==bs.length?"Acabaram as desculpas. Bora treinar?":n==1?"Uma desculpa a menos.":`${["","","Duas","Três","Quatro"][n]} desculpas a menos.`;
liga($("[data-envia]"),!n?"Olá! Vi o site da Shark Fitness e quero treinar aí. Como funciona?":`Olá! Vi o site da Shark Fitness. O tubarão comeu ${n>1?"as minhas desculpas":"a minha desculpa"}: ${l}. Quero treinar! Como funciona?`)};
bs.forEach(b=>b.onclick=()=>{const v=b.getAttribute("aria-pressed")!="true";b.setAttribute("aria-pressed",v);$(".d",b).setAttribute("aria-hidden",v);$(".r",b).setAttribute("aria-hidden",!v);conta()});conta();
// horário de Bragança Paulista
const H={0:null,1:[5,22],2:[5,22],3:[5,22],4:[5,22],5:[5,21],6:[8,13]},ND=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,o=H[d],on=!!o&&t>=o[0]&&t<o[1];
let s;if(on)s=`até as ${o[1]}h de hoje`;else if(o&&t<o[0])s=`abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;s=`abre ${k==1?"amanhã":ND[(d+k)%7]} às ${H[(d+k)%7][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.d==d))};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(e=>io.observe(e));
