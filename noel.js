/* Active la déco de Noël du 1er décembre au 6 janvier (ou partout avec ?noel=1, et jamais avec ?noel=0). */
(function(){
  var q=location.search, d=new Date(), m=d.getMonth(), j=d.getDate();
  var saison=(m===11)||(m===0&&j<=6);
  var force=document.documentElement.classList.contains("noel");
  if(!force&&(/[?&]noel=0/.test(q)||!(saison||/[?&]noel=1/.test(q))))return;
  document.documentElement.classList.add("noel");
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  /* La neige tombe seulement dans le bandeau du haut, DERRIÈRE les textes et les boutons (jamais par-dessus). */
  addEventListener("DOMContentLoaded",function(){
    var zone=document.querySelector(".hero");if(!zone)return;
    var c=document.createElement("canvas");c.id="noel-neige";c.setAttribute("aria-hidden","true");zone.insertBefore(c,zone.firstChild);
    var x=c.getContext("2d"),W,H,dpr=Math.min(devicePixelRatio||1,2),f=[];
    function taille(){W=zone.clientWidth;H=zone.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
    taille();new ResizeObserver(taille).observe(zone);
    var n=W<700?45:90;
    for(var i=0;i<n;i++)f.push({x:Math.random()*W,y:Math.random()*H,r:1.2+Math.random()*3,v:.3+Math.random()*.8,o:Math.random()*6});
    (function tour(t){
      x.clearRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.95)";x.shadowColor="rgba(60,50,20,.28)";x.shadowBlur=3;
      for(var i=0;i<f.length;i++){var p=f[i];p.y+=p.v;p.x+=Math.sin(t/1600+p.o)*.4;if(p.y>H+4){p.y=-4;p.x=Math.random()*W}
        x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
      requestAnimationFrame(tour)})(0);
  });

  /* Neige sur toute la page, toujours DERRIÈRE tout (textes, cartes, images) : canvas fixe en z-index -1. */
  addEventListener("DOMContentLoaded",function(){
    var c=document.createElement("canvas");c.id="noel-neige-page";c.setAttribute("aria-hidden","true");document.body.appendChild(c);
    var x=c.getContext("2d"),W,H,dpr=Math.min(devicePixelRatio||1,2),f=[];
    function taille(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
    taille();addEventListener("resize",taille);
    var n=W<700?40:80;
    for(var i=0;i<n;i++)f.push({x:Math.random()*W,y:Math.random()*H,r:1.2+Math.random()*2.8,v:.25+Math.random()*.7,o:Math.random()*6});
    (function tour(t){
      x.clearRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.95)";x.shadowColor="rgba(60,50,20,.3)";x.shadowBlur=3;
      for(var i=0;i<f.length;i++){var p=f[i];p.y+=p.v;p.x+=Math.sin(t/1700+p.o)*.4;if(p.y>H+4){p.y=-4;p.x=Math.random()*W}
        x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
      requestAnimationFrame(tour)})(0);
  });
})();

/* Flèche « Pas d'idée de cadeau pour Noël ? » (grand écran) : on place la pointe pile au milieu de la hauteur du bouton de la boutique de Noël, quelle que soit sa taille réelle. */
(function(){
  function caler(){
    var f=document.querySelector(".fleche-noel"),c=document.querySelector(".carte-noel"),s=f&&f.querySelector(".fn-fleche-l");
    if(!f||!c||!s)return;
    if(getComputedStyle(f).position!=="absolute"||getComputedStyle(s).display==="none"){f.style.bottom="";return}
    var h=s.getBoundingClientRect().height, pointe=h*(1-88/104);
    var bas=c.getBoundingClientRect().height/2-pointe;
    f.style.bottom=Math.round(bas)+"px";
  }
  addEventListener("DOMContentLoaded",caler);addEventListener("load",caler);addEventListener("resize",caler);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(caler);
})();
