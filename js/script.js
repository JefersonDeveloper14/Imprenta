var WA="51999999999"; // Tu número: código de país + número, sin + ni espacios
var wl=function(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)};
var $=function(s){return document.querySelector(s)};
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wl(a.dataset.wa);a.target="_blank";a.rel="noopener"});
$("#yr").textContent=new Date().getFullYear();
// Tema y menú
$("#th").onclick=function(){var d=document.documentElement,dk=d.dataset.theme?d.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;d.dataset.theme=dk?"light":"dark"};
$("#bg").onclick=function(){this.classList.toggle("on");$("#menu").classList.toggle("on")};
document.querySelectorAll("#menu a").forEach(function(a){a.onclick=function(){$("#menu").classList.remove("on");$("#bg").classList.remove("on")}});
// Reveal + contadores
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
document.querySelectorAll("[data-n]").forEach(function(el){var n=+el.dataset.n,t=0,s=Math.ceil(n/60);var i=setInterval(function(){t=Math.min(n,t+s);el.textContent=t.toLocaleString("es-PE")+(n>=1000?"+":"");if(t>=n)clearInterval(i)},25)});
// Palabra rotativa
var W=["tarjetas","banners","stickers","volantes","catálogos"],wi=0,rot=$("#rot");
setInterval(function(){rot.style.opacity=0;setTimeout(function(){wi=(wi+1)%W.length;rot.textContent=W[wi];rot.style.opacity=1},300)},2200);
// Tarjeta 3D
var pc=$("#pc");pc.parentNode.onmousemove=function(e){var r=pc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pc.style.transform="rotateY("+x*24+"deg) rotateX("+-y*24+"deg)"};
pc.parentNode.onmouseleave=function(){pc.style.transform=""};
// Servicios con pestañas
var SV={"Papelería":[["💳","Tarjetas personales","Mate, brillante o UV sectorizado."],["📄","Volantes y flyers","Full color en couché o bond."],["📒","Blocks y talonarios","Numerados y con copias."]],
"Gran formato":[["🪧","Banners en lona","Con ojalillos, interior y exterior."],["🖼️","Gigantografías","Alta resolución para fachadas."],["🚩","Roll up y pendones","Listos para eventos y ferias."]],
"Promocional":[["🏷️","Stickers troquelados","Resistentes al agua y al sol."],["👕","Polos sublimados","Para tu equipo o evento."],["☕","Tazas personalizadas","Regalos corporativos únicos."]],
"Editorial":[["📘","Catálogos y revistas","Engrapados o empastados."],["📚","Libros y tesis","Anillado y empaste profesional."],["📮","Packaging y cajas","Con diseño y troquel a medida."]]};
var tb=$("#tabs"),sv=$("#sv");
function showSv(k){sv.innerHTML="";SV[k].forEach(function(s){var d=document.createElement("div");d.className="card";d.innerHTML='<div class="ic">'+s[0]+'</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p><a href="#cotiza">Cotizar →</a>';sv.appendChild(d)});
 tb.querySelectorAll(".tab").forEach(function(b){b.classList.toggle("on",b.textContent===k)})}
Object.keys(SV).forEach(function(k){var b=document.createElement("button");b.className="tab";b.textContent=k;b.onclick=function(){showSv(k)};tb.appendChild(b)});showSv("Papelería");
// Galería + filtros + lightbox
var G=[["Tarjetas","Tarjetas premium","tarjetas.jpg","#14746f","💳"],["Banners","Banner para tienda","banner.jpg","#c2410c","🪧"],["Stickers","Stickers troquelados","stickers.jpg","#e8c07a","🏷️"],["Tarjetas","Tarjetas con UV","tarjetas2.jpg","#3a3f4b","💳"],["Volantes","Volantes de oferta","volantes.jpg","#8a5a2b","📄"],["Banners","Gigantografía","gigante.jpg","#5b6b4a","🖼️"]];
function ph(c,e){return "data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='800' height='600' fill='"+c+"'/><circle cx='650' cy='120' r='160' fill='white' opacity='.15'/><text x='400' y='350' font-size='150' text-anchor='middle'>"+e+"</text></svg>")}
var cats=["Todos"].concat(G.map(function(g){return g[0]}).filter(function(v,i,a){return a.indexOf(v)===i})),ch=$("#chips"),gl=$("#gal");
function showG(c){gl.innerHTML="";G.filter(function(g){return c==="Todos"||g[0]===c}).forEach(function(g){var f=document.createElement("div");f.className="gi";var im=new Image();im.alt=g[1];im.onerror=function(){im.onerror=null;im.src=ph(g[3],g[4])};im.src="img/"+g[2];f.appendChild(im);f.insertAdjacentHTML("beforeend","<span>"+g[1]+"</span>");f.onclick=function(){$("#li").src=im.src;$("#lb").classList.add("on")};gl.appendChild(f)});
 ch.querySelectorAll(".chip").forEach(function(b){b.classList.toggle("on",b.textContent===c)})}
cats.forEach(function(c){var b=document.createElement("button");b.className="chip";b.textContent=c;b.onclick=function(){showG(c)};ch.appendChild(b)});showG("Todos");
$("#lb").onclick=function(){this.classList.remove("on")};document.onkeydown=function(e){if(e.key==="Escape")$("#lb").classList.remove("on")};
// Video
var vd=$("#vd"),pl=$("#pl");vd.querySelector("source").addEventListener("error",function(){pl.querySelector("i").textContent="🎬";pl.lastChild.textContent="Aquí va tu video (video/imprenta.mp4)";pl.onclick=null;pl.style.cursor="default"});
pl.onclick=function(){pl.style.display="none";vd.play()};
// Cotizador: ajusta aquí tus precios
var P={"Tarjetas":{i:"💳",u:.35,min:100,max:2000,st:100},"Volantes":{i:"📄",u:.18,min:100,max:5000,st:100},"Banners":{i:"🪧",u:45,min:1,max:30,st:1,lb:"m²"},"Stickers":{i:"🏷️",u:.9,min:50,max:2000,st:50},"Catálogos":{i:"📘",u:6,min:10,max:500,st:10},"Sublimado":{i:"👕",u:22,min:1,max:200,st:1}};
var FIN=[["Estándar",1],["Laminado mate",1.25],["UV sectorizado",1.5]],RU=[["Normal (2-3 días)",1],["Express 24 h",1.4]],DE=[["Tengo mi diseño",0],["Necesito diseño",30]];
var S={p:null,q:100,f:0,r:0,d:0,step:0};
function chipSet(id,arr,key){var box=$(id);arr.forEach(function(a,i){var b=document.createElement("button");b.type="button";b.className="chip"+(i===0?" on":"");b.textContent=a[0];b.onclick=function(){S[key]=i;box.querySelectorAll(".chip").forEach(function(x,j){x.classList.toggle("on",j===i)});calc()};box.appendChild(b)})}
chipSet("#fin",FIN,"f");chipSet("#rush",RU,"r");chipSet("#des",DE,"d");
Object.keys(P).forEach(function(k){var b=document.createElement("button");b.type="button";b.className="po";b.innerHTML="<b>"+P[k].i+"</b>"+k;b.onclick=function(){S.p=k;var r=$("#qty");r.min=P[k].min;r.max=P[k].max;r.step=P[k].st;r.value=P[k].min;S.q=P[k].min;document.querySelectorAll(".po").forEach(function(x){x.classList.toggle("on",x===b)});$("#e0").textContent="";calc()};$("#pk").appendChild(b)});
$("#qty").oninput=function(){S.q=+this.value;calc()};
function total(){if(!S.p)return 0;return S.q*P[S.p].u*FIN[S.f][1]*RU[S.r][1]+DE[S.d][1]}
function calc(){var p=S.p?P[S.p]:null,lb=p&&p.lb?p.lb:"unid.";$("#qv").textContent=S.q+" "+lb;
 $("#su").innerHTML=[["Producto",S.p||"—"],["Cantidad",p?S.q+" "+lb:"—"],["Acabado",FIN[S.f][0]],["Entrega",RU[S.r][0]],["Diseño",DE[S.d][0]]].map(function(x){return"<li><span>"+x[0]+"</span><b>"+x[1]+"</b></li>"}).join("");
 }
function go(n){S.step=n;document.querySelectorAll(".step").forEach(function(s){s.classList.toggle("on",+s.dataset.s===n)});document.querySelectorAll("#pg i").forEach(function(i,j){i.classList.toggle("on",j<=Math.min(n,2))});
 $("#bk").style.visibility=n>0&&n<3?"visible":"hidden";$("#nx").textContent=n===2?"Enviar por WhatsApp ✓":"Siguiente →";if(n===3)$("#nv").style.display="none"}
function msg(){var p=P[S.p],lb=p.lb||"unid.";return "Hola, soy "+$("#nm").value.trim()+". Quiero cotizar:\n• Producto: "+S.p+"\n• Cantidad: "+S.q+" "+lb+"\n• Acabado: "+FIN[S.f][0]+"\n• Entrega: "+RU[S.r][0]+"\n• Diseño: "+DE[S.d][0]+($("#nt").value.trim()?"\n• Notas: "+$("#nt").value.trim():"")+"\nMi celular: "+$("#tl").value}
$("#bk").onclick=function(){go(S.step-1)};
$("#tl").oninput=function(){this.value=this.value.replace(/\D/g,"")};
$("#nx").onclick=function(){
 if(S.step===0){if(!S.p){$("#e0").textContent="Elige un producto para continuar";return}go(1)}
 else if(S.step===1)go(2);
 else{var ok=true,n=$("#nm"),t=$("#tl");n.classList.remove("bad");t.classList.remove("bad");$("#e1").textContent=$("#e2").textContent="";
  if(n.value.trim().length<2){n.classList.add("bad");$("#e1").textContent="Escribe tu nombre";ok=false}
  if(!/^9\d{8}$/.test(t.value)){t.classList.add("bad");$("#e2").textContent="Ingresa un celular válido de 9 dígitos que empiece con 9";ok=false}
  if(!ok)return;var u=wl(msg());$("#again").href=u;window.open(u,"_blank");go(3)}};
calc();
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){document.querySelectorAll("#menu a[href^='#']").forEach(function(a){a.classList.toggle("cur",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
["servicios","galeria","video","cotiza","faq"].forEach(function(i){var s=document.getElementById(i);if(s)spy.observe(s)});
var bar=document.createElement("div");bar.id="bar";document.body.appendChild(bar);
addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";$("header").classList.toggle("sc",h.scrollTop>10)},{passive:true});
