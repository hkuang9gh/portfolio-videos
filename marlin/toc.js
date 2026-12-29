/* Marlin+ case study: side navigation after the before/after, content from 18vw */
function mpGo(f){if(document.readyState==='complete')setTimeout(f,0);else document.addEventListener('DOMContentLoaded',function(){f()})}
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
  secs.forEach(function(e){e.style.borderTop='0'});
  document.body.classList.add('toc-on');
  function find(sel,text){return secs.filter(function(e){return (e.matches(sel)||e.querySelector(sel))&&(!text||e.textContent.indexOf(text)>-1)})[0]}
  var items=[['Overview',find('.whitelabel_section','Overview')],['Problem',find('.challenge_constraints','The problem')],['Key solutions',reel],['Research',find('.whitelabel_section','ways in')],['Pivot',find('.whitelabel_section','vendor meeting')],['Constraints',find('.constraints_section')],['Two directions',find('.whitelabel_section','Two directions')],['What I changed',find('.change_section')],['System',find('.system_section')],['Reflection',find('.problem_section','Reflection')]].filter(function(i){return i[1]});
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

  window.dispatchEvent(new Event('resize'));
}
mpGo(init);
})();

/* no section list; content stops at 1620px wide, type stops at 111% of 16.8px per vw */
(function(){
  var side='max(3.96vw, calc((100% - 1620px) / 2))';
  var st=document.createElement('style');
  st.textContent=':root{--fit-t:18.65px}.toc_nav{display:none!important}@media (min-width:992px){'
    +'body.toc-on .toc-sec,body .expand_section,body .nav.is-marlin,body .hero_layout,body .overview_component{padding-left:'+side+'!important;padding-right:'+side+'!important}}';
  document.head.appendChild(st);
  function run(){
    var out=[];
    function cap(x){return x.replace(/(\d*\.?\d+)vw/g,function(m,n){return 'min('+m+', calc('+n+' * var(--fit-t)))'})}
    function walk(list,into){
      [].slice.call(list).forEach(function(r){
        if(r.media){var mt=r.media.mediaText;if(/max-width/.test(mt))return;var inner=[];walk(r.cssRules,inner);if(inner.length)into.push('@media '+mt+'{'+inner.join('')+'}');return}
        if(!r.selectorText||/hero|reel|explore|menu|toc_/.test(r.selectorText))return;
        var f=r.style.fontSize;if(!f||f.indexOf('vw')<0)return;
        into.push(r.selectorText+'{font-size:'+cap(f)+(r.style.getPropertyPriority('font-size')?'!important':'')+'}')})}
    [].slice.call(document.styleSheets).forEach(function(sh){var rs;try{rs=sh.cssRules}catch(e){return}walk(rs,out)});
    var f=document.createElement('style');f.textContent='@media (min-width:992px){'+out.join('')+'}';
    document.head.appendChild(f);window.dispatchEvent(new Event('resize'))}
  mpGo(run);
})();
/* smaller whitelabel screens in a shorter box; final-designs reel text on the page grid */
(function(){
  var side='max(3.96vw, calc((100% - 1620px) / 2))';
  var st=document.createElement('style');
  st.textContent='@media (min-width:992px){'
  +'.whitelabel_stage .whitelabel_item.is-ride{width:54%!important}'
  +'.whitelabel_stage .whitelabel_screen-row{width:75%!important}'
  +'.reel_step{padding-right:calc('+side+' + (100% - 2 * '+side+') * .04)!important;padding-left:calc('+side+' + (100% - 2 * '+side+') * .64)!important}'
  +'.reel_device{width:90%!important;left:calc('+side+' + (100% - 2 * '+side+') * .3 - .497 * 90%)!important}'
  +'.reel_step-title{font-size:min(3vw, calc(3 * var(--fit-t)))!important}'
  +'.reel_step-text{font-size:min(1.1vw, calc(1.1 * var(--fit-t)))!important}'
  +'.reel_step-num{font-size:min(.85vw, calc(.85 * var(--fit-t)))!important}'
  +'}';
  document.head.appendChild(st);
})();
/* vertical rhythm matched to the Loop page: one gap (6 type units, ~112px) */
(function(){
  var G='min(6vw, calc(6 * var(--fit-t)))';
  var s='body.toc-on .toc-sec.toc-sec.toc-sec';
  var st=document.createElement('style');
  st.textContent='@media (min-width:992px){'
  +s+':not(.results_section){padding-top:'+G+'!important;padding-bottom:0!important}'
  +s+'.change_section{padding-bottom:'+G+'!important}'
  +s+' .whitelabel_inner,'+s+' .system_inner{row-gap:'+G+'!important}'
  +s+' .change_group{margin-top:0!important;margin-bottom:0!important;padding-top:calc('+G+' * .6)!important;padding-bottom:calc('+G+' * .6)!important}'
  +s+' .change_intro{margin-bottom:calc('+G+' * .6)!important}'
  +s+' .change_group:last-child{padding-bottom:0!important}'
  +'.constraints_section .constraints_copy{row-gap:min(1.8vw, calc(1.8 * var(--fit-t)))!important}'
  +'}';
  document.head.appendChild(st);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},800);
})();
/* neutral-lift cards, and body text at 18px at 1920; headings keep their own sizes */
(function(){
  function sel(list){return list.split(',').map(function(c){return 'html body.toc-on '+c.trim()}).join(',')}
  var st=document.createElement('style');
  st.textContent=sel('.constraints_item.constraints_item, .directions_block, .callout_card, .objectives_row')
    +'{background-color:#232323!important;background-image:none!important}'
    +sel('.media_ph, .whitelabel_stage, .proposal_media, .system_viewer-media')
    +'{color:#888!important}'
    +sel('.overview-grid_item, .media_ph, .whitelabel_stage, .proposal_media, .system_viewer-media')+'{background-color:#242a33!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)!important;background-image:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/><feColorMatrix values=\'0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .04 0\'/></filter><rect width=\'160\' height=\'160\' filter=\'url(%23n)\'/></svg>"),linear-gradient(180deg,#505b6b 0%,#242a33 100%)!important}'
    +sel('.whitelabel_stage')+'{padding:24px!important;justify-content:center!important;align-items:center!important}'
    +'@media (min-width:992px){'
    +sel('.whitelabel_body, .overview_group-title, .overview_group-text, .reel_step-text.reel_step-text, .problem_section p, .objectives_section p, .rs-b p')
    +'{font-size:clamp(15px,.9375vw,18px)!important}'
    +'}';
  document.head.appendChild(st);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},900);
})();
/* shorter lines: cap running text at about 70-75 characters */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:992px){html body.toc-on .whitelabel_body.whitelabel_body,html body.toc-on .change_intro-copy p,html body.toc-on .rs-b p,html body.toc-on .objectives_section p{max-width:36em!important}}';
  document.head.appendChild(st);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},1000);
})();
/* overview matches Research: headline, then title left and text right */
(function(){
  var st=document.createElement('style');
  st.textContent='html body.toc-on .toc-sec.challenge_constraints.challenge_constraints.challenge_constraints.challenge_constraints.challenge_constraints{padding-top:clamp(28px,2.5vw,48px)!important}'
    +'@media (min-width:768px){body .expand_section+.whitelabel_section .whitelabel_row p{grid-column:2!important;margin:0!important}body .expand_section+.whitelabel_section .whitelabel_row{row-gap:1.2em!important}html body .challenge_constraints .challenge_constraints-grid.challenge_constraints-grid{column-gap:2vw!important}}'
    +'@media (min-width:992px){html body.toc-on .challenge_constraints .challenge_constraints-title{font-size:clamp(19px,1.15vw,22px)!important}html body.toc-on .challenge_constraints .challenge_constraints-text{font-size:clamp(15px,.9375vw,18px)!important}}';
  document.head.appendChild(st);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},1100);
})();
/* title-and-text rows use the same 40/60 split as the media blocks (.whitelabel_split) */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:768px){html body .whitelabel_row:not(.is-half),html body .change_layout,html body .problem_layout.is-split:not(.is-half),html body .results_layout{display:grid!important;grid-template-columns:minmax(0,2fr) minmax(0,3fr)!important;column-gap:48px!important}}';
  document.head.appendChild(st);
})();
/* right-column text runs to the right margin */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:768px){html body .whitelabel_row .whitelabel_body,html body .whitelabel_row p,html body .change_layout>div:not(:first-child) p,html body .problem_layout.is-split>*:not(:first-child),html body .problem_layout.is-split>*:not(:first-child) p{max-width:none!important}}';
  document.head.appendChild(st);
})();
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:768px){html body.toc-on .whitelabel_row .whitelabel_body.whitelabel_body{max-width:none!important}}';
  document.head.appendChild(st);
})();
/* text sits closer to the picture it introduces; section spacing is unchanged */
(function(){
  var st=document.createElement('style');
  var p='html body.toc-on .whitelabel_inner>.whitelabel_row+';
  st.textContent='@media (min-width:992px){'+p+'.constraints_stage,'+p+'.whitelabel_figure{margin-top:calc(clamp(40px,2.5vw,48px) - min(6vw, calc(6 * var(--fit-t))))!important}}';
  document.head.appendChild(st);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},1200);
})();
/* two directions: mode tabbing loops, smaller, with leader-line callouts */
(function(){
  var base='https://cdn.jsdelivr.net/gh/hkuang9gh/portfolio-videos@090cea39a39fa1e9e2277ea4c3efbd988f6f0944/marlin/';
  var files={'direction-a-edge-v1':['direction-edge-modes',0],'direction-b-frame-v1':['direction-frame-modes',-5]};
  /* numbered callouts: [pill x, y, dot x] in viewBox units, one key per card */
  var marks=[[160,117,244],[160,193,242],[160,261,242]];
  var keys=['20px minimum text','Shortest value: 0 W','Longest label and value'];
  var st=document.createElement('style');
  st.textContent='.directions figure.has-annot>img{display:none!important}.dir-annot{position:relative;width:100%;font-family:Figtree,sans-serif}.dir-annot video{display:block;width:100%;height:auto}.dir-annot svg{display:none}.dir-key{display:none}@media (min-width:992px){.dir-annot{aspect-ratio:634/320}.dir-annot video{position:absolute;left:18.454%;top:16.875%;width:63.09%}.dir-annot svg{display:block;position:absolute;inset:0;width:100%;height:100%;font-size:13.5px;font-weight:700}.dir-key{display:block;position:absolute;left:16px;bottom:6px;z-index:2;margin:0;padding:0;list-style:none;font:500 clamp(15px,.9375vw,18px)/1.2 Figtree,sans-serif;color:#d6d6d6}.dir-key li{display:flex;align-items:center;gap:10px;margin:0 0 10px}.dir-key b{display:flex;align-items:center;justify-content:center;width:32px;height:23px;border-radius:12px;background:#ff2d55;color:#fff;font-size:13px;font-weight:700}}@media (min-width:992px) and (max-width:1399px){.dir-key{position:relative!important;left:auto!important;bottom:auto!important;margin-top:6px!important}}.directions figure.has-annot{position:relative}.directions figure.has-annot>figcaption{display:none!important}.dir-tag{position:absolute;top:16px;left:16px;z-index:2;padding:7px 14px;border-radius:999px;background:#111;color:#fff;font:700 clamp(12px,.825vw,16px)/1 Figtree,sans-serif;letter-spacing:.048em;text-transform:uppercase}';
  document.head.appendChild(st);
  /* the two loops start on the same frame and stay locked together */
  var vids=[];
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;v.dataset.on=e.isIntersecting?'1':'';if(e.isIntersecting&&v.preload!=='auto'){v.preload='auto';v.load()}else if(!e.isIntersecting)v.pause()})},{rootMargin:'200px'});
  setInterval(function(){
    var on=vids.filter(function(v){return v.dataset.on});if(!on.length)return;
    if(on.some(function(v){return v.paused})){
      if(on.some(function(v){return v.readyState<3})){on.forEach(function(v){v.pause()});return}
      on.forEach(function(v){v.currentTime=0});
      on.forEach(function(v){var p=v.play();if(p)p.catch(function(){})});return;
    }
    var a=on[0];on.slice(1).forEach(function(v){var d=Math.abs(a.currentTime-v.currentTime);if(d>0.06&&d<a.duration-0.3)v.currentTime=a.currentTime});
  },200);
  document.querySelectorAll('.directions figure').forEach(function(f){
    var img=f.querySelector('img');if(!img)return;
    var key=Object.keys(files).filter(function(k){return img.src.indexOf(k)>-1})[0];if(!key)return;
    var name=files[key][0],d=files[key][1],h='';
    marks.forEach(function(m,i){var x=m[0],y=m[1],to=m[2]+d,from=to>x?x+14:x-14;h+='<path d="M'+from+' '+y+'H'+to+'" stroke="#ff2d55" fill="none"/><circle cx="'+to+'" cy="'+y+'" r="3" fill="#ff2d55"/><rect x="'+(x-14)+'" y="'+(y-10)+'" width="28" height="20" rx="10" fill="#ff2d55"/><text x="'+x+'" y="'+(y+4.5)+'" text-anchor="middle" fill="#fff">'+(i+1)+'</text>'});
    var w=document.createElement('div');w.className='dir-annot';
    var v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='none';v.poster=base+name+'.jpg';v.src=base+name+'.mp4';
    v.setAttribute('aria-label',img.alt+'. Cycles through ECO, MID, HIGH and OFF. Callouts: 20px minimum text, shortest value 0 W, longest label and value Calories 9999 kcal.');
    var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','113 40 634 320');s.setAttribute('aria-hidden','true');s.innerHTML=h;
    var t=document.createElement('div');t.className='dir-tag';t.textContent=name==='direction-edge-modes'?'Version A':'Version B';f.appendChild(t);var k=document.createElement('ol');k.className='dir-key';k.innerHTML=keys.map(function(x,i){return '<li><b>'+(i+1)+'</b>'+x+'</li>'}).join('');f.appendChild(k);w.appendChild(v);w.appendChild(s);f.insertBefore(w,img);f.classList.add('has-annot');vids.push(v);io.observe(v);
  });
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},1300);
})();
/* eyebrow sections: larger gap above */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:992px){html body .sec-rule.sec-rule{padding-top:min(6vw,calc(6 * var(--fit-t)))!important}}';
  document.head.appendChild(st);
  document.querySelectorAll('.section_eyebrow').forEach(function(e){e.parentElement.classList.add('sec-rule')});
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},1400);
})();
/* overview picture grid: shorter, and close to the text that introduces it */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:768px){html body .challenge_constraints .overview-grid_component{aspect-ratio:16/6.5}}@media (min-width:992px){html body.toc-on .challenge_constraints.challenge_constraints{padding-top:0!important}html body .challenge_constraints .overview-grid_component{margin-top:0}}';
  document.head.appendChild(st);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},1500);
})();
/* eyebrows: more air above the headline, and lined up with the headline's first letter */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:992px){html body .section_eyebrow.section_eyebrow{position:relative;font-size:clamp(12px,.73vw,14px)!important;padding-left:4px!important}html body .whitelabel_inner>.section_eyebrow.section_eyebrow,html body .system_inner>.section_eyebrow.section_eyebrow{top:-8px}}';
  document.head.appendChild(st);
})();
/* challenge box and constraint cards under the overview pictures */
(function(){
  var st=document.createElement('style');
  st.textContent='html body .challenge_constraints .challenge-box+.challenge_constraints-grid{margin-top:clamp(16px,1.5vw,28px)}@media (min-width:992px){html body .challenge_constraints .challenge-box{margin-top:clamp(48px,4vw,72px)}html body .challenge_constraints .challenge-box .challenge-box_text{font-size:clamp(28px,2.275vw,44px)!important;max-width:min(67.45vw,1295px)!important}html body .challenge-box{border-radius:clamp(20px,1.98vw,38px)!important}html body .challenge-box .challenge-box_icon{width:clamp(48px,3.6vw,69px)!important;height:clamp(48px,3.6vw,69px)!important;font-size:clamp(22px,1.575vw,30px)!important;margin-bottom:clamp(16px,1.19vw,23px)!important}html body .challenge-box .challenge-box_label{font-size:clamp(12px,.744vw,14px)!important;margin-bottom:clamp(28px,2.38vw,46px)!important}}html body .challenge-box .challenge-box_text{font-family:Figtree,sans-serif!important}';
  document.head.appendChild(st);
})();
/* original constraints section: heading left, rows on the page's right-hand column */
(function(){
  var st=document.createElement('style');
  st.textContent='html body .challenge_constraints .shaped-split,html body .challenge_constraints .shaped-split *{font-family:Figtree,sans-serif!important}@media (min-width:992px){html body .challenge_constraints .shaped-split{margin-top:clamp(64px,5vw,96px)}html body .challenge_constraints .shaped-split_heading{font-size:clamp(26px,1.8vw,36px)!important}html body .challenge_constraints .shaped-split_intro{font-size:clamp(15px,.9375vw,18px)!important}html body .challenge_constraints .shaped-split_text{font-size:clamp(15px,.9vw,17px)!important}}';
  document.head.appendChild(st);
})();
/* one type scale: section subheads and body text copy the Overview's */
(function(){
  var title='.shaped-split_heading';
  var body='.system_intro-body,.proposal_body,.change_intro-body,.shaped-split_intro,.shaped-split_text';
  function copy(from,to){
    var r=document.querySelector(from);if(!r)return;var c=getComputedStyle(r);
    document.querySelectorAll(to).forEach(function(e){
      e.style.setProperty('font-size',c.fontSize,'important');
      e.style.setProperty('line-height',c.lineHeight,'important');
      e.style.setProperty('font-weight',c.fontWeight,'important');
    });
  }
  function sync(){copy('.whitelabel_title',title);copy('.whitelabel_body',body)}
  var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(sync,150)});
  [0,800,2000,4000].forEach(function(ms){setTimeout(sync,ms)});
})();

/* one header-to-content gap for every section (desktop) */
(function(){
  var pairs=['.whitelabel_row+.whitelabel_figure','.whitelabel_row+.constraints_stage','.whitelabel_heading+.whitelabel_row','.change_title+.change_intro','.change_intro+.change_group','.explore_head+.explore_grid'];
  function set(el,gap,target){
    var mt=parseFloat(getComputedStyle(el).marginTop)||0;
    if(Math.abs(target-gap)>1)el.style.setProperty('margin-top',(mt+target-gap)+'px','important');
  }
  function run(){
    var on=window.innerWidth>=992,target=Math.max(56,Math.min(80,window.innerWidth*0.042));
    pairs.forEach(function(sel){document.querySelectorAll(sel).forEach(function(b){
      b.style.removeProperty('margin-top');var a=b.previousElementSibling;if(a)a.style.removeProperty('margin-bottom');
      if(on&&a)a.style.setProperty('margin-bottom','0px','important');
      if(on&&a&&b.offsetHeight)set(b,b.offsetTop-a.offsetTop-a.offsetHeight,target);
    })});
    var g=document.querySelector('.challenge_constraints .overview-grid_component'),sec=g&&g.closest('.challenge_constraints'),prev=sec&&sec.previousElementSibling;
    if(!prev)return;
    g.style.removeProperty('margin-top');
    if(!on)return;
    var bottom=0;prev.querySelectorAll('p').forEach(function(p){if(p.offsetHeight)bottom=Math.max(bottom,p.getBoundingClientRect().bottom)});
    if(bottom)set(g,g.getBoundingClientRect().top-bottom,target);
  }
  var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(run,150)});
  [0,300,900,2100,4200].forEach(function(ms){setTimeout(run,ms)});
})();

/* research rows start closed */
(function(){
  function shut(){[].forEach.call(document.querySelectorAll('details.rs-row[open]'),function(d){d.open=false});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',shut);else shut();
})();

/* chosen direction: chip-to-image gap matches the visible heading-to-text gap */
(function(){
  function fit(){
    var sec=document.querySelector('.proposal_section');if(!sec)return;
    var b=[].filter.call(sec.querySelectorAll('button'),function(x){return x.textContent.trim()==='Ride'})[0];
    if(b)b.parentElement.style.marginBottom=window.innerWidth>=992?'clamp(20px,1.67vw,32px)':'';
  }
  fit();[300,900,2100].forEach(function(t){setTimeout(fit,t)});window.addEventListener('resize',fit);
})();

/* side-by-side heading + text: align the tops of the capitals */
(function(){
  function cap(e){var s=getComputedStyle(e),f=parseFloat(s.fontSize),l=parseFloat(s.lineHeight)||f*1.2;return l/2-0.35*f;}
  function fit(){
    var ps=[].slice.call(document.querySelectorAll('p'));
    ps.forEach(function(p){if(p.dataset.cap){p.style.top='';p.style.position='';delete p.dataset.cap;}});
    if(window.innerWidth<992)return;
    [].forEach.call(document.querySelectorAll('h3'),function(h){
      var a=h.getBoundingClientRect();if(!a.width)return;
      ps.forEach(function(p){
        var b=p.getBoundingClientRect();
        if(!b.width||Math.abs(b.top-a.top)>6||b.left-a.left<400)return;
        var d=cap(h)-cap(p);
        [].forEach.call(p.parentElement.children,function(q){if(q.tagName==='P'){q.style.position='relative';q.style.top=d+'px';q.dataset.cap=1;}});
      });
    });
  }
  [0,1200,2600,4600].forEach(function(t){setTimeout(fit,t)});window.addEventListener('resize',fit);
})();

/* Final Designs: text block centred in the right 40% of the width inside the page margins */
(function(){
  function fit(){
    [].forEach.call(document.querySelectorAll('.reel_step'),function(s){
      if(window.innerWidth<992){s.style.removeProperty('padding-left');s.style.removeProperty('padding-right');return;}
      var w=s.clientWidth,m=Math.max(window.innerWidth*0.0396,w/2-810),col=(w-2*m)*0.4,t=Math.min(480,col),side=(col-t)/2;
      s.style.setProperty('padding-left',(w-m-col+side)+'px','important');
      s.style.setProperty('padding-right',(m+side)+'px','important');
    });
  }
  fit();[300,900,2100].forEach(function(t){setTimeout(fit,t)});window.addEventListener('resize',fit);
})();

/* Findings cards: type option B, symbols as placeholders */
(function(){
  function run(){
    var s=[].slice.call(document.querySelectorAll('.objectives_section.is-cards')).filter(function(x){return x.textContent.indexOf('Keep it simple.')>-1})[0];
    if(!s||s.querySelector('.fx-b'))return;
    var rows=[].slice.call(s.querySelectorAll('.objectives_row.is-card'));
    rows.forEach(function(r){r.classList.add('fx-b')});
    var css=document.createElement('style');
    var B='.objectives_section .objectives_row.fx-b';
    css.textContent=
      B+'{padding:clamp(22px,1.67vw,32px)!important;justify-content:space-between!important;gap:40px!important;box-sizing:border-box}'+
      '.fx-b .results_stat{width:56px!important;height:56px!important;border:1px dashed #6a6a6a;border-radius:10px;flex:none;overflow:hidden;font-size:0!important;color:transparent!important;margin:0!important}'+
      '.fx-b .results_stat>*{display:none!important}'+
      B+' .results_card-body{gap:16px!important}'+
      B+' .results_card-title{font-size:clamp(26px,2.14vw,41px)!important;line-height:1.1!important;letter-spacing:-.01em!important;font-weight:600!important;margin:0!important}'+
      B+' .results_card-text{font-size:clamp(15px,.93vw,17.86px)!important;line-height:1.55!important;font-weight:400!important;color:#d4d4d4!important;margin:0!important}'+
      '@media(min-width:992px){'+B+'{min-height:0;aspect-ratio:14/9}}';
    document.head.appendChild(css);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* Screen spec in the Device box: device frame, side measurements, diagonal */
(function(){
  var IMG='https://cdn.prod.website-files.com/67f86f34e604cb9d6a43f51d/6b1ed6b55ec377dd31f366e2_display-frame-4x.png';
  function t(x,y,s,size,fill,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" fill="'+(fill||'#fff')+'" style="font-family:Figtree,sans-serif;font-size:'+size+'px;font-weight:500">'+s+'</text>'}
  function p(d,c,w,x){return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" '+(x||'')+'/>'}
  function run(){
    var label=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return !e.children.length&&e.textContent.trim()==='Device'})[0];
    if(!label)return;
    var box=label.parentElement;
    var s='<image href="'+IMG+'" x="473.7" y="9.7" width="908.4" height="908.4"/><rect x="699.5" y="431.5" width="511" height="272.5" fill="#030303"/>';
    /* straightens the notched edge at the top of the device render */
    s+='<image href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAACBCAYAAADT9doJAAAFBklEQVR4XtVbXW7bOBAeypLWcu0YcBEnSPuQG+xDkNe9yJ6jQHuGXmMP0Gv0BkZe8r5BjCAOkiyciIvhaowRQ0rkyGHXH2BYP7SGM9/8UZLV5eUlaK0BoZSCuq4hyzIoyxLOzs7M9u3trTlP4/h42kbg2Lu7O1itVq3jHOri4gIFFVrrHAAKpVRe13WRZVlelmVxenqa53kO6/XaXKRPKE76/v7+/urq6u+Xl5eWMKMUCgSASilVaa2rZntS13WVZVlVlmUl1PSP1Wr1jVsAgVohUEMUeqS1xs8Mt+u6Ptput7ObmxtYLpcwn8+NyVALvBB92xdFWmaz2dfz8/Of19fXP7iaJBC/UcMjAFjQRyn1sa7rxfPzMzw8PMB0OoWqqgD3+4B8zufzvxaLxRTpIOw0BIAJAKBmC631CQCcKKWWdV2fvL6+wmazMQInkwk8PT290ZKcjnM8Ho8/HB8ff1mv1993ApsBRkMAMBo2Aj9prT8BwGc00Xa7hcfHR6NhURRm33Yg27SGq6L4czqdfscJtzgkgVrrjwCwBAAUdt58zMVQCBcYgjzPfx+Px79tNpt/TOi4foTOYAMFoqZkOv7dBbzWaDRCJQycAt8TSQQqpUYiDV1OEYidQPJSJ2cclNZIKPJJgY/omcyIzicxKQDTkHskpSsCnXMdtz3Z5dnkyVgQ6JpvTMovzs1kVwp7Ej6TNsdlTmNrHgLU3OulPFW5NLIdx953wdZwZ1ueOVz80LFmxq3xXV7ajN/JSe6lUQJ5LxMDUabxeWEfGiqGZRpXM9UTFrvwE5lUgHRx2Hh/nEApfwxxAgkSwf//OHRVAV9l4NmKQxSHXemrD2KBA5Aul3aWpy7w7NLFoQeysJDicDiUBL6d2oL6Ut5K+FZMdsNFaHrXtH2pmEOpSdnSPq4eSiHWkPMSCVkc8uAPhd3TRLUYVgUIlWnWFpSdxAIjITOppERRq384Gko8dRCHwuCXcyjEAXEoXEGljcPBuVQAGYcha/q9NVF2OPg6N0/YpOWwdSfKMyNnj4Jj8R5bV4/TZVL8XVC18JkvAuFO47NA5CTkawvfBHoQruGekDZ5Y6YRF2BpLiVLBXnpHiDTUOgwrcCP1lAoVKbhgL40rZfiYmawl0YiuYZpOeTlKYmXDmqEhejmUBhrXZBzKMylyb1UFodSUw9qhIVC5RxK1oeD4lAIGYcIiUmVUphgzG2P6EwjBTmOWGBkX7rjMVqgxKQIevDsFSjQoA8m20RrKAG/sx8tUJhLZRy6+As1fS+H7wAZhy4tQ0Bx6F0Bu7KKfVOB3+Hvm4jW/93Zj3YaDi6kj0sxh32a2GBeLeNwAIzA1vs0HL4no/QuBr6Zx9/L6AKOy7LMFOFoDmNN2uRRo1yy1NYI/UUcdpnIPue6E8XjteeuVnwcxsSdA+k43Et5EiCt0/yKJiqOQ14ZJBisYQz4M8To1BYCTx4Odxp+gQFNVByHQ3E4HErKk7haHEwuFWvIS5EA4WExFIOqBaGvD91bPUzqpQORjkPupa2XkrkXNq8WtZTiixnikI5xcLPjdjPWyAp6fkgTsR2FXSx4su9SnrrwZm3By09fKrM15vvc5A2H5tgbDl0/Ij595wiuydoLnuDO23YOvu/qd2zHofHpOQxdW9AM8Sk3/YPP1szWipuafu9ckJK7u5yGcxLrNCYO6b9MNuh5PYFrRRPx/W/GThp81fUvOMVQJpwad9cAAAAASUVORK5CYII=" x="1243.34" y="111.29" width="25.44" height="117.21" preserveAspectRatio="none"/>';
    /* width, under the device */
    s+=p('M700 712V822M1209 712V822','#6a6a6a',1.5,'stroke-dasharray="4 5"')+p('M700 808H885M1024 808H1209M700 796v24M1209 796v24','#9a9a9a',2)+t(954,806,'320 px',24)+t(954,836,'44.9 mm',20,'#9a9a9a');
    /* height, right of the device */
    s+=p('M1216 432H1346M1216 705H1346','#6a6a6a',1.5,'stroke-dasharray="4 5"')+p('M1332 432V528M1332 612V705M1320 432h24M1320 705h24','#9a9a9a',2)+t(1332,567,'170 px',24)+t(1332,597,'23.8 mm',20,'#9a9a9a');
    /* diagonal and size */
    s+=p('M700 705L885 606M1024 531L1209 432','#fff',2)+t(954,576,'2.0\u2033',44)+t(954,604,'181 ppi',20,'#9a9a9a');
    box.innerHTML='<svg viewBox="459.5 167.75 990 800" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Display: 2.0 inch diagonal, 320 by 170 pixels, 44.9 by 23.8 millimetres, 181 ppi" style="position:absolute;left:3%;top:0;width:94%;height:100%;display:block">'+s+'</svg>';
    box.style.overflow='hidden';if(getComputedStyle(box).position==='static')box.style.position='relative';
  }
  mpGo(run);
})();

/* Remote render in the Remote box */
(function(){
  var IMG='https://fastly.jsdelivr.net/gh/hkuang9gh/portfolio-videos@5f90dc554740848fcdca2f7b96614a61b5e1dd57/marlin/remote-k31-v14.webp';
  function run(){
    var n=Array.prototype.find.call(document.querySelectorAll('div,p,span'),function(e){return !e.children.length&&e.textContent.trim()==='Remote';});
    if(!n)return;
    var box=n.closest('.overview-grid_item')||n.parentElement;
    if(getComputedStyle(box).position==='static')box.style.position='relative';
    box.style.overflow='hidden';
    box.innerHTML='<img src="'+IMG+'" alt="Handlebar remote with plus, power and minus buttons" style="position:absolute;left:8%;top:15%;width:84%;height:70%;max-width:none;object-fit:contain">';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

// Cover the sub-pixel seam above "Final Designs" (the video behind showed through as a thin line).
(function(){var st=document.createElement('style');document.head.appendChild(st);
  // seam cover takes the colour of the section above, so it never shows as a dark bar
  function paint(){var t=document.querySelector('.reel_track');if(!t)return;var p=t.previousElementSibling,c='';
    while(p&&(!c||c==='rgba(0, 0, 0, 0)'||c==='transparent')){c=getComputedStyle(p).backgroundColor;p=p.previousElementSibling}
    if(!c||c==='rgba(0, 0, 0, 0)')c='#1a1a1a';
    var css='html body .reel_track{box-shadow:0 -2px 0 0 '+c+',inset 0 3px 0 0 '+c+'}';if(st.textContent!==css)st.textContent=css}
  var raf=0;function tick(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;paint()})}
  paint();addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);addEventListener('load',paint);setInterval(paint,120)})();


/* reveal the page only once the overrides above have been applied, so nothing repaints in front of the reader */
mpGo(function(){
  var f=document.fonts&&document.fonts.ready;
  Promise.race([f||Promise.resolve(),new Promise(function(r){setTimeout(r,600)})]).then(function(){setTimeout(function(){document.documentElement.classList.add('mp-ready')},30)});
});

/* Impact: three compact cards in one row, sized to their content */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:768px){html body .results_section.is-marlin .results_layout{grid-template-columns:repeat(3,minmax(0,1fr))!important;column-gap:1.2vw!important}}'+
    '.results_section.is-marlin .results_card{min-height:0!important;justify-content:flex-start!important;row-gap:clamp(20px,2vw,32px);padding:clamp(20px,1.6vw,28px)!important}'+
    '.results_section.is-marlin .results_stat{font-size:clamp(36px,2.8vw,52px)!important;line-height:1!important}';
  document.head.appendChild(st);
})();

/* confirmation screen: one more before/after item in the right column, cloned from the settings item */
(function(){
  var base='https://fastly.jsdelivr.net/gh/hkuang9gh/portfolio-videos@2be1a063b7abb73a4ccd4a0e50b4f8d317d42055/marlin/';
  function add(stage,kind){
    var row=stage.querySelector('.whitelabel_screen-row');if(!row||row.querySelector('[data-confirm]'))return;
    var items=row.querySelectorAll('.whitelabel_item');var set=items[1];if(!set)return;
    var c=set.cloneNode(true);c.setAttribute('data-confirm','1');
    var l=c.querySelector('.whitelabel_label');if(l)l.textContent='Confirmation';
    var im=c.querySelector('img');if(im){im.removeAttribute('srcset');im.loading='eager';im.src=base+'screen-confirm-'+(kind=='original'?'before':'after')+'-v3.png';im.alt='Marlin+ confirmation screen, '+(kind=='original'?'before: vendor stock':'after: whitelabel')}
    row.insertBefore(c,set);
  }
  function run(){
    document.querySelectorAll('.ba_compare > .whitelabel_stage').forEach(function(s){add(s,'whitelabel')});
    document.querySelectorAll('.ba_compare-before .whitelabel_stage').forEach(function(s){add(s,'original')});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* one screen frame for every flat screen: equal padding and corner radius, neutral bezel */
(function(){
  var f='var(--mf)',c='#2c2c2f',r='calc(var(--mf) - 2px)',hl='0 0 0 1px #404044';
  var st=document.createElement('style');
  st.textContent=':root{--mf:clamp(8px,.67vw,12px)}'+
  /* two directions (the callout coordinates stay put: the frame grows outward) */
  'html body .dir-annot video{box-sizing:border-box;padding:'+f+';background:'+c+';border-radius:'+r+';box-shadow:inset 0 1px 0 rgba(255,255,255,.12),'+hl+'}'+
  '@media (min-width:992px){html body .dir-annot video{left:calc(18.454% - '+f+');top:calc(16.875% - '+f+');width:calc(63.09% + 2 * '+f+')}html body .directions figure.has-annot{border-radius:'+f+'!important}}'+
  /* constraint cards */
  'html body .constraints_item{border-radius:'+f+'!important;padding:clamp(14px,1.28vw,25px) clamp(18px,1.67vw,32px) clamp(18px,1.67vw,32px)!important}'+'html body .constraints_item .constraints_item-body{margin-bottom:clamp(14px,1.3vw,25px)!important}'+
  'html body .constraints_item .cs-wl,html body .constraints_item svg.cs-screen{box-sizing:border-box;border:'+f+' solid '+c+'!important;border-radius:'+r+'!important;box-shadow:'+hl+';background-color:#111;background-clip:padding-box}'+
  'html body .constraints_item .cs-wl svg.cs-screen{border:0!important;border-radius:0!important;background:transparent}'+
  'html body .whitelabel_stage .whitelabel_screen{border:'+f+' solid '+c+'!important;border-radius:'+r+'!important;box-shadow:'+hl+'}';
  /* whitelabel before/after: title and copy in the 40/60 row, slider full width under it */
  var S='html body .whitelabel_split:has(.ba_compare)',T=S+' .whitelabel_stage';
  st.textContent+='@media (min-width:768px){'+
  S+'.whitelabel_split.whitelabel_split{grid-template-columns:minmax(0,2fr) minmax(0,3fr)!important;column-gap:48px!important;row-gap:clamp(48px,3.6vw,68px)!important;align-items:first baseline!important}'+
  S+' .whitelabel_split-text{display:contents!important}'+
  S+' .whitelabel_title{grid-column:1;grid-row:1;margin:0!important}'+
  S+' .whitelabel_copy{grid-column:2;grid-row:1;margin:0!important}'+
  'html body.toc-on .whitelabel_split:has(.ba_compare) .whitelabel_body.whitelabel_body,html body.toc-on .whitelabel_split:has(.ba_compare) .whitelabel_copy{max-width:none!important;width:100%!important}'+
  S+' .whitelabel_split-media{grid-column:1/-1;grid-row:2;min-width:0}'+
  S+' .whitelabel_figure,'+S+' .ba_compare{width:100%!important;height:auto!important}'+
  T+'.whitelabel_stage{display:grid!important;grid-template-columns:minmax(0,26fr) minmax(0,40fr) minmax(0,26fr)!important;grid-template-rows:auto auto!important;column-gap:clamp(40px,3.6vw,68px)!important;row-gap:clamp(36px,3.2vw,60px)!important;align-items:center!important;justify-items:stretch!important;height:auto!important;min-height:0!important;padding:clamp(64px,4.6vw,88px) clamp(24px,3vw,56px)!important}'+
  T+' .whitelabel_screen-row{display:contents!important}'+
  T+' .whitelabel_label{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}'+
  T+' .whitelabel_item.whitelabel_item.whitelabel_item{width:100%!important;flex:none!important;margin:0!important}'+
  T+' .whitelabel_item.is-ride{grid-column:2!important;grid-row:1/3!important}'+
  T+' .whitelabel_screen-row .whitelabel_item:nth-child(1){grid-column:1!important;grid-row:1/3!important}'+
  T+' .whitelabel_screen-row .whitelabel_item:nth-child(2){grid-column:3!important;grid-row:1!important}'+
  T+' .whitelabel_screen-row .whitelabel_item:nth-child(3){grid-column:3!important;grid-row:2!important}'+
  '}'+
  /* the frame grows outward, so the screen inside keeps its full 320x170 shape */
  T+' .whitelabel_screen.whitelabel_screen{box-sizing:content-box!important;width:calc(100% - 2 * var(--mf))!important;height:auto!important;border-width:var(--mf)!important;margin-left:0!important;margin-right:0!important}'+
  T+' .whitelabel_screen>.w-embed{width:100%!important;height:100%!important;flex:1 1 auto}';
  document.head.appendChild(st);
})();

/* "What I changed" intro runs to the right page margin like the other right-hand columns */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:768px){html body .change_intro-copy.change_intro-copy.change_intro-copy,html body .change_intro-copy.change_intro-copy .change_intro-body.change_intro-body.change_intro-body{max-width:none!important;width:100%!important}}';
  document.head.appendChild(st);
})();

/* two directions: legend centered underneath (screens use the site-wide frame) */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:992px){'+
  'html body .directions figure.has-annot .dir-key.dir-key{display:flex!important;position:static!important;flex-direction:row;flex-wrap:nowrap;justify-content:center;align-items:center;gap:0 1.3em;align-self:stretch;width:100%!important;box-sizing:border-box;margin:0!important;padding:0 12px clamp(28px,2.5vw,48px);font-size:clamp(9px,.9vw,15px)}'+
  'html body .directions figure.has-annot .dir-key li{white-space:nowrap;gap:.75em}'+
  'html body .directions figure.has-annot .dir-key b{width:2.4em;height:1.75em;border-radius:1em;font-size:.95em;flex:none}'+
  'html body .directions figure.has-annot .dir-key li{margin:0}'+
  'html body .directions figure.directions_block.has-annot.has-annot{padding-top:clamp(24px,2.5vw,48px)!important;padding-bottom:0!important}}';
  document.head.appendChild(st);
})();

/* the section above Final Designs fades to near-black as it scrolls in; its 2px #1a1a1a cover-shadow then shows as a light line, so drop it (the reel's own seam cover follows the live colour) */
(function(){var st=document.createElement('style');st.textContent='html body.toc-on .toc-sec:has(+ .reel_track){box-shadow:none!important}';document.head.appendChild(st)})();

/* constraints: no cards, a thin line over each column */
(function(){
  var st=document.createElement('style');
  st.textContent='@media (min-width:992px){html body .constraints_grid.constraints_grid{column-gap:clamp(24px,3.33vw,64px)!important}}'+
  'html body .constraints_item.constraints_item.constraints_item{background:transparent!important;border:0!important;border-top:1px solid #3a3a3d!important;border-radius:0!important;box-shadow:none!important;padding:clamp(20px,1.46vw,28px) 0 0!important}'+
  'html body .constraints_item.constraints_item .constraints_item-body{margin-bottom:clamp(24px,1.875vw,36px)!important}';
  document.head.appendChild(st);
})();

/* whitelabel before/after: a drifting carousel replaces the drag slider.
   The line is fixed; screens travel left to right, so each one enters as before, is cut by the line, and leaves as after.
   Motion: transform/opacity only, critically damped springs, wheel over the stage moves it (page does not scroll).
   Sources are read from the existing slider markup, which is then hidden. */
(function(){
  var V='--wl-before-top:#4d5158;--wl-before-bottom:#26282c;--wl-after-top:#545e6d;--wl-after-bottom:#2a3039;';
  var css=[
  'html body .ba_compare.wl-car-on{height:auto!important;aspect-ratio:auto!important;overflow:visible!important;cursor:auto!important}',
  'html body .whitelabel_split:has(.ba_compare) .ba_compare.wl-car-on>.whitelabel_stage.whitelabel_stage.whitelabel_stage,html body .whitelabel_split:has(.ba_compare) .ba_compare.wl-car-on>.ba_compare-before.ba_compare-before,html body .whitelabel_split:has(.ba_compare) .ba_compare.wl-car-on>.w-embed.w-embed{display:none!important}',
  '.wl_car-wrap{width:100%}',
  '.wl_car{'+V+'--wl-in:clamp(16px,1.5vw,24px);position:relative;isolation:isolate;width:100%;aspect-ratio:5/2;border-radius:clamp(14px,1.4vw,20px);overflow:hidden;background:var(--wl-after-bottom);touch-action:pan-y;user-select:none;-webkit-user-select:none;outline:none;cursor:grab;font-family:Figtree,sans-serif}',
  '.wl_car.wl_car-fine{cursor:none}.wl_car.wl_car-drag{cursor:grabbing}.wl_car:focus-visible{box-shadow:0 0 0 2px #f2f2f2}',
  '.wl_car-l{position:absolute;inset:0;overflow:hidden}',
  '.wl_car-l.wl_car-before{background:linear-gradient(180deg,var(--wl-before-top) 0%,var(--wl-before-bottom) 100%);clip-path:inset(0 50% 0 0)}',
  '.wl_car-l.wl_car-after{background:linear-gradient(180deg,var(--wl-after-top) 0%,var(--wl-after-bottom) 100%);clip-path:inset(0 0 0 50%)}',
  '.wl_car-item{position:absolute;left:50%;top:50%;will-change:transform,opacity}',
  '.wl_car-dev{position:relative;padding:var(--mf,12px);background:#2c2c2f;border-radius:calc(var(--mf,12px) - 2px);box-shadow:0 0 0 1px #404044}',
  '.wl_car-scr{position:relative;aspect-ratio:1280/680;background:#000;overflow:hidden}',
  '.wl_car-scr img,.wl_car-scr video{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block;object-fit:fill;pointer-events:none;-webkit-user-drag:none}',
  '.wl_car-dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;will-change:opacity}',
  '.wl_car-line{position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:#fff;z-index:20;pointer-events:none;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 12%,#000 88%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 12%,#000 88%,transparent 100%)}',
  '.wl_car-tag{position:absolute;top:var(--wl-in);z-index:21;padding:7px 14px;border-radius:999px;background:#111;color:#fff;font:700 12px/12px Figtree,sans-serif;letter-spacing:.048em;text-transform:uppercase;pointer-events:none}',
  '.wl_car-tag.wl_car-tag-l{left:var(--wl-in)}.wl_car-tag.wl_car-tag-r{right:var(--wl-in)}',
  '.wl_car-cue{position:absolute;left:0;top:0;z-index:30;pointer-events:none;opacity:0;transition:opacity .18s;will-change:transform}',
  '.wl_car-cue i{display:block;transform:translate(14px,14px);transform-origin:0 0;transition:transform .16s;padding:8px 14px;border-radius:99px;background:#f2f2f2;color:#16181d;font:600 12px Figtree,sans-serif;font-style:normal;white-space:nowrap}',
  '.wl_car.wl_car-in .wl_car-cue{opacity:1}.wl_car.wl_car-drag .wl_car-cue i{transform:translate(14px,14px) scale(.88)}',
  '.wl_car-hint{position:absolute;left:var(--wl-in);bottom:var(--wl-in);z-index:21;margin:0!important;max-width:calc(100% - 2*var(--wl-in));padding:0;background:none;color:rgba(255,255,255,.7);font:400 clamp(13px,1vw,15px)/1.4 Figtree,sans-serif;pointer-events:none}',
  '.wl_car-hint b{font-weight:600;color:#fff}',
  '@media (hover:none){.wl_car-cue{display:none}}',
  '@media (max-width:700px){.wl_car{aspect-ratio:4/3}}'
  ].join('');
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  function img(root,kw){var e=root&&root.querySelector('img[alt*="'+kw+'"]');return e?(e.currentSrc||e.src||''):''}
  function vid(root){var e=root&&root.querySelector('video');if(!e)return '';var s=e.querySelector('source');return e.currentSrc||e.src||(s&&s.src)||''}
  function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
  function smooth(t){return t*t*(3-2*t)}
  /* critically damped spring toward a target (smoothDamp): no overshoot, frame-rate independent */
  function damp(cur,tgt,v,s,dt){var w=2/s,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),d=cur-tgt,tmp=(v+w*d)*dt;return[tgt+(d+tmp)*e,(v-w*tmp)*e]}

  function build(c){
    var A=c.querySelector(':scope > .whitelabel_stage'),B=c.querySelector('.ba_compare-before');
    if(!A||!B)return false;
    /* order in time (left to right): passcode, ride, settings, confirmation; listed in reverse so position 2 is the ride screen */
    var items=[
      {n:'Confirmation screen',b:img(B,'confirmation'),a:img(A,'confirmation')},
      {n:'Settings screen',b:img(B,'settings'),a:img(A,'settings')},
      {n:'Ride screen',b:vid(B),a:vid(A),v:1},
      {n:'Passcode screen',b:img(B,'passcode'),a:img(A,'passcode')}
    ];
    for(var q=0;q<items.length;q++)if(!items[q].b||!items[q].a)return false;
    if(!B.querySelector('[data-confirm]')||!A.querySelector('[data-confirm]'))return false;

    var wrap=document.createElement('div');wrap.className='wl_car-wrap';
    wrap.innerHTML='<div class="wl_car" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Before and after screens. Drag, or use the arrow keys, to move through them.">'+
      '<div class="wl_car-l wl_car-before"></div><div class="wl_car-l wl_car-after"></div><div class="wl_car-line"></div>'+
      '<span class="wl_car-tag wl_car-tag-l">Before</span><span class="wl_car-tag wl_car-tag-r">After</span>'+
      '<div class="wl_car-cue"><i>Drag</i></div>'+
      '<p class="wl_car-hint"><b>Drag</b> to move through the screens</p></div>';
    c.appendChild(wrap);c.classList.add('wl-car-on');
    var stage=wrap.firstChild,lb=stage.children[0],la=stage.children[1],cue=stage.querySelector('.wl_car-cue');
    var N=items.length,vids=[],els=[];
    items.forEach(function(it){
      function mk(layer,src,label){
        var d=document.createElement('div');d.className='wl_car-item';
        var inner=it.v?'<video muted loop playsinline preload="auto" aria-label="'+label+it.n+'" src="'+src+'"></video>':'<img alt="'+label+it.n+'" src="'+src+'" draggable="false" decoding="async">';
        d.innerHTML='<div class="wl_car-dev"><div class="wl_car-scr">'+inner+'</div><i class="wl_car-dim"></i></div>';
        layer.appendChild(d);
        var v=d.querySelector('video');if(v){v.muted=true;vids.push(v)}
        return {el:d,dim:d.querySelector('.wl_car-dim')};
      }
      els.push([mk(lb,it.b,'Before: '),mk(la,it.a,'After: ')]);
    });

    var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    var smin=.7,W=1200,BW=430,X1=440,X2=770,warm=3,pos=2;
    function measure(){
      W=stage.clientWidth;
      if(W<700){BW=Math.round(W*.6);X1=W*.52;X2=W*.95}else{BW=Math.round(W*.36);X1=W*.366;X2=W*.64}
      els.forEach(function(p){p.forEach(function(e){e.el.style.width=BW+'px'})});
      render();
    }
    /* the first frames draw every screen at full size, so growing never upscales a small bitmap */
    function render(){
      for(var i=0;i<N;i++){
        var d=(((i-pos+N/2)%N)+N)%N-N/2,t=Math.abs(d),sg=d<0?-1:1;
        var x=sg*(t<=1?t*X1:X1+(t-1)*(X2-X1));
        var f=clamp(1-t,0,1),s=t<=1?smin+(1-smin)*smooth(f):smin-(t-1)*.08;
        var o=warm>0?.01:1,z=Math.round((1-clamp(t,0,2)/2)*100);
        var tf='translate3d(calc(-50% + '+x.toFixed(2)+'px),-50%,0) scale('+(warm>0?1:s).toFixed(4)+')';
        var dm='0';
        for(var k=0;k<2;k++){var e=els[i][k];e.el.style.transform=tf;e.el.style.opacity=o.toFixed(3);e.el.style.zIndex=z;e.el.style.visibility=(t>1.95&&!warm)?'hidden':'visible';e.dim.style.opacity=dm}
      }
    }

    /* constant drift; every other input is a critically damped spring, and the drift eases back in afterwards */
    var base=reduce?0:-.12,mom=0,ramp=1,sv=0,stm=.34,target=null,dragging=false,tp=0,last=performance.now(),running=false,onscreen=false;
    function tick(now){
      if(!onscreen){running=false;return}
      var dt=Math.min(.05,(now-last)/1000),r;last=now;
      if(dragging){r=damp(pos,tp,sv,.085,dt);pos=r[0];sv=r[1];ramp=0}
      else if(target!==null){
        r=damp(pos,target,sv,stm,dt);pos=r[0];sv=r[1];ramp=0;
        if(Math.abs(target-pos)<.002&&Math.abs(sv)<.01){pos=target;target=null;mom=sv}
      }else{
        mom*=Math.exp(-3.4*dt);ramp=Math.min(1,ramp+dt/1.7);
        var dr=base*smooth(ramp);pos+=(mom+dr)*dt;sv=mom+dr;
      }
      if(warm>0)warm--;
      render();requestAnimationFrame(tick);
    }
    function start(){if(running)return;running=true;last=performance.now();requestAnimationFrame(tick)}
    function goTo(n){stm=.34;target=n}

    var sx=0,sp=0,DG=1.8;
    stage.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&e.button!==0)return;
      dragging=true;target=null;stage.classList.add('wl_car-drag');sx=e.clientX;sp=pos;tp=pos;
      try{stage.setPointerCapture(e.pointerId)}catch(_){}
    });
    stage.addEventListener('pointermove',function(e){moveCue(e);if(!dragging)return;tp=sp-DG*(e.clientX-sx)/X1});
    function release(){if(!dragging)return;dragging=false;stage.classList.remove('wl_car-drag');mom=clamp(sv,-1.3,1.3);ramp=0}
    stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);stage.addEventListener('lostpointercapture',release);

    /* a sideways swipe over the stage moves the screens by distance; vertical scrolling stays with the page */
    stage.addEventListener('wheel',function(e){
      if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
      e.preventDefault();
      var u=e.deltaMode===1?32:1;
      var d=-e.deltaX*u*.0036;
      stm=.2;target=clamp((target!==null?target:pos)+d,pos-2,pos+2);
    },{passive:false});

    var cx=0,cy=0,tx=0,ty=0,raf=0,cl=0;
    function moveCue(e){if(e.pointerType==='touch')return;var r=stage.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;if(!raf){cl=performance.now();raf=requestAnimationFrame(pump)}}
    function pump(now){var dt=Math.min(.05,(now-cl)/1000);cl=now;var k=1-Math.exp(-22*dt);cx+=(tx-cx)*k;cy+=(ty-cy)*k;cue.style.transform='translate('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px)';raf=(Math.abs(tx-cx)+Math.abs(ty-cy)>.3)?requestAnimationFrame(pump):0}
    stage.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;stage.classList.add('wl_car-in','wl_car-fine');var r=stage.getBoundingClientRect();cx=tx=e.clientX-r.left;cy=ty=e.clientY-r.top});
    stage.addEventListener('pointerleave',function(){stage.classList.remove('wl_car-in','wl_car-fine')});

    function step(d){goTo(Math.round(target!==null?target:pos)+d)}
    stage.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){step(-1);e.preventDefault()}
      if(e.key==='ArrowLeft'){step(1);e.preventDefault()}
    });

    /* before and after are two cuts of one timeline: start them together and keep them on the same frame */
    function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){})}
    function lock(){
      var a=vids[0],b=vids[1];if(!onscreen||!a||!b)return;
      if(a.seeking||b.seeking)return;
      if(a.readyState<3||b.readyState<3){a.pause();b.pause();return}
      if(a.paused||b.paused){
        /* seek only when actually apart, then start on a later tick, once the seek has landed */
        if(Math.abs(a.currentTime-b.currentTime)>.02){a.pause();b.pause();b.currentTime=a.currentTime;return}
        play(a);play(b);return;
      }
      var d=a.currentTime-b.currentTime,n=a.duration;
      if(d>n/2)d-=n;else if(d<-n/2)d+=n;
      /* large gaps jump; small ones are closed by nudging speed, since a seek itself costs a few frames */
      if(Math.abs(d)>.3){b.currentTime=a.currentTime;return}
      b.playbackRate=Math.abs(d)<.008?1:1+Math.max(-.25,Math.min(.25,d*3));
    }
    setInterval(lock,60);
    new ResizeObserver(measure).observe(stage);measure();
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(en){
        onscreen=en[0].isIntersecting;
        if(!onscreen)vids.forEach(function(v){v.pause()});
        if(onscreen){lock();start()}
      },{threshold:.05}).observe(stage);
    }else{onscreen=true;lock();start()}
    window.__wlCar={get pos(){return pos},set pos(v){pos=v;target=null},render:render};
    return true;
  }

  function run(){
    var c=document.querySelector('.ba_compare');if(!c||c.classList.contains('wl-car-on'))return;
    var tries=0,iv=setInterval(function(){tries++;if(build(c)||tries>40)clearInterval(iv)},200);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* eyebrows: one style everywhere (Figtree, 12px, 400, +0.14em, 60% white, uppercase). Overview/Research/Pivot were Roboto, Findings was bold white */
(function(){
  var st=document.createElement('style');
  st.textContent='html body .section_eyebrow,html body .section_eyebrow *,html body .objectives_label{font-family:Figtree,sans-serif!important;font-size:12px!important;font-weight:400!important;letter-spacing:.14em!important;color:rgba(255,255,255,.6)!important;text-transform:uppercase!important;line-height:1.2!important}';
  document.head.appendChild(st);
})();

/* after Final Designs the page goes back to #1a1a1a: the reel script (page-embedded) fades the background to black from the reel on and keeps it black to the end, and it out-ranked plain section rules */
(function(){
  var st=document.createElement('style');
  st.textContent='html body .hero_section.is-marlin .reel_track ~ .toc-sec.toc-sec.toc-sec,html body .hero_section.is-marlin .reel_track ~ .toc-sec.toc-sec.toc-sec.whitelabel_section,html body .hero_section.is-marlin .reel_track ~ .toc-sec.toc-sec.toc-sec.constraints_section{background-color:#1a1a1a!important}';
  document.head.appendChild(st);
})();

/* intro problem row: both paragraphs in the right column, spaced like the Overview */
(function(){
  var st=document.createElement('style');
  st.textContent='html body .challenge_constraints .whitelabel_row{row-gap:1.2em!important;margin-top:clamp(56px,5vw,96px)!important;margin-bottom:0!important}@media (min-width:768px){html body .challenge_constraints .whitelabel_row p{grid-column:2!important;margin:0!important}html body .challenge_constraints .whitelabel_row>h3{grid-column:1!important;grid-row:1/span 2!important;align-self:start!important}}html body .challenge-box .challenge-box_text{text-wrap:balance}';
  document.head.appendChild(st);
})();
