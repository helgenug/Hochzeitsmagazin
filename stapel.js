/* Titelstapel: Bewegung beim Scrollen, Menü, Fragefeld. Ohne Skript bleibt alles lesbar. */
(function(){
  var covers=[].slice.call(document.querySelectorAll('#stapel > .cover')), nr=document.getElementById('nr');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches, tick=false;
  var foils=covers.map(function(c){return [].slice.call(c.querySelectorAll('[data-foil]'));}), last=-1;
  function put(el,k,v){if(el['_'+k]!==v){el['_'+k]=v;el.style.setProperty(k,v);}}
  function frame(){
    tick=false;
    if(!covers.length){var k=document.querySelector('.cover.einzeln');document.body.classList.toggle('hell',!k||window.scrollY>k.offsetHeight-70);return;}
    var vh=covers[0].offsetHeight||window.innerHeight, y=window.scrollY, active=0;
    covers.forEach(function(c,i){
      var start=i*vh, p=Math.max(0,Math.min(1,(y-start)/vh)), q=Math.max(0,Math.min(1,(y-start+vh)/vh));
      if(y>=start-vh*0.5) active=i;
      if(reduce) return;
      /* nur Transform-Werte: die verschiebt die Grafikkarte, ohne neu zu zeichnen */
      put(c,'--z',(1.04+p*0.14).toFixed(3));
      put(c,'--ty',Math.round((1-q)*46)+'px');
    });
    if(active!==last){
      last=active;
      if(nr)nr.textContent=covers[active].getAttribute('data-nr');
      document.body.classList.toggle('hell',covers[active].getAttribute('data-ton')==='hell');
      document.body.classList.toggle('erste',active===0);
      /* Goldglanz: einmal beim Ankommen der Folie, nicht bei jedem Scrollschritt */
      if(!reduce) foils.forEach(function(fs,i){fs.forEach(function(f){put(f,'--fx',i<=active?'70%':'0%');});});
    }
  }
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame);}},{passive:true});
  window.addEventListener('resize',frame);
  frame();
  var ff=document.getElementById('frage-form');if(ff)ff.addEventListener('submit',function(e){e.preventDefault();window.location.href='faq.html';});
  var m=document.getElementById('menue-liste'),auf=document.getElementById('menue'),zu=document.getElementById('menue-zu');
  if(m&&auf&&zu){auf.addEventListener('click',function(){m.hidden=false;zu.focus();});zu.addEventListener('click',function(){m.hidden=true;auf.focus();});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){m.hidden=true;auf.focus();}});}
  /* privacy.js setzt nach dem Schließen den Fokus auf den Knopf im Fuß. Ohne preventScroll springt die Seite dorthin. */
  [].forEach.call(document.querySelectorAll('[data-privacy-open]'),function(b){b.focus=function(){HTMLElement.prototype.focus.call(this,{preventScroll:true});};});
  var pb=document.getElementById('privacy-banner');
  if(pb){var sync=function(){document.body.classList.toggle('hinweis',!pb.hidden);};new MutationObserver(sync).observe(pb,{attributes:true,attributeFilter:['hidden']});sync();}
})();
