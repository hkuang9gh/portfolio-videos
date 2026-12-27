/* Marlin+ case study: side navigation after the before/after, content from 18vw */
(function(){var st=document.createElement("style");st.textContent="\n@media (min-width:992px){\n  body.toc-on .toc-sec{box-shadow:0 2px 0 #1a1a1a;padding-left:var(--toc-start,18vw)!important;padding-right:3.96vw!important}\n}\n.constraints_section .whitelabel_inner>.w-script{position:absolute!important}\n.directions_frame{display:none!important}\n.toc_nav{position:fixed;left:3.96vw;top:38vh;z-index:20;display:flex;flex-direction:column;gap:.75vw;opacity:0;pointer-events:none;transition:opacity .25s;font-family:Figtree,sans-serif}\n.toc_nav.is-shown{opacity:1;pointer-events:auto}\n.toc_link{font-family:Figtree,sans-serif!important;color:#6f7278;font-size:max(12px,.82vw);line-height:1.3;text-decoration:none;transition:color .2s,font-size .2s}\n.toc_link:hover{color:#d4d4d4}\n.toc_link.is-active{color:#fff;font-size:max(14px,1.05vw);font-weight:600}\n@media (max-width:991px){.toc_nav{display:none}}\n";document.head.appendChild(st);})();
(function(){
function init(){
  var hero=document.querySelector('.hero_section.is-marlin'),res=document.querySelector('.results_section'),exp=document.querySelector('.expand_section');
  if(!hero||!exp||document.querySelector('.toc_nav'))return;
  var secs=[],n=exp.nextElementSibling;
  while(n){if(n.offsetHeight>0)secs.push(n);n=n.nextElementSibling}
  if(res)secs.push(res);
  var reel=secs.filter(function(e){return e.classList.contains('reel_track')})[0];
  secs.forEach(function(e){if(e===reel)return;e.classList.add('toc-sec');if(getComputedStyle(e).position==='static'){e.style.position='relative';e.style.zIndex=3}var c=getComputedStyle(e).backgroundColor;if(c==='rgba(0, 0, 0, 0)')e.style.backgroundColor='#1a1a1a'});
  // one gap between sections, no divider lines
  secs.forEach(function(e,i){e.style.borderTop='0';var p=secs[i-1];if(!p||window.innerWidth<992||Math.abs(p.getBoundingClientRect().bottom-e.getBoundingClientRect().top)>2)return;var G=128,pb=parseFloat(getComputedStyle(p).paddingBottom)||0,pt=parseFloat(getComputedStyle(e).paddingTop)||0;if(pb+pt>G)e.style.setProperty('padding-top',Math.max(0,G-pb)+'px','important')});
  document.body.classList.add('toc-on');
  function find(sel,text){return secs.filter(function(e){return (e.matches(sel)||e.querySelector(sel))&&(!text||e.textContent.indexOf(text)>-1)})[0]}
  var items=[['Context',find('.problem_section','Four things')],['Research',find('.whitelabel_section','Five ways in')],['Pivot',find('.whitelabel_section','vendor meeting')],['Constraints',find('.constraints_section')],['Two directions',find('.whitelabel_section','Two directions')],['What I changed',find('.change_section')],['Final designs',reel],['System',find('.system_section')],['Reflection',find('.problem_section','Reflection')]].filter(function(i){return i[1]});
  var nav=document.createElement('nav');nav.className='toc_nav';
  var links=items.map(function(i){var a=document.createElement('a');a.className='toc_link';a.href='#';a.textContent=i[0];
    a.addEventListener('click',function(ev){ev.preventDefault();window.scrollTo({top:i[1].getBoundingClientRect().top+window.scrollY,behavior:'smooth'})});nav.appendChild(a);return a});
  document.body.appendChild(nav);
  var tick=false;
  function update(){
    tick=false;var mid=window.innerHeight*0.4,cur=0;
    items.forEach(function(i,k){if(i[1].getBoundingClientRect().top<=mid)cur=k});
    links.forEach(function(a,k){a.classList.toggle('is-active',k===cur)});
    var inReel=false;
    if(reel){var r=reel.getBoundingClientRect();inReel=r.top<window.innerHeight*0.9&&r.bottom>window.innerHeight*0.1}
    var end=(res&&res.querySelector('.explore_head'))||res;
    var shown=secs[0].getBoundingClientRect().top<=mid&&!inReel&&(!end||end.getBoundingClientRect().top>window.innerHeight*0.8);
    nav.classList.toggle('is-shown',shown);
  }
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
  window.addEventListener('resize',update);update();

  /* trimmed "What I changed" */
  var L={'Three metrics became two':'Less to read, more room to breathe.','A bigger assist banner':'The mode reads at a glance.','A takeover when you tab up':'A mode change is hard to miss.','Metrics regrouped':'Speed sits with range.','Metrics cut':'Power and calories came off.','A locked screen':'It says so before asking for a code.','Starts at 5, not 0':'Every digit is closer.','A back arrow':'Fix one digit, not all of them.','A fourth digit':'10\u00d7 more possible codes.','A wrong-code screen':'It says how to try again.','Settings in one step':'No more tabbing past every metric.','Settings keep your place':'Closing returns you where you were.','Exit at both ends':'A hold closes it from anywhere.','Delete trip, nested in settings':'A stray press can\u2019t wipe a trip.'};
  document.querySelectorAll('.change_change').forEach(function(c){var b=c.children[1];if(!b||b.children.length<2)return;var k=b.children[0].textContent.trim();if(L[k])b.children[1].textContent=L[k]});
  document.querySelectorAll('.change_detail-sub').forEach(function(e){e.style.display='none'});
  document.querySelectorAll('.change_impact-row').forEach(function(r){if(r.textContent.indexOf('[X]')>-1)r.style.display='none'});
  var intro=document.querySelector('.change_intro-copy p');if(intro)intro.textContent='Each change, before and after.';
  window.dispatchEvent(new Event('resize'));
}
if(document.readyState==='complete')setTimeout(init,100);else window.addEventListener('load',function(){setTimeout(init,100)});
})();

/* test page only: no section list, adjustable content width and text ceiling */
(function(){
  var DEF={w:1600,t:100}, KEY='marlin-fit', v={w:DEF.w,t:DEF.t};
  try{var sv=JSON.parse(localStorage.getItem(KEY));if(sv&&sv.w&&sv.t)v=sv}catch(e){}
  var BASE=16.8; /* px per 1vw at 100% text */
  function run(){
    var side='max(3.96vw, calc((100% - var(--fit-w)) / 2))';
    var css='.toc_nav{display:none!important}@media (min-width:992px){'
      +'body.toc-on .toc-sec,body .expand_section,body .nav.is-marlin,body .hero_layout,body .overview_component{padding-left:'+side+'!important;padding-right:'+side+'!important}}';
    var out=[];
    function cap(x){return x.replace(/(\d*\.?\d+)vw/g,function(m,n){return 'min('+m+', calc('+n+' * var(--fit-t)))'})}
    function walk(list,into){
      [].slice.call(list).forEach(function(r){
        if(r.media){var mt=r.media.mediaText;if(/max-width/.test(mt))return;var inner=[];walk(r.cssRules,inner);if(inner.length)into.push('@media '+mt+'{'+inner.join('')+'}');return}
        if(!r.selectorText||/hero|reel|explore|menu|toc_/.test(r.selectorText))return;
        var f=r.style.fontSize;if(!f||f.indexOf('vw')<0)return;
        into.push(r.selectorText+'{font-size:'+cap(f)+(r.style.getPropertyPriority('font-size')?'!important':'')+'}')})}
    [].slice.call(document.styleSheets).forEach(function(sh){var rs;try{rs=sh.cssRules}catch(e){return}walk(rs,out)});
    var st=document.createElement('style');st.textContent=css+'@media (min-width:992px){'+out.join('')+'}';
    document.head.appendChild(st);
    panel()}
  function panel(){
    var box=document.createElement('div');
    box.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:999;display:flex;gap:20px;align-items:center;padding:12px 18px;background:#fff;color:#1a1a1a;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.35);font:600 13px Figtree,sans-serif;white-space:nowrap';
    function slider(label,k,min,max,step){
      var l=document.createElement('label');l.style.cssText='display:flex;gap:8px;align-items:center;margin:0';
      var n=document.createElement('span');n.textContent=label;
      var r=document.createElement('input');r.type='range';r.min=min;r.max=max;r.step=step;r.value=v[k];r.style.width='180px';
      var o=document.createElement('output');o.style.minWidth='52px';
      r.oninput=function(){v[k]=+r.value;apply()};
      l.appendChild(n);l.appendChild(r);l.appendChild(o);box.appendChild(l);
      return function(){r.value=v[k];o.textContent=v[k]+(k==='w'?'px':'%')}}
    var a=slider('Content width','w',1200,1900,20), b=slider('Text size','t',80,120,1);
    var m=document.createElement('span');m.style.opacity='.6';box.appendChild(m);
    var reset=document.createElement('button');reset.type='button';reset.textContent='Reset';
    reset.style.cssText='border:0;border-radius:6px;padding:8px 12px;font:inherit;cursor:pointer;background:#1a1a1a;color:#fff';
    reset.onclick=function(){v={w:DEF.w,t:DEF.t};apply()};box.appendChild(reset);
    function apply(){
      var r=document.documentElement;
      r.style.setProperty('--fit-w',v.w+'px');r.style.setProperty('--fit-t',(BASE*v.t/100).toFixed(2)+'px');
      a();b();
      m.textContent='sides '+Math.round(Math.max(r.clientWidth*.0396,(r.clientWidth-v.w)/2))+'px';
      try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
    window.addEventListener('resize',apply);
    document.body.appendChild(box);apply();window.dispatchEvent(new Event('resize'))}
  if(document.readyState==='complete')setTimeout(run,200);else window.addEventListener('load',function(){setTimeout(run,200)});
})();
