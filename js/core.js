(function(){'use strict';
var D=document,SH=window.SH={},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
SH.RM=RM;
SH.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
SH.safe=function(u){u=String(u||'');return/^https?:\/\//i.test(u)?u:'#'};
SH.ytId=function(u){var m=/(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(u||'');return m?m[1]:''};
SH.host=function(u){return/youtu/.test(u||'')?'YouTube':/behance/.test(u||'')?'Behance':/facebook|fb\.watch/.test(u||'')?'Facebook':'the original'};
SH.PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';
var E=SH.esc;
/* ---- data (+ draft preview from admin) ---- */
SH.preview=/[?&]preview(=|&|$)/.test(location.search);
function loadDraft(){try{var d=JSON.parse(localStorage.getItem('sh_draft')||'null');if(d&&d.works)return d}catch(e){}return null}
function loadBlobs(){return new Promise(function(res){
  if(!window.indexedDB){res({});return}
  var r=indexedDB.open('sh_db',1);r.onupgradeneeded=function(){r.result.createObjectStore('imgs')};
  r.onerror=function(){res({})};
  r.onsuccess=function(){var out={};try{var tx=r.result.transaction('imgs','readonly'),st=tx.objectStore('imgs'),q=st.openCursor();
    q.onsuccess=function(){var c=q.result;if(c){out[c.key]=URL.createObjectURL(c.value);c.continue()}else res(out)};q.onerror=function(){res({})}}catch(e){res({})}}})}
SH.ready=new Promise(function(resolve){
  var S=window.SITE;
  if(SH.preview){var d=loadDraft();if(d)S=window.SITE=d;
    loadBlobs().then(function(map){
      (function walk(o){if(!o||typeof o!=='object')return;Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==='string'){if(map[v])o[k]=map[v]}else walk(v)})})(S);
      var b=D.createElement('div');b.className='pvbar';b.textContent='Preview of your draft · not published';b.setAttribute('style','position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:999;background:#a65338;color:#fff;padding:8px 16px;border-radius:99px;font:700 12px system-ui');D.body.appendChild(b);
      SH.imgMap=map;resolve(S)});
  }else resolve(S);
});
SH.vis=function(a){return(a||[]).filter(function(x){return !x.hidden})};
SH.orgName=function(k){return(window.SITE.orgs||{})[k]||k};
SH.ORDER=['ibt','ris','deeni','sabr','ibda','belal'];
function oi(k){var i=SH.ORDER.indexOf(k);return i<0?99:i}
SH.rank=function(a){if(window.SITE&&window.SITE.manualOrder)return a.slice();var f=a.filter(function(w){return w.featured}),r=a.filter(function(w){return !w.featured});return inter(f).concat(inter(r))};
SH.rankV=function(a){if(window.SITE&&window.SITE.manualOrder)return a.slice();return a.map(function(w,i){return[w,i]}).sort(function(x,y){return oi(x[0].org)-oi(y[0].org)||(y[0].featured?1:0)-(x[0].featured?1:0)||x[1]-y[1]}).map(function(p){return p[0]})};
function inter(a){var g={},k=[],out=[];a.forEach(function(w){if(!g[w.org]){g[w.org]=[];k.push(w.org)}g[w.org].push(w)});k.sort(function(x,y){return oi(x)-oi(y)});var more=true;while(more){more=false;k.forEach(function(o){if(g[o].length){out.push(g[o].shift());more=true}})}return out}
SH.bind=function(S){[].forEach.call(D.querySelectorAll('[data-k]'),function(el){var v=el.getAttribute('data-k').split('.').reduce(function(o,k){return o==null?o:o[k]},S);if(v!=null)el.textContent=v})};
/* header */
SH.header=function(){
  var hdr=D.getElementById('hdr'),nav=D.getElementById('nav'),bg=D.getElementById('burger');if(!hdr)return;
  function sc(){hdr.classList.toggle('sc',scrollY>20)}addEventListener('scroll',sc,{passive:true});sc();
  bg.addEventListener('click',function(){var o=nav.classList.toggle('on');bg.setAttribute('aria-expanded',o)});
  D.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('on')){nav.classList.remove('on');bg.setAttribute('aria-expanded','false');bg.focus()}});
  nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('on');bg.setAttribute('aria-expanded','false')}});
};
/* reveal */
SH.reveal=function(sel){var els=[].slice.call(D.querySelectorAll(sel));
  if('IntersectionObserver' in window&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.06});els.forEach(function(el){io.observe(el)})}else els.forEach(function(el){el.classList.add('in')});
  setTimeout(function(){els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('in')})},2500);
  addEventListener('scroll',function(){els.forEach(function(el){if(el.classList.contains('in'))return;var r=el.getBoundingClientRect();if(r.top<innerHeight*.9&&r.bottom>0)el.classList.add('in')})},{passive:true})};
/* ---- lightbox ---- */
var lb=D.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Work viewer');
lb.innerHTML='<button class="x" type="button" aria-label="Close viewer">✕</button><button class="pv" type="button" aria-label="Previous work">‹</button><button class="nx" type="button" aria-label="Next work">›</button><div class="lb-in" id="lbi"></div>';
var lbi,lastFocus=null,lbl=[],opened=0;
function fitPortrait(box){var im=box.querySelector('img');if(!im)return;var f=function(){if(im.naturalHeight>im.naturalWidth*1.1)box.classList.add('pt')};if(im.complete&&im.naturalWidth)f();else im.addEventListener('load',f)}
function show(i){opened=(i+lbl.length)%lbl.length;var w=lbl[opened],h='',id=SH.ytId(w.link),im=w.thumb||w.src,hn=SH.host(w.link);
  if(w.rv)h='<div class="lbr"><video src="'+E(w.rv)+'" poster="'+E(w.rp||im)+'" autoplay muted loop playsinline controls preload="auto"></video><p class="lbn">Preview clip · full video on '+hn+'</p></div>';
  else if(id)h='<div class="yt" data-id="'+E(id)+'"><img alt="" src="'+E(im)+'"><button type="button" class="ytp" aria-label="Play video: '+E(w.title)+'">'+SH.PLAY+'</button></div>';
  else if(w.type==='video'&&w.link)h='<a class="yt" href="'+E(SH.safe(w.link))+'" target="_blank" rel="noopener" aria-label="Watch on '+hn+': '+E(w.title)+' (opens in a new tab)"><img alt="" src="'+E(im)+'"><span class="ytp">'+SH.PLAY+'</span></a>';
  else if(w.images&&w.images.length>1){h='<img id="lbm" alt="'+E(w.title)+'" src="'+E(w.images[0].src)+'">'}
  else h='<img alt="'+E(w.title)+'" src="'+E(im)+'">';
  var meta=[SH.orgName(w.org),w.tag||'',w.year||'',w.dur||''].filter(Boolean).map(function(t){return'<span>'+E(t)+'</span>'}).join('');
  var lk=w.link?'<a class="ext" href="'+E(SH.safe(w.link))+'" target="_blank" rel="noopener">'+(w.type==='video'?'Watch on ':'View on ')+hn+' <span aria-hidden="true">↗</span></a>':'';
  if(w.images&&w.images.length>1&&!id)h+='<div class="lb-th" role="group" aria-label="Album images">'+w.images.map(function(a,n){return'<button type="button" data-n="'+n+'"'+(n?'':' class="on" aria-current="true"')+' aria-label="Image '+(n+1)+' of '+w.images.length+'"><img alt="" src="'+E(a.src)+'" loading="lazy"></button>'}).join('')+'</div>';
  h+='<div class="lb-cap"><b>'+E(w.title)+'</b><div class="m">'+meta+'</div>'+lk+'</div>';lbi.innerHTML=h;var yb=lbi.querySelector('.yt');if(yb)fitPortrait(yb)}
function lock(on){[].forEach.call(D.body.children,function(el){if(el!==lb&&el.tagName!=='SCRIPT'){try{el.inert=on}catch(_){}}})}
D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.lb-th button');if(!b)return;var w=lbl[opened],m=D.getElementById('lbm');if(!w||!w.images||!m)return;var a=w.images[+b.getAttribute('data-n')];if(!a)return;m.src=a.src;[].forEach.call(b.parentNode.children,function(x){x.classList.remove('on');x.removeAttribute('aria-current')});b.classList.add('on');b.setAttribute('aria-current','true')});
SH.openLB=function(i,arr){lbl=arr;lastFocus=D.activeElement;show(i);lb.classList.add('on');D.body.style.overflow='hidden';lock(true);lb.querySelector('.x').focus()};
function closeLB(){lb.classList.remove('on');D.body.style.overflow='';lbi.innerHTML='';lock(false);if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function initLB(){D.body.appendChild(lb);lbi=D.getElementById('lbi');
  lb.addEventListener('click',function(e){var pl=e.target.closest('.ytp');
    if(pl&&pl.tagName==='BUTTON'){var bx=pl.closest('.yt'),id=bx.getAttribute('data-id');bx.innerHTML='<iframe title="Video player" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&modestbranding=1&playsinline=1"></iframe>';return}
    if(e.target===lb||e.target.closest('.x'))closeLB();else if(e.target.closest('.pv'))show(opened-1);else if(e.target.closest('.nx'))show(opened+1)});
  var tx=0,ty=0;
  lb.addEventListener('touchstart',function(e){var t=e.changedTouches[0];tx=t.clientX;ty=t.clientY},{passive:true});
  lb.addEventListener('touchend',function(e){var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)show(opened+(dx<0?1:-1))},{passive:true});
  D.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
    if(e.key==='Escape'){closeLB();return}if(e.key==='ArrowLeft'){show(opened-1);return}if(e.key==='ArrowRight'){show(opened+1);return}
    if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button,a[href]')).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var fi=f[0],la=f[f.length-1];
      if(e.shiftKey&&D.activeElement===fi){e.preventDefault();la.focus()}else if(!e.shiftKey&&D.activeElement===la){e.preventDefault();fi.focus()}else if(f.indexOf(D.activeElement)<0){e.preventDefault();fi.focus()}}})}
if(D.body)initLB();else D.addEventListener('DOMContentLoaded',initLB);
/* open by data-id (any element carrying data-wid) */
SH.bindOpen=function(getList){D.addEventListener('click',function(e){var t=e.target.closest('[data-wid]');if(!t)return;var id=t.getAttribute('data-wid'),all=getList(),w=all.filter(function(x){return x.id===id})[0];if(!w)return;
  var list=SH.rank(SH.vis(window.SITE.works).filter(function(x){return x.org===w.org}));var k=list.indexOf(w);SH.openLB(k<0?0:k,k<0?[w]:list)})};
/* ---- masonry grid (left-to-right order, equal gutters) ---- */
SH.grid=function(mas){var ROW=4,lt=0,RO=window.ResizeObserver?new ResizeObserver(function(){rl()}):null;
  function layout(){[].forEach.call(mas.children,function(e){if(!e.classList.contains('wc'))return;e.style.gridRowEnd='';e.style.gridRowEnd='span '+Math.ceil(e.getBoundingClientRect().height/ROW)})}
  function rl(){cancelAnimationFrame(lt);lt=requestAnimationFrame(layout)}
  addEventListener('resize',rl);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(rl);addEventListener('load',rl);
  return{set:function(list,onOpen){
    mas.innerHTML=list.length?list.map(function(w,i){var vid=w.type==='video',dim=w.w&&w.h?' width="'+w.w+'" height="'+w.h+'"':'';
      var al=w.images&&w.images.length>1;return'<button type="button" class="wc'+(al?' album':'')+'" data-i="'+i+'" aria-label="Open: '+E(w.title)+(al?' (album, '+w.images.length+' images)':'')+'"><span class="im"><img src="'+E(w.thumb||w.src)+'"'+dim+' alt="" loading="lazy" decoding="async">'+(vid?'<span class="pl">'+SH.PLAY+'</span>':'')+(al?'<span class="ab"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 4h12a2 2 0 012 2v10"/></svg>'+w.images.length+'</span>':'')+(w.dur?'<span class="dur">'+E(w.dur)+'</span>':'')+'</span><span class="meta"><b>'+E(w.title)+'</b><span>'+E(w.tag||SH.orgName(w.org))+'</span></span></button>'}).join(''):'<p class="empty">Nothing here yet.</p>';
    mas._list=list;
    if(RO){RO.disconnect();[].forEach.call(mas.children,function(c){RO.observe(c)})}
    rl();[].forEach.call(mas.querySelectorAll('img'),function(im){if(!im.complete)im.addEventListener('load',rl,{once:true})})},rl:rl}};
})();
