(function(){
var WA="525525051055",BASE="https://joelarteaga2000-coder.github.io/";
var IC={
 tijeras:'<circle cx="16" cy="46" r="7"/><circle cx="16" cy="18" r="7"/><path d="M21 22L54 48M21 42L54 16"/>',
 poste:'<rect x="23" y="6" width="18" height="52" rx="9"/><path d="M23 20l18 8M23 32l18 8M23 44l18 8"/>',
 peine:'<rect x="8" y="24" width="48" height="14" rx="3"/><path d="M15 38v14M24 38v14M33 38v14M42 38v14M51 38v14"/>',
 muela:'<path d="M20 10c-9 0-13 7-11 16 1 6 4 9 5 16 1 6 3 12 7 12 3 0 3-10 6-10s3 10 6 10c4 0 6-6 7-12 1-7 4-10 5-16 2-9-2-16-11-16-4 0-6 2-8 2s-3-2-6-2z"/>',
 cepillo:'<path d="M12 52L38 26"/><g transform="rotate(-45 46 18)"><rect x="35" y="8" width="22" height="10" rx="2"/></g>',
 sonrisa:'<circle cx="32" cy="32" r="24"/><path d="M20 38c5 9 19 9 24 0"/><path d="M23 25v2M41 25v2"/>',
 espejo:'<circle cx="32" cy="24" r="16"/><path d="M32 40v18M23 58h18"/>',
 secador:'<rect x="8" y="12" width="36" height="20" rx="10"/><path d="M36 32l-2 24h11l-1-24M52 16v12"/>',
 labial:'<rect x="22" y="32" width="20" height="24" rx="2"/><rect x="25" y="20" width="14" height="12"/><path d="M25 20l14-12v12"/>',
 cruz:'<path d="M26 8h12v18h18v12H38v18H26V38H8V26h18z"/>',
 estetoscopio:'<path d="M16 8v16a10 10 0 0 0 20 0V8M26 34v8a12 12 0 0 0 24 0v-4"/><circle cx="50" cy="33" r="4"/>',
 pulso:'<path d="M4 34h14l7-18 11 32 6-14h18"/>',
 cubiertos:'<path d="M17 8v14a7 7 0 0 0 14 0V8M24 8v16M24 29v27M46 56V8c-7 5-10 14-10 22h10"/>',
 cloche:'<path d="M8 44a24 24 0 0 1 48 0z"/><path d="M4 51h56"/><circle cx="32" cy="14" r="3"/>',
 copa:'<path d="M19 8h26c0 17-5 27-13 27S19 25 19 8z"/><path d="M32 35v21M22 57h20"/>',
 esmalte:'<rect x="19" y="30" width="26" height="28" rx="6"/><rect x="26" y="6" width="12" height="24" rx="2"/>',
 una:'<path d="M20 58V24a12 12 0 0 1 24 0v34z"/><path d="M27 20v12"/>',
 brillo:'<path d="M32 6l7 19 19 7-19 7-7 19-7-19-19-7 19-7z"/>'
};
var N=[
 {n:"Barberías",s:["barber-basic","barber-premium","barber-pro"],i:["tijeras","poste","peine"],l:["barber-basic","barber-premium","barber-pro"],c:[["#14120f","#d6a84f"],["#f1ece3","#1c1b19"],["#e1dbd0","#1c1b19"]]},
 {n:"Dentistas",s:["dentista-basica","dentista-premium","dentista-pro"],i:["muela","cepillo","sonrisa"],l:["dentista-basica","dentista-premium","dentista-pro"],c:[["#e8edeb","#1c1b19"],["#def1fb","#16212b"],["#e2f1df","#1e2a22"]]},
 {n:"Salón de belleza",s:["esteticas-basic","esteticas-premium","esteticas-pro"],i:["espejo","secador","labial"],l:["esteticas-basic", "esteticas-premium", "esteticas-pro"],c:[["#f4efe6","#000"],["#f6f1fc","#000"],["#ddd5c9","#000"]]},
 {n:"Médicos",s:["medico-basic","medico-premium","medico-pro"],i:["cruz","estetoscopio","pulso"],l:["medico-basic", "medico-premium", "medico-pro"],c:[["#eaf2ff","#000"],["#dfe9e8","#000"],["#050b14","#000"]]},
 {n:"Restaurantes",s:["restaurantes-basic","restaurantes-premium","restaurantes-pro"],i:["cubiertos","cloche","copa"],l:["restaurantes-basic", "restaurantes-premium", "restaurantes-pro"],c:[["#f5eddc","#000"],["#fcfaf6","#000"],["#131110","#000"]]},
 {n:"Uñas",s:["u-as-basic","u-as-premium","u-as-pro"],i:["esmalte","una","brillo"],l:["u-as-basic", "u-as-premium", "u-as-pro"],c:[["#fbe9ec","#000"],["#fbf8f1","#000"],["#fff0f6","#000"]]}];
var $=function(s){return document.querySelector(s)};
var wa=function(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)};
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* CARGA: contador + nichos + cortina */
var ld=$("#loader"),ldNum=$("#ldNum"),ldBar=$("#ldBar"),ldWord=$("#ldWord");
var WORDS=["Barberías","Dentistas","Salón de belleza","Médicos","Restaurantes","Uñas","$1,300 MXN"];
var finished=false;
function endLoader(){
  if(finished)return;finished=true;
  document.body.classList.remove("loading");document.body.classList.add("intro");
  ld.classList.add("done");
  setTimeout(function(){ld.classList.add("gone");document.body.classList.remove("intro")},2600);
}
if(!ld||reduce){document.body.classList.remove("loading");if(ld)ld.classList.add("gone")}
else{
  var t0=performance.now(),loaded=document.readyState==="complete",wi=0,shown=0,MIN=2300;
  var fontsOk=!document.fonts||!document.fonts.ready?Promise.resolve():document.fonts.ready;
  function mark(){loaded=true}
  addEventListener("load",mark);
  fontsOk.then(function(){if(document.readyState==="complete")mark()});
  var wt=setInterval(function(){wi=Math.min(wi+1,WORDS.length-1);ldWord.textContent=WORDS[wi];
    var n=ldWord.cloneNode(true);ldWord.parentNode.replaceChild(n,ldWord);ldWord=n;ldWord.id="ldWord"},330);
  (function tick(now){
    var e=now-t0,p=Math.min(e/MIN,1),eased=1-Math.pow(1-p,2.2),v=eased*100;
    if(!loaded)v=Math.min(v,92);
    shown+=(v-shown)*.25;var n=Math.min(100,Math.round(shown));
    ldNum.textContent=n;ldBar.style.width=shown.toFixed(1)+"%";
    if(shown>=99.2&&loaded&&e>=MIN){clearInterval(wt);ldNum.textContent=100;ldBar.style.width="100%";setTimeout(endLoader,260);return}
    requestAnimationFrame(tick);
  })(performance.now());
  setTimeout(endLoader,7000);
}

/* MENU */
var mb=$("#menuBtn"),mn=$("#menu"),ml=$("#menuLbl");
function setMenu(o){mn.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);ml.textContent=o?"Cerrar":"Menú"}
mb.onclick=function(){setMenu(!mn.classList.contains("open"))};
mn.addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});

/* GALERÍA */
var hero=$("#inicio"),world=$("#world"),cols=[],COPIES=2,SETS=2;
function mk(nn,i){
  var n=nn.n,u=BASE+nn.s[i]+"/",c=nn.c[i],a=document.createElement("a");
  a.className="card";a.href=u;a.target="_blank";a.rel="noopener noreferrer";a.setAttribute("aria-label","Ver demo: "+n+", diseño "+(i+1));
  a.innerHTML='<span class="shot" style="background:'+c[0]+';color:'+c[1]+'">'+(nn.l?'<img class="lg" src="logos/'+nn.l[i]+'.svg" alt="" draggable="false">':'<svg class="ic" viewBox="0 0 64 64" aria-hidden="true">'+IC[nn.i[i]]+'</svg>')+'</span><h3>'+n+'</h3><p>Diseño '+(i+1)+'</p>';
  return a;
}
for(var s=0;s<SETS;s++)N.forEach(function(nn,ci){
  var col=document.createElement("div");col.className="col";
  var tr=document.createElement("div");tr.className="track";
  for(var c=0;c<COPIES;c++)nn.s.forEach(function(sl,i){tr.appendChild(mk(nn,i))});
  col.appendChild(tr);world.appendChild(col);
  cols.push({el:col,tr:tr,g:s*N.length+ci,y:ci*90+(s?40:0),dir:(ci%2?-1:1)});
});
var cw,gap,colW,total,ch=1,vw=innerWidth,vh=innerHeight;
function layout(){
  vw=hero.clientWidth;vh=hero.clientHeight;
  cw=vw<700?Math.round(vw*.44):Math.min(420,Math.round(vw*.22));gap=vw<700?16:28;colW=cw+gap;total=colW*cols.length;
  cols.forEach(function(c){c.el.style.width=cw+"px"});
  ch=cols[0].tr.scrollHeight/COPIES;
}
var X=0,vx=0,vy=0,target=null,mod=function(a,b){return((a%b)+b)%b};
function frame(){
  if(!document.body.classList.contains("home")){requestAnimationFrame(frame);return}
  if(target!==null){var d=target-X;X+=d*.1;if(Math.abs(d)<.5)target=null}
  else{X+=vx;vx*=.93}
  cols.forEach(function(c){
    c.y+=vy+(reduce?0:c.dir*.35);
    var px=mod(c.g*colW+X,total)-colW;
    c.el.style.transform="translate3d("+px+"px,0,0)";
    c.tr.style.transform="translate3d(0,"+(-mod(c.y,ch))+"px,0)";
  });
  vy*=.93;requestAnimationFrame(frame);
}
cols.forEach(function(c){c.tr.querySelectorAll(".card").forEach(function(k){k.style.setProperty("--d",(c.g%6)*.08+.55+"s")})});
layout();addEventListener("resize",layout);addEventListener("load",layout);
requestAnimationFrame(frame);

/* ARRASTRAR */
var down=false,sx=0,sy=0,lx=0,ly=0,moved=0,touch=false;
hero.addEventListener("pointerdown",function(e){if(e.target.closest("button,.sheet"))return;down=true;moved=0;touch=e.pointerType==="touch";sx=lx=e.clientX;sy=ly=e.clientY;target=null});
addEventListener("pointermove",function(e){
  if(!down)return;
  var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;
  moved=Math.max(moved,Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy));
  if(moved>6)hero.classList.add("drag");
  X+=dx;vx=dx;
  if(!touch){cols.forEach(function(c){c.y-=dy});vy=-dy}
});
addEventListener("pointerup",function(){down=false;hero.classList.remove("drag")});
addEventListener("pointercancel",function(){down=false;hero.classList.remove("drag")});
hero.addEventListener("click",function(e){
  if(moved>6){e.preventDefault();moved=0}
  else if(e.target.closest(".card")&&!e.target.closest("a")){}
},true);
hero.addEventListener("dragstart",function(e){e.preventDefault()});

/* FILTRO: centra la columna del nicho */
var fb=$("#filterBtn"),sh=$("#sheet");
sh.innerHTML='<button data-i="-1">Todos los nichos</button>'+N.map(function(n,i){return'<button data-i="'+i+'">'+n.n+"</button>"}).join("");
fb.onclick=function(){var o=!sh.classList.contains("open");sh.classList.toggle("open",o);fb.setAttribute("aria-expanded",o)};
sh.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  var i=+b.dataset.i;sh.classList.remove("open");fb.setAttribute("aria-expanded",false);
  if(i<0)return;
  var want=vw/2-cw/2-i*colW+colW,cur=X,k=Math.round((cur-want)/total);
  target=want+k*total;
});

/* FORM */
var sel=$("#fN");
sel.innerHTML='<option value="" disabled selected>Me interesa…</option>'+N.map(function(n){return"<option>"+n.n+"</option>"}).join("")+"<option>Otro negocio</option>";
$("#form").addEventListener("submit",function(e){
  e.preventDefault();
  var t="Hola, quiero mi página web por $1,300 con dominio.\nNicho: "+sel.value+"\nNombre: "+$("#fA").value+($("#fB").value?"\nNegocio: "+$("#fB").value:"")+($("#fM").value?"\n"+$("#fM").value:"");
  open(wa(t),"_blank","noopener");
});

/* FRASE QUE SE ILUMINA */
var L=$("#light");L.innerHTML=L.textContent.trim().split(/\s+/).map(function(w){return'<span class="w">'+w+"</span>"}).join(" ");
var sp=L.querySelectorAll(".w");
function lit(){var r=L.getBoundingClientRect(),h=innerHeight,p=Math.max(0,Math.min(1,(h*.8-r.top)/(h*.5+r.height*.3)));var on=Math.round(p*sp.length);sp.forEach(function(s,i){s.classList.toggle("on",i<on)})}
if(reduce)sp.forEach(function(s){s.classList.add("on")});else{addEventListener("scroll",lit,{passive:true});lit()}

/* NAVEGACIÓN: una sección a la vez */
var V={inicio:hero,nosotros:$("#v-nosotros"),precio:$("#v-precio"),preguntas:$("#v-preguntas"),contacto:$("#v-contacto")};
function show(name){
  if(!V[name])name="inicio";
  Object.keys(V).forEach(function(k){V[k].classList.toggle("on",k===name)});
  document.body.classList.toggle("home",name==="inicio");
  document.querySelectorAll(".menu a.l").forEach(function(a){a.classList.toggle("cur",a.getAttribute("href")==="#"+name)});
  scrollTo(0,0);
  if(name==="inicio")layout();
  if(!reduce)lit();
}
addEventListener("hashchange",function(){show(location.hash.slice(1))});
show(location.hash.slice(1));
})();
