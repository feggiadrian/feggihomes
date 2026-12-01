(function(){
  var h=document.documentElement,ld=document.getElementById('loader');
  if(!ld||!h.classList.contains('loading'))return;
  var bar=document.getElementById('ldbar'),pct=document.getElementById('ldpct'),txt=document.getElementById('ldtxt');
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MIN=1200,MAX=5000,t0=Date.now(),goal=20,shown=0,done=false,fontsOk=false,loadOk=false;
  function finish(){
    if(done)return;done=true;clearInterval(iv);
    h.classList.remove('loading');h.classList.add('ready');
    ld.setAttribute('aria-busy','false');
    setTimeout(function(){ld.remove()},1100);
  }
  function milestones(){goal=20+(fontsOk?40:0)+(loadOk?40:0)}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fontsOk=true;milestones()});else fontsOk=true;
  if(document.readyState==='complete')loadOk=true;else addEventListener('load',function(){loadOk=true;milestones()});
  milestones();
  if(rm){finish();return}
  var iv=setInterval(function(){
    var el=Date.now()-t0,cap=Math.min(100,el/MIN*100);
    var target=el>MAX?100:Math.min(goal,cap);
    if(!(fontsOk&&loadOk)&&el<=MAX)target=Math.min(target,92);
    shown+=(target-shown)*.14;
    if(target-shown<.4)shown=target;
    var v=Math.round(shown);
    pct.innerHTML=v+'<sup>%</sup>';bar.style.setProperty('--lp',shown/100);
    txt.textContent=v<35?'Loading portfolio':v<85?'Getting things ready':v<100?'Almost there':'Welcome';
    if(shown>=100)setTimeout(finish,250);
  },30);
  addEventListener('pageshow',function(e){if(e.persisted)finish()});
})();
(function(){
  var r=document.documentElement,b=document.getElementById('theme'),t=null;
  try{t=localStorage.getItem('theme')}catch(e){}
  function dark(){return r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
  function label(){b.textContent=dark()?'Light':'Dark'}
  if(t)r.dataset.theme=t;label();
  b.addEventListener('click',function(){
    var n=dark()?'light':'dark';r.dataset.theme=n;label();
    try{localStorage.setItem('theme',n)}catch(e){}
  });
})();
(function(){
  var h=document.documentElement,els=document.querySelectorAll('section h2,.about,.grid,.do,.cta');
  if('IntersectionObserver' in window){
    h.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
    els.forEach(function(e){e.classList.add('rv');io.observe(e)});
  }
  document.addEventListener('click',function(e){
    var el=e.target.closest('.btn,.card,.tbtn');if(!el)return;
    var r=el.getBoundingClientRect(),s=Math.max(r.width,r.height),d=document.createElement('span');
    d.className='rip';
    d.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';
    el.appendChild(d);setTimeout(function(){d.remove()},700);
  });
})();
(function(){
  var S='calc(var(--s,1)*';
  var M={
    sika:'<div class="bk"><i style="height:'+S+'90px);background:var(--red)"></i><i style="height:'+S+'120px);background:currentColor"></i><i style="height:'+S+'100px);background:var(--muted)"></i><i style="height:'+S+'110px);background:var(--red)"></i></div><b></b><b style="width:60%"></b>',
    gatz:'<div class="br"><s></s><s></s><s></s></div><b style="height:'+S+'22px);width:70%"></b><b style="width:90%"></b><b style="width:50%"></b><em></em>',
    learn:'<b style="width:45%"></b><div class="pg"><u></u></div><div class="tl"><i></i><i></i><i></i><i></i></div>'
  };
  var P={
    'sika-book':{n:'Sika Book',t:'Mobile app',m:'sika',i:'A reading app I built to make finding, saving and finishing books simple.',a:'Readers lose track of what to read next, and many book apps bury the text under busy screens.',b:'I planned the app structure and components first, then built the screens in React with fast search, a saved-books shelf and a clean, distraction-free reading view.',c:'A working app where finding a book takes a few taps and the reader keeps the text front and center.'},
    'gatzweb':{n:'Gatzweb',t:'Website',m:'gatz',i:'A fast, responsive business website built to turn visitors into inquiries.',a:'Visitors could not tell what the business offered or how to get in touch within the first few seconds.',b:'I rebuilt the page structure around one goal, getting an inquiry, then coded a responsive layout with semantic HTML, clean CSS and a single clear call to action.',c:'A fast, mobile-friendly site that guides first-time visitors from landing to contact.'},
    'learning-app':{n:'Learning App',t:'Mobile app',m:'learn',i:'A learning app with bite-size lessons, visible progress and gentle nudges that bring learners back.',a:'Learners start strong, then drift away because lessons feel long and progress is hard to see.',b:'I broke lessons into short steps, built a progress view that shows how far they have come, and added gentle reminders to bring them back.',c:'A working app that makes daily learning feel quick and rewarding.'}
  };
  var K=Object.keys(P),home=document.getElementById('top'),cs=document.getElementById('case');
  var w=['HTML','CSS','JavaScript','React','Node.js','Git','Responsive design','APIs'],s='';
  for(var i=0;i<2;i++)w.forEach(function(x){s+='<span>'+x+'</span>'});
  document.getElementById('mqi').innerHTML=s;
  document.querySelectorAll('[data-m]').forEach(function(e){e.innerHTML=M[e.dataset.m]});
  document.querySelectorAll('.card').forEach(function(c){
    c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')});
  });
  function route(){
    var h=location.hash.slice(1),p=P[h];
    if(p){
      var nk=K[(K.indexOf(h)+1)%K.length];
      cs.innerHTML='<div class="wrap"><a class="back" href="#work">← All projects</a><h1>'+p.n+'</h1><p class="lead">'+p.i+'</p><ul class="facts"><li><span>Role</span>Web Developer</li><li><span>Type</span>'+p.t+'</li><li><span>Tools</span>React, JavaScript, Tailwind CSS</li></ul><div class="mk big"></div><div class="do"><div><h3>The problem</h3><p>'+p.a+'</p></div><div><h3>My approach</h3><p>'+p.b+'</p></div><div><h3>The result</h3><p>'+p.c+'</p></div></div><a class="next" href="#'+nk+'"><small>Next project</small>'+P[nk].n+' ↗</a></div>';
      cs.querySelector('.mk').innerHTML=M[p.m];
      home.hidden=true;cs.hidden=false;scrollTo({top:0,behavior:'instant'});document.title=p.n+' — Feggi Samson';
    }else{
      var was=home.hidden;home.hidden=false;cs.hidden=true;document.title='Feggi Samson — Web Developer';
      var t=h&&document.getElementById(h);if(t&&was)t.scrollIntoView({behavior:'instant'});
    }
  }
  var wp=document.getElementById('wipe'),busy=false,rm=matchMedia('(prefers-reduced-motion:reduce)');
  function go(){
    var toCase=!!P[location.hash.slice(1)];
    if(rm.matches||busy||!(toCase||!cs.hidden)){route();pg();return}
    busy=true;wp.className='wipe in';
    setTimeout(function(){route();pg();wp.className='wipe out';setTimeout(function(){wp.className='wipe';busy=false},600)},580);
  }
  var pr=document.getElementById('prog');
  function pg(){var m=document.documentElement.scrollHeight-innerHeight;pr.style.setProperty('--p',m>0?Math.min(1,scrollY/m):0)}
  addEventListener('hashchange',go);route();
  addEventListener('scroll',pg,{passive:true});addEventListener('resize',pg);pg();
  var bn=document.getElementById('bn');
  bn.innerHTML=bn.textContent.split('').map(function(c){return '<span>'+(c===' '?'&nbsp;':c)+'</span>'}).join('');
  var h1=document.querySelector('.hero h1'),n=0;
  function sp(t){return t.split(/\s+/).filter(Boolean).map(function(x){return '<span class="w"><span style="--i:'+(n++)+'">'+x+'</span></span>'}).join(' ')}
  h1.setAttribute('aria-label',h1.textContent);
  h1.innerHTML=Array.prototype.map.call(h1.childNodes,function(c){
    var t=c.textContent;
    return c.nodeType===3?(/^\s/.test(t)?' ':'')+sp(t)+(/\s$/.test(t)?' ':''):'<em>'+sp(t)+'</em>';
  }).join('');
})();
