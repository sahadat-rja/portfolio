
function cvDl(e){var a=e.currentTarget,u=a.getAttribute('href');if(!u||u==='#')return;e.preventDefault();var name='Sahadat-Hossain-CV.pdf';
  var fb=function(blob){var x=document.createElement('a');x.href=URL.createObjectURL(blob);x.download=name;document.body.appendChild(x);x.click();setTimeout(function(){URL.revokeObjectURL(x.href);x.remove()},1500)};
  fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){b=b.slice(0,b.size,'application/pdf');var cl=window.claude;
    if(!cl||typeof cl.use!=='function'){fb(b);return}
    return Promise.race([cl.use('downloads'),new Promise(function(r){setTimeout(function(){r('late')},4000)})]).then(function(d){
      if(!d||d==='late'||typeof d.save!=='function'){fb(b);return}
      return d.save({filename:name,data:b}).catch(function(){fb(b)})}).catch(function(){fb(b)})
  }).catch(function(){window.open(u,'_blank','noopener')})}
(function(){'use strict';
var D=document,E=SH.esc,RM=SH.RM,$=function(id){return D.getElementById(id)};
D.documentElement.classList.add('js');
function pad(n){return n<10?'0'+n:''+n}
function mod(a,n){return((a%n)+n)%n}
SH.ready.then(function(S){
  var W=SH.vis(S.works),byId={};W.forEach(function(w){byId[w.id]=w});
  /* ---- numbers: your own value if set in the admin, else counted from the works ---- */
  var cnt={design:W.filter(function(w){return w.type==='design'}).length,video:W.filter(function(w){return w.type==='video'}).length};
  var orgsAll=Object.keys(S.orgs||{}).filter(function(k){return W.some(function(w){return w.org===k})}),ST=S.stats||{};
  var auto={designs:cnt.design,videos:cnt.video,orgs:orgsAll.length,years:'5+'},dflt={designs:['Designs','Designs in portfolio'],videos:['Videos','Videos in portfolio'],years:['Years of experience','Years of experience'],orgs:['Organisations','Organisations worked with']};
  [].forEach.call(D.querySelectorAll('[data-st]'),function(el){var k=el.getAttribute('data-st'),c=ST[k]||{},b=el.querySelector('b'),sp=el.querySelector('span'),ct=el.classList.contains('ct');
    if(c.value){b.textContent=c.value;sp.textContent=c.label||dflt[k][ct?1:0]}else{b.textContent=auto[k];sp.textContent=(k==='years'&&c.label)?c.label:dflt[k][ct?1:0]}});
  /* ---- motion utilities (reusable): SH.count, SH.stagger ---- */
  SH.count=function(b,delay){
    var t=(b.textContent||'').trim(),m=t.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);if(!m||RM)return null;
    var pre=m[1],raw=m[2],suf=m[3],num=parseFloat(raw.replace(/,/g,'')),dec=(raw.split('.')[1]||'').length,comma=raw.indexOf(',')>-1;
    if(!isFinite(num)||num<=0)return null;
    function fmt(v){var s=v.toFixed(dec);return pre+(comma?Number(s).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}):s)+suf}
    var fin=D.createElement('span'),cn=D.createElement('span'),state='idle',raf=0;
    fin.className='nfin';fin.textContent=t;cn.className='ncn';cn.setAttribute('aria-hidden','true');cn.textContent=fmt(0);
    b.textContent='';b.classList.add('nct');b.appendChild(fin);b.appendChild(cn);
    function done(){if(state==='done')return;state='done';cancelAnimationFrame(raf);b.classList.remove('nct');b.textContent=t}
    function run(){if(state!=='idle')return;state='run';var d=num<20?700:1100,t0=0;
      function tick(ts){if(state!=='run')return;if(!t0)t0=ts+(delay||0);var p=(ts-t0)/d;if(p<0){raf=requestAnimationFrame(tick);return}
        if(p>=1){done();return}var e=1-Math.pow(1-p,3);cn.textContent=fmt(num*e);raf=requestAnimationFrame(tick)}
      raf=requestAnimationFrame(tick)}
    return{run:run,done:done}};
  SH.stagger=function(sel,step){[].forEach.call(D.querySelectorAll(sel),function(p){p.classList.add('stg');[].forEach.call(p.children,function(c,i){c.style.setProperty('--d',Math.min(i,9)*(step||70)+'ms')})})};
  (function(){var all=[];
    [].forEach.call(D.querySelectorAll('[data-st] b'),function(b){var c=SH.count(b,b.closest('.results')?250:0);if(c){c.el=b;all.push(c)}});
    if(!all.length)return;
    function finish(){all.forEach(function(c){c.done()})}
    addEventListener('beforeprint',finish);
    if(!('IntersectionObserver' in window)){finish();return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);all.forEach(function(c){if(c.el===e.target)c.run()})})},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
    all.forEach(function(c){io.observe(c.el)})})();
  /* ---- service cards: texts and background pictures ---- */
  (function(){var SV=S.services||[];[].forEach.call(D.querySelectorAll('.sc[data-sv]'),function(el){var d=SV.filter(function(x){return x.id===el.getAttribute('data-sv')})[0];if(!d)return;
    if(d.title)el.querySelector('h3').textContent=d.title;if(d.desc)el.querySelector('p').textContent=d.desc;
    var im=(d.imgs||[]).filter(Boolean);if(!im.length)return;el.classList.add('has-bg');
    var bg=D.createElement('span');bg.className='bgs';bg.setAttribute('aria-hidden','true');bg.innerHTML=im.map(function(s,i){return'<img src="'+E(s)+'" alt="" loading="lazy" decoding="async"'+(i?'':' class="on"')+'>'}).join('');el.insertBefore(bg,el.firstChild);
    if(im.length>1&&!RM){var k=0,imgs=bg.children;setInterval(function(){imgs[k].classList.remove('on');k=(k+1)%imgs.length;imgs[k].classList.add('on')},5200)}})})();
  /* ---- tools: defaults plus the ones added in the admin ---- */
  if(window.SHbuildSkl)window.SHbuildSkl(S.tools);
  /* ---- photos: about, contact, live & technical operations ---- */
  (function(){var M=S.me||{},O=S.ops;
    function fig(id,m){var f=$(id);if(!f||!m||!m.src)return false;f.innerHTML='<img src="'+E(m.src)+'" width="'+(m.w||'')+'" height="'+(m.h||'')+'" alt="'+E(m.alt||'')+'" loading="lazy" decoding="async">';f.hidden=false;return true}
    fig('aph',M.about);var cb=$('cph');if(fig('cph',M.contact)&&cb&&cb.parentNode)cb.parentNode.classList.add('hp');
    var box=$('ops'),g=$('og');if(!box||!g||!O||!(O.items||[]).length)return;
    if(O.title)$('ops-h').textContent=O.title;$('ops-p').textContent=O.lead||'';$('ops-t').textContent=O.text||'';
    $('opl').innerHTML=(O.points||[]).map(function(x){return'<li><b>'+E(x.k)+'</b><span>'+E(x.v)+'</span></li>'}).join('');
    var L=O.items.map(function(x){return{type:'design',title:x.title,src:x.src,w:x.w,h:x.h,org:'ibt',tag:'Live & technical'}});
    g.innerHTML=O.items.map(function(x,i){return'<li class="ogi c-'+E(x.c||'a')+'"><button type="button" data-oi="'+i+'" aria-label="Open photo: '+E(x.title)+'"><img src="'+E(x.src)+'" width="'+x.w+'" height="'+x.h+'" alt="'+E(x.title)+'" loading="lazy" decoding="async" style="object-position:'+E(x.pos||'50% 50%')+'"><span class="cp">'+E(x.title)+'</span></button></li>'}).join('');
    box.hidden=false;g.addEventListener('click',function(e){var b=e.target.closest('[data-oi]');if(b)SH.openLB(+b.getAttribute('data-oi'),L)})})();
  /* ---- artboard images ---- */
  [].forEach.call(D.querySelectorAll('img[data-w]'),function(im){var w=byId[im.getAttribute('data-w')];if(w){im.src=w.src;im.width=w.w;im.height=w.h}});
  /* ---- contact ---- */
  /* ---- hero words, CV button, references ---- */
  var P=S.profile||{};
  if(P.tagline){$('hTag').textContent=P.tagline}
  if(P.roles){$('hRoles').textContent=P.roles}
  if(P.cv){['cvH','cvC'].forEach(function(id){var b=$(id);if(!b)return;b.href=/^(https?:|blob:|work\/|cv\/)/i.test(P.cv)?P.cv:'#';b.textContent=P.cvLabel||'Download CV';b.hidden=false;b.removeAttribute('target');b.setAttribute('download','Sahadat-Hossain-CV.pdf');b.addEventListener('click',cvDl)})}
  [].forEach.call(D.querySelectorAll('.ncv,.mcv'),function(b){b.removeAttribute('target');b.addEventListener('click',cvDl)});
  (function(){var R=(S.refs||[]).filter(function(r){return r&&r.name&&!r.hidden}),sec=$('refs');if(!R.length)return;
    sec.hidden=false;$('rfg').innerHTML=R.map(function(r){var ct='';if(r.email)ct+='<a href="mailto:'+E(r.email)+'">'+E(r.email)+'</a>';if(r.phone)ct+='<a href="tel:'+E(r.phone)+'">'+E(r.phone)+'</a>';
      return'<article class="rf glass">'+(r.photo?'<img class="ph" src="'+E(r.photo)+'" alt="'+E(r.name)+'" width="72" height="72" loading="lazy">':'')+(r.quote?'<q>“'+E(r.quote)+'”</q>':'')+'<div><h3>'+E(r.name)+'</h3><p class="rtt">'+E([r.title,r.org].filter(Boolean).join(' · '))+'</p></div>'+(ct?'<div class="ctl">'+ct+'</div>':'')+'</article>'}).join('');
    $('rfK').textContent='05 · References';var sk=D.querySelector('#sites .k');if(sk)sk.textContent='06 · Websites & pages';var ck=D.querySelector('#contact .k');if(ck)ck.textContent='07 · Contact';
    [].forEach.call(D.querySelectorAll('.nav,.mnav,#mn'),function(n){var ct=n.querySelector('a[href="#contact"]');if(!ct)return;var a=D.createElement('a');a.href='#refs';a.innerHTML=ct.querySelector('span')?'<span>05</span>References':'References';var sp=ct.querySelector('span');if(sp)sp.textContent='06';n.insertBefore(a,ct);if(n.id==='nv'&&window.SHnavLinks)window.SHnavLinks.push(a)})
  })();
  var C=S.contact;if(C){$('kEm').href='mailto:'+C.email;$('kEm').querySelector('b').textContent=C.email;$('kPh').href='tel:'+C.phone;$('kPh').querySelector('b').textContent=C.phoneShow||C.phone;var wd=String(C.phone).replace(/\D/g,'');if(wd){var wu='https://wa.me/'+wd+'?text='+encodeURIComponent('Hello Sahadat, I saw your portfolio and would like to discuss a project.');['kWa','kWa2','hWa'].forEach(function(id){var e=$(id);if(e)e.href=wu});var wb=$('kWa').querySelector('b');if(wb)wb.textContent=C.phoneShow||C.phone}}
  $('kCopy').addEventListener('click',function(){var ok=$('kOk');function done(m){ok.textContent=m;setTimeout(function(){ok.textContent=''},2600)}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(C.email).then(function(){done('Email copied.')},function(){done(C.email)});else done(C.email)});

  /* ================= HANGING-POSTER GALLERY ================= */
  (function(){
    var list=(S.hero||[]).map(function(i){return byId[i]}).filter(Boolean),n=list.length,trk=$('hgt'),ul=$('hgl'),root=$('car');if(!n)return;
    var cur=-1,moved=false,drag=null,sw=0,lastX=0,lastT=0,swRaf=0,scRaf=0,items;
    ul.innerHTML=list.map(function(w,i){var v=w.type==='video',nm=SH.orgName(w.org);
      return'<li class="hp"><button type="button" class="hf" data-i="'+i+'" aria-label="'+E(w.title)+', '+E(nm)+(v?', video. Opens the preview':', design. Opens large')+'">'+
        '<span class="clip a" aria-hidden="true"></span><span class="clip b" aria-hidden="true"></span>'+
        '<span class="fr"><img src="'+E(w.src)+'" width="'+w.w+'" height="'+w.h+'" alt="'+E((v?'Video thumbnail: ':'Design: ')+w.title)+'"'+(i>3?' loading="lazy"':'')+' decoding="async" draggable="false"></span>'+
        (v?'<span class="vb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg><b>VIDEO</b></span>':'')+'</button></li>'}).join('');
    items=[].slice.call(ul.children);items.forEach(function(li,i){li.style.setProperty('--k',i)});
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){root.classList.add('in');io.disconnect()}},{threshold:.2});io.observe(root)}else root.classList.add('in');
    function nearest(){var c=trk.scrollLeft+trk.clientWidth/2,best=0,bd=1e9;items.forEach(function(li,i){var d=Math.abs(li.offsetLeft+li.offsetWidth/2-c);if(d<bd){bd=d;best=i}});return best}
    function info(i){if(i===cur)return;cur=i;var w=list[i];
      $('cn').innerHTML=pad(i+1)+'<em> / '+pad(n)+'</em>';$('ct').textContent=w.title;$('cs').textContent='Work '+(i+1)+' of '+n+': '+w.title;
      $('cm').textContent=[SH.orgName(w.org),w.tag].filter(Boolean).join(' · ');
      items.forEach(function(li,k){li.classList.toggle('on',k===i);var b=li.firstChild;if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
    function centre(i,smooth){var li=items[Math.max(0,Math.min(n-1,i))];if(!li)return;var x=li.offsetLeft+li.offsetWidth/2-trk.clientWidth/2;trk.scrollTo({left:x,behavior:(smooth&&!RM)?'smooth':'auto'})}
    function step(k){centre(nearest()+k,true)}
    function setSway(v){root.style.setProperty('--sw',v.toFixed(2)+'deg')}
    function swayLoop(){swRaf=0;sw*=.9;if(Math.abs(sw)<.05){sw=0;setSway(0);return}setSway(sw);swRaf=requestAnimationFrame(swayLoop)}
    function kick(dx){if(RM)return;sw=Math.max(-5,Math.min(5,sw*.6+dx*.22));setSway(sw);if(!swRaf)swRaf=requestAnimationFrame(swayLoop)}
    var lastSL=0;
    trk.addEventListener('scroll',function(){var d=trk.scrollLeft-lastSL;lastSL=trk.scrollLeft;kick(-d);if(!scRaf)scRaf=requestAnimationFrame(function(){scRaf=0;info(nearest())})},{passive:true});
    $('cprev').addEventListener('click',function(){step(-1)});$('cnext').addEventListener('click',function(){step(1)});
    $('cview').addEventListener('click',function(){SH.openLB(cur<0?0:cur,list)});
    trk.addEventListener('keydown',function(e){if(e.target!==trk)return;if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}else if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();SH.openLB(cur<0?0:cur,list)}});
    ul.addEventListener('keydown',function(e){var b=e.target.closest('.hf');if(!b)return;var i=+b.getAttribute('data-i'),t=null;
      if(e.key==='ArrowLeft')t=i-1;else if(e.key==='ArrowRight')t=i+1;else if(e.key==='Home')t=0;else if(e.key==='End')t=n-1;if(t===null||t<0||t>=n)return;
      e.preventDefault();items[t].firstChild.focus({preventScroll:true});centre(t,true)});
    ul.addEventListener('click',function(e){var b=e.target.closest('.hf');if(!b)return;if(moved){moved=false;return}SH.openLB(+b.getAttribute('data-i'),list)});
    /* mouse drag is an enhancement; touch and trackpad use native scrolling */
    trk.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button>0)return;drag={x:e.clientX,s:trk.scrollLeft,id:e.pointerId};moved=false});
    trk.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;
      if(!moved&&Math.abs(dx)>6){moved=true;trk.classList.add('dr');try{trk.setPointerCapture(drag.id)}catch(_){}}
      if(moved)trk.scrollLeft=drag.s-dx});
    function up(){if(!drag)return;drag=null;trk.classList.remove('dr');if(moved){centre(nearest(),true);setTimeout(function(){moved=false},80)}}
    trk.addEventListener('pointerup',up);trk.addEventListener('pointercancel',up);trk.addEventListener('lostpointercapture',up);
    /* slow automatic drift: pauses on hover, focus, touch, drag, off screen, hidden tab, open viewer, or with the pause button */
    (function(){var dir=1,pos=trk.scrollLeft,set=pos,last=0,hold=false,inV=false,user=false,idle=0,SP=20,btn=$('cauto'),raf=0,wt=0,lbOn=false;
      function paused(){return user||hold||!inV||D.hidden||drag||moved||lbOn||performance.now()<idle}
      function tick(t){raf=0;if(paused()){last=0;if(performance.now()<idle&&inV&&!D.hidden){clearTimeout(wt);wt=setTimeout(wake,Math.max(30,idle-performance.now()+30))}return}
        if(!last)last=t;var dt=Math.min(.06,(t-last)/1000);last=t;
        if(Math.abs(trk.scrollLeft-set)>2)pos=trk.scrollLeft;var mx=trk.scrollWidth-trk.clientWidth;pos+=dir*SP*dt;if(pos>=mx){pos=mx;dir=-1}else if(pos<=0){pos=0;dir=1}trk.scrollLeft=pos;set=trk.scrollLeft;
        raf=requestAnimationFrame(tick)}
      function wake(){if(!raf&&!paused()){last=0;raf=requestAnimationFrame(tick)}}
      if(RM){if(btn)btn.hidden=true;return}
      root.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hold=true});root.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hold=false;wake()}});
      root.addEventListener('focusin',function(){hold=true});root.addEventListener('focusout',function(){hold=false;wake()});
      function nap(ms){idle=performance.now()+ms;clearTimeout(wt);wt=setTimeout(wake,ms+30)}
      trk.addEventListener('touchstart',function(){nap(4000)},{passive:true});trk.addEventListener('wheel',function(){nap(3000)},{passive:true});
      trk.addEventListener('pointerup',function(){setTimeout(wake,120)});trk.addEventListener('pointercancel',function(){setTimeout(wake,120)});
      D.addEventListener('visibilitychange',wake);
      var lbEl=D.querySelector('.lb');if(lbEl&&'MutationObserver' in window){lbOn=lbEl.classList.contains('on');new MutationObserver(function(){lbOn=lbEl.classList.contains('on');if(!lbOn)wake()}).observe(lbEl,{attributes:true,attributeFilter:['class']})}
      if('IntersectionObserver' in window)new IntersectionObserver(function(es){inV=es[0].isIntersecting;if(inV)wake()},{threshold:.15}).observe(root);else{inV=true;wake()}
      if(btn)btn.addEventListener('click',function(){user=!user;btn.setAttribute('aria-pressed',user);btn.setAttribute('aria-label',user?'Resume the slow automatic movement':'Pause the slow automatic movement');btn.classList.toggle('off',user);if(!user)wake()})
      window.__hgState=function(){return{raf:!!raf,paused:paused()}}})();
    info(0);addEventListener('resize',function(){centre(cur<0?0:cur,false)});
    if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){centre(0,false)});
  })();

  /* ================= VIDEO REELS (3D swipe row) ================= */
  (function(){
    var vr=$('vr');if(!vr)return;
    var rk=SH.rankV(W.filter(function(w){return w.type==='video'&&w.rv})),L=[],Rr=[];rk.forEach(function(w,i){if(i===0)return;(i%2?Rr:L).push(w)});var vids=L.reverse().concat(rk.slice(0,1),Rr),mid=L.length;var n=vids.length;if(!n)return;vr.classList.add('reels');var amb=$('rlamb');
    var trk=$('rlt'),ul=$('rll'),items,cur=-1,snd=false,playLi=null,playT=0,vis=true,drag=null,moved=false,scRaf=0;
    function yid(w){return SH.ytId(w.link)}
    ul.innerHTML=vids.map(function(w,i){var id=yid(w);
      return'<li class="rc"><button type="button" class="rcb" data-i="'+i+'" aria-label="'+E(w.title)+', '+E(SH.orgName(w.org))+(id?', video':', video on '+SH.host(w.link))+'">'+
        '<span class="rcf"><img src="'+E(w.rp)+'" width="540" height="960" alt="" draggable="false"'+(i>2?' loading="lazy"':'')+' decoding="async" onerror="this.style.opacity=0"><video class="rcm" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-src="'+E(w.rv)+'"></video><span class="rcp" aria-hidden="true"></span><span class="rtg" aria-hidden="true">'+E(SH.orgName(w.org))+'</span>'+
        '<span class="pb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>'+'<span class="rct" aria-hidden="true">'+E(w.title)+'</span></span></button></li>'}).join('');
    items=[].slice.call(ul.children);vr.hidden=false;
    function nearest(){var c=trk.scrollLeft+trk.clientWidth/2,best=0,bd=1e9;items.forEach(function(li,i){var d=Math.abs(li.offsetLeft+li.offsetWidth/2-c);if(d<bd){bd=d;best=i}});return best}
    function centre(i,smooth){var li=items[Math.max(0,Math.min(n-1,i))];if(!li)return;trk.scrollTo({left:li.offsetLeft+li.offsetWidth/2-trk.clientWidth/2,behavior:(smooth&&!RM)?'smooth':'auto'})}
    function lay(){var c=trk.scrollLeft+trk.clientWidth/2;items.forEach(function(li){var w=li.offsetWidth,d=(li.offsetLeft+w/2-c)/w,a=Math.min(Math.abs(d),2.2),sg=d<0?-1:1;
      li.style.transform='translateX('+(-sg*Math.min(a,2.2)*w*.34).toFixed(0)+'px) translateZ('+(-a*110).toFixed(0)+'px) rotateY('+(-sg*Math.min(a,1.3)*34).toFixed(1)+'deg) scale('+(1-Math.min(a,2)*.07).toFixed(3)+')';li.style.opacity=(1-Math.min(a,2.2)*.2).toFixed(2);li.style.zIndex=String(100-Math.round(a*10))})}
    function setInfo(i){if(i===cur)return;cur=i;var w=vids[i];if(amb)amb.style.backgroundImage='url('+w.rp+')';$('vt').textContent=w.title;$('vm').textContent=[SH.orgName(w.org),w.tag].filter(Boolean).join(' · ');$('vn').textContent=(i+1<10?'0':'')+(i+1)+' / '+(n<10?'0':'')+n;$('vs').textContent='Video '+(i+1)+' of '+n+': '+w.title;
      items.forEach(function(li,k){li.classList.toggle('on',k===i)});stop();clearTimeout(playT);playT=setTimeout(play,RM?1e9:(coarse?1300:650))}
    var offMsg=null;function stop(){if(offMsg){offMsg();offMsg=null}if(playLi){var f=playLi.querySelector('iframe');if(f)f.remove();var v=playLi.querySelector('video');if(v){try{v.pause()}catch(_){}}playLi.classList.remove('pl');playLi=null}}
    var cn=navigator.connection||{},lite=!!(cn.saveData||/(^|-)2g$|^3g$/.test(cn.effectiveType||'')),coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
    function canPlay(){return vis&&!D.hidden&&!RM&&!lite&&!D.querySelector('.lb.on')}
    function play(){var i=cur;if(i<0||!canPlay())return;var w=vids[i],id=yid(w);if(playLi===items[i])return;
      if(w.rv){stop();var li=items[i],v=li.querySelector('video');if(!v.src)v.src=v.getAttribute('data-src');v.muted=true;var pr=v.play();var on=function(){if(cur===i){li.classList.add('pl')}};if(pr&&pr.then)pr.then(on,function(){});else on();playLi=li;return}
      if(!id)return;stop();
      var f=D.createElement('iframe');f.className='rcv';f.title='Preview: '+w.title;f.setAttribute('allow','autoplay; encrypted-media; picture-in-picture');f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');f.setAttribute('tabindex','-1');f.setAttribute('aria-hidden','true');f.loading='eager';
      f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&mute=1&controls=0&loop=1&playlist='+encodeURIComponent(id)+'&playsinline=1&modestbranding=1&rel=0&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1';
      var ok=false,to=0,fn=function(e){if(e.source!==f.contentWindow)return;var d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(_){return}}if(!d)return;var st=d.event==='onStateChange'?d.info:(d.info&&d.info.playerState);if(st===1&&!ok){ok=true;clearTimeout(to);items[i].classList.add('pl');if(snd)cmd(f,'unMute')}};
      addEventListener('message',fn);offMsg=function(){removeEventListener('message',fn);clearTimeout(to)};
      f.addEventListener('load',function(){try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(_){}
        to=setTimeout(function(){if(!ok){removeEventListener('message',fn);if(playLi===items[i])stop()}},7000)});
      items[i].querySelector('.rcf').appendChild(f);playLi=items[i]}
    function cmd(f,fn){try{f.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args:''}),'*')}catch(_){}}
    function setSnd(on){snd=on;var b=$('vsnd');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Turn sound off':'Turn sound on');b.classList.toggle('on',on);if(playLi){var f=playLi.querySelector('iframe');if(f)cmd(f,on?'unMute':'mute')}}
    $('vsnd').addEventListener('click',function(){setSnd(!snd)});
    trk.addEventListener('scroll',function(){if(!scRaf)scRaf=requestAnimationFrame(function(){scRaf=0;lay();setInfo(nearest())})},{passive:true});
    $('vprev').addEventListener('click',function(){centre(nearest()-1,true)});$('vnext').addEventListener('click',function(){centre(nearest()+1,true)});
    function open(i){SH.openLB(i,vids)}
    ul.addEventListener('click',function(e){var b=e.target.closest('.rcb');if(!b)return;if(moved){moved=false;return}var i=+b.getAttribute('data-i');if(i===nearest())open(i);else centre(i,true)});
    trk.addEventListener('keydown',function(e){if(e.target!==trk&&!e.target.closest('.rcb'))return;if(e.key==='ArrowLeft'){e.preventDefault();centre(nearest()-1,true)}else if(e.key==='ArrowRight'){e.preventDefault();centre(nearest()+1,true)}else if(e.key==='Enter'&&e.target===trk){e.preventDefault();open(nearest())}});
    trk.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button>0)return;drag={x:e.clientX,s:trk.scrollLeft,id:e.pointerId};moved=false});
    trk.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(!moved&&Math.abs(dx)>6){moved=true;trk.classList.add('dr');try{trk.setPointerCapture(drag.id)}catch(_){}}if(moved)trk.scrollLeft=drag.s-dx});
    function up(){if(!drag)return;drag=null;trk.classList.remove('dr');if(moved){centre(nearest(),true);setTimeout(function(){moved=false},80)}}
    trk.addEventListener('pointerup',up);trk.addEventListener('pointercancel',up);trk.addEventListener('lostpointercapture',up);
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(!vis){clearTimeout(playT);stop()}else{clearTimeout(playT);playT=setTimeout(play,700)}},{threshold:.45}).observe(trk);
    D.addEventListener('visibilitychange',function(){if(D.hidden){clearTimeout(playT);stop()}else{playT=setTimeout(play,700)}});
    addEventListener('resize',function(){centre(cur<0?0:cur,false);lay()});
    centre(mid,false);lay();setInfo(mid);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){centre(cur<0?mid:cur,false);lay()});
  })();

  /* ================= GRIDS: designs + videos (category + organisation filters, best first, see more) ================= */
  function mkGrid(o){
    var box=$(o.box),g=$(o.list);if(!box||!g)return;
    var all=o.items;if(!all.length)return;
    var cat='all',org='all',STEP=o.step,shown=STEP,list=all;
    var cats=(S.cats||[]).filter(function(c){return c.type===o.type&&all.some(function(w){return w.cat===c.id})});
    var os=(S.orgOrder||[]).concat(orgsAll).filter(function(k,i,a){return a.indexOf(k)===i}).filter(function(k){return all.some(function(w){return w.org===k})});
    function cnt(f){return all.filter(f).length}
    function chips(){
      $(o.cc).innerHTML=['all'].concat(cats.map(function(c){return c.id})).map(function(k){var n=k==='all'?cnt(function(w){return org==='all'||w.org===org}):cnt(function(w){return w.cat===k&&(org==='all'||w.org===org)});if(!n&&k!=='all')return'';var nm=k==='all'?o.allName:(cats.filter(function(c){return c.id===k})[0]||{}).name;return'<button type="button" class="chip" data-c="'+E(k)+'" aria-pressed="'+(k===cat)+'">'+E(nm)+' <small>'+n+'</small></button>'}).join('');
      $(o.oc).innerHTML=['all'].concat(os).map(function(k){var n=cnt(function(w){return(k==='all'||w.org===k)&&(cat==='all'||w.cat===cat)});if(!n&&k!=='all')return'';return'<button type="button" class="chip" data-o="'+E(k)+'" aria-pressed="'+(k===org)+'">'+(k==='all'?'All organisations':E(S.orgs[k]))+' <small>'+n+'</small></button>'}).join('')}
    function ratioClass(w){if(o.video)return'';var r=w.w/w.h;return(r>.88&&r<1.14)?'':' odd'}
    function draw(){list=all.filter(function(w){return(cat==='all'||w.cat===cat)&&(org==='all'||w.org===org)});var v=list.slice(0,shown);
      g.innerHTML=v.map(function(w,i){var fb=o.video&&!SH.ytId(w.link);return'<li class="dt'+(o.video?' vd':'')+ratioClass(w)+'"><button type="button" data-i="'+i+'" aria-label="'+(o.video?'Open video: ':'View large: ')+E(w.title)+', '+E(SH.orgName(w.org))+'">'+(ratioClass(w)?'<span class="bgb" aria-hidden="true" style="background-image:url('+E(w.src)+')"></span>':'')+'<img src="'+E(w.src)+'" width="'+w.w+'" height="'+w.h+'" alt="" loading="lazy" decoding="async" draggable="false" onerror="this.style.opacity=0">'+(o.video?'<span class="pb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>':'')+(w.featured?'<span class="bst" aria-hidden="true">★ Best</span>':'')+'<span class="dtc">'+E(o.video?w.title:SH.orgName(w.org))+'</span></button></li>'}).join('');
      $(o.cnt).textContent='Showing '+v.length+' of '+list.length+' '+o.noun;$(o.more).hidden=shown>=list.length;$(o.less).hidden=shown<=STEP}
    box.hidden=false;chips();draw();
    $(o.cc).addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;cat=b.getAttribute('data-c');shown=STEP;chips();draw();var p=$(o.cc).querySelector('[aria-pressed=true]');if(p)p.focus({preventScroll:true})});
    $(o.oc).addEventListener('click',function(e){var b=e.target.closest('[data-o]');if(!b)return;org=b.getAttribute('data-o');shown=STEP;chips();draw();var p=$(o.oc).querySelector('[aria-pressed=true]');if(p)p.focus({preventScroll:true})});
    $(o.more).addEventListener('click',function(){shown+=STEP;draw();var t=g.children[shown-STEP];if(t&&t.firstChild)t.firstChild.focus({preventScroll:true})});
    $(o.less).addEventListener('click',function(){shown=STEP;draw();box.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
    g.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;SH.openLB(+b.getAttribute('data-i'),list.slice(0,shown))});
  }
  mkGrid({box:'vg',list:'vgl',cc:'vgk',oc:'vgc',cnt:'vgcnt',more:'vgmore',less:'vgless',type:'video',video:true,allName:'All videos',noun:'videos',step:6,items:SH.rankV(W.filter(function(w){return w.type==='video'}))});
  mkGrid({box:'dg',list:'dgl',cc:'dgk',oc:'dgc',cnt:'wcnt',more:'dgmore',less:'dgless',type:'design',video:false,allName:'All designs',noun:'designs',step:8,items:SH.rank(W.filter(function(w){return w.type!=='video'}))});

  /* ================= JOURNEY ================= */
  (function(){
    var ch=S.chapters||[],tl=$('tl'),jp=$('jp'),k=0;if(!ch.length)return;
    tl.innerHTML='<span class="pg" id="tpg"></span>'+ch.map(function(c,i){return'<button type="button" class="st" role="tab" id="st'+i+'" aria-controls="jp" data-i="'+i+'"><span class="y">'+E(c.year)+'</span><b>'+E(c.name)+'</b>'+(/Present/.test(c.role)?'<span class="stn">Current</span>':'')+'</button>'}).join('');
    function set(i,focus,instant){k=Math.max(0,Math.min(ch.length-1,i));var c=ch[k];
      [].forEach.call(tl.querySelectorAll('.st'),function(b,j){var o=j===k;b.classList.toggle('on',o);b.classList.toggle('done',j<k);b.setAttribute('aria-selected',o);b.tabIndex=o?0:-1});
      var on=tl.querySelector('.st.on');$('tpg').style.width=(on.offsetLeft+10)+'px';jp.setAttribute('aria-labelledby','st'+k);
      var N=S.journeyCount||6,LG=S.logos||{},ws=c.org?SH.rank(W.filter(function(w){return w.org===c.org&&!w.cam})).slice(0,N):[],im;
      if(ws.length)im='<div class="im"><div class="lg">'+(LG[c.org]?'<span class="lgi" role="img" aria-label="'+E(c.name)+' logo" style="background-image:url('+E(LG[c.org])+')"></span>':'<b>'+E(c.name)+'</b>')+'</div><div class="gr">'+ws.map(function(w){var v=w.type==='video';return'<button type="button" data-jw="'+E(w.id)+'" aria-label="'+E((v?'Play preview: ':'View large: ')+w.title)+'"><img src="'+E(w.src)+'" width="'+w.w+'" height="'+w.h+'" alt="" loading="lazy" decoding="async">'+(v?'<span class="pv" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>':'')+'</button>'}).join('')+'</div></div>';
      else im='<div class="im ed"><img src="portrait.webp" width="900" height="792" alt="Sahadat Hossain" loading="lazy" decoding="async"></div>';
      var lk=c.link?'<a class="lnk" href="'+E(c.link.url)+'" target="_blank" rel="noopener">'+E(c.link.label)+'</a>':'';
      jp.innerHTML='<div class="tx anim"><div class="yr" aria-hidden="true">'+E(c.year)+'</div><h3>'+E(c.name)+'</h3><p class="rl">'+E(c.role)+(/Present/.test(c.role)?' <span class="cb">Current</span>':(c.org?' <span class="cb pv2">Previous</span>':''))+'</p><p class="ds">'+E(c.desc)+'</p>'+((c.points||[]).length?'<h4 class="jh">'+(/Present/.test(c.role)?'Responsibilities':'What I did')+'</h4><ul class="jpt">'+c.points.map(function(x){return'<li>'+E(x)+'</li>'}).join('')+'</ul>':'')+'<ul class="jc">'+(c.chips||[]).map(function(x){return'<li>'+E(x)+'</li>'}).join('')+'</ul><div class="nv"><button class="ab2" type="button" data-s="-1" aria-label="Previous stop"'+(k===0?' disabled':'')+'>←</button><button class="ab2" type="button" data-s="1" aria-label="Next stop"'+(k===ch.length-1?' disabled':'')+'>→</button>'+lk+'</div></div>'+im;
      if(!instant&&tl.scrollWidth>tl.clientWidth)tl.scrollTo({left:Math.max(0,on.offsetLeft-20),behavior:RM?'auto':'smooth'});
      if(focus)on.focus({preventScroll:true})}
    tl.addEventListener('click',function(e){var b=e.target.closest('.st');if(b)set(+b.getAttribute('data-i'))});
    tl.addEventListener('keydown',function(e){var key=e.key;if(key==='ArrowRight'){e.preventDefault();set(k+1,1)}else if(key==='ArrowLeft'){e.preventDefault();set(k-1,1)}else if(key==='Home'){e.preventDefault();set(0,1)}else if(key==='End'){e.preventDefault();set(ch.length-1,1)}});
    jp.addEventListener('click',function(e){var s=e.target.closest('[data-s]');if(s){set(k+(+s.getAttribute('data-s')));return}
      var b=e.target.closest('[data-jw]');if(b){var id=b.getAttribute('data-jw'),c=ch[k],l=SH.rank(W.filter(function(w){return w.org===c.org&&!w.cam})).slice(0,S.journeyCount||6),i=l.map(function(w){return w.id}).indexOf(id);SH.openLB(Math.max(0,i),l)}});
    var sx=0,sy=0;jp.addEventListener('touchstart',function(e){sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY},{passive:true});
    jp.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)set(k+(dx<0?1:-1))},{passive:true});
    set(0,0,1);addEventListener('resize',function(){var on=tl.querySelector('.st.on');if(on)$('tpg').style.width=(on.offsetLeft+10)+'px'});
    if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){var on=tl.querySelector('.st.on');if(on)$('tpg').style.width=(on.offsetLeft+10)+'px'});
  })();

  /* 3D tilt: pointer-driven depth on cards (fine pointers only, never with reduced motion) */
  (function(){
    if(RM||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
    var MAX=7;
    [].forEach.call(D.querySelectorAll('.about,.sc,.counters,.stat,.skl,.car-info,.jp,.contact .box,.sites li,.wwc'),function(el){
      el.classList.add('t3');var raf=0,rx=0,ry=0,mx=50,my=50;
      function paint(){raf=0;el.style.setProperty('--rx',rx.toFixed(2)+'deg');el.style.setProperty('--ry',ry.toFixed(2)+'deg');el.style.setProperty('--mx',mx.toFixed(1)+'%');el.style.setProperty('--my',my.toFixed(1)+'%')}
      el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,k=Math.min(1,520/r.width)*MAX*(r.width<260?.6:1);
        ry=(px-.5)*2*k;rx=-(py-.5)*2*k;mx=px*100;my=py*100;el.classList.add('on3');if(!raf)raf=requestAnimationFrame(paint)});
      el.addEventListener('pointerleave',function(){rx=ry=0;mx=my=50;el.classList.remove('on3');if(!raf)raf=requestAnimationFrame(paint)});
    });
  })();

  /* pen-tool click mark: a small anchor point with two handles, purely decorative */
  (function(){if(RM||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
    D.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('input,textarea,select,[contenteditable],.lb'))return;
      var k=D.createElement('div');k.className='pk';k.setAttribute('aria-hidden','true');k.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';k.innerHTML='<i class="an"></i><i class="hn h1"></i><i class="hn h2"></i>';D.body.appendChild(k);setTimeout(function(){k.remove()},560)},{passive:true})})();

  /* websites */
  (function(){var el=$('sitel');if(!el)return;var fbI='<svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21z"/></svg>';el.innerHTML=(S.sites||[]).map(function(s){var main=s.url||s.fb;return'<li class="glass"><a class="sm" href="'+E(main)+'" target="_blank" rel="noopener noreferrer"><span class="sk">'+E(s.note||'')+'</span><b>'+E(s.name)+'</b>'+(s.mine?'<span class="mn">'+E(s.mine)+'</span>':'')+'</a><span class="sl">'+(s.url?'<a class="sh2" href="'+E(s.url)+'" target="_blank" rel="noopener noreferrer">'+E(s.host)+' ↗</a>':'')+(s.fb?'<a class="sh2 sfb" href="'+E(s.fb)+'" target="_blank" rel="noopener noreferrer" aria-label="'+E(s.name)+' on Facebook">'+fbI+'Facebook ↗</a>':'')+'</span></li>'}).join('')})();

  /* private shortcut to the admin editor: Ctrl+Alt+A, or add #admin to the address */
  if(location.hash==='#admin')location.replace('admin.html');
  D.addEventListener('keydown',function(e){if(e.ctrlKey&&e.altKey&&(e.key==='a'||e.key==='A'))location.href='admin.html'});

  /* reveal */
  [].forEach.call(D.querySelectorAll('.sh,.car,.wbar,.ctw,.skg,.tl,.jp,.contact .box'),function(el){el.classList.add('rv')});
  SH.stagger('.scards,.wwg,.counters,#sitel,.og,.tl',75);SH.reveal('.stg');
  SH.reveal('.rv');
});
})();
