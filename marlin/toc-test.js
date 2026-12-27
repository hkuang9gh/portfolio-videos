/* Marlin layout test: side navigation after the before/after */
(function(){var st=document.createElement("style");st.textContent="\n@media (min-width:992px){\n  body.toc-on .toc-sec{box-shadow:0 2px 0 #1a1a1a;padding-left:var(--toc-start,42.6vw)!important;padding-right:3.96vw!important}\n  body.toc-on .toc-sec :is(.problem_layout,.whitelabel_row,.whitelabel_split,.constraints_copy,.cproof_row,.proposal_track,.change_intro,.change_layout,.change_detail-stack,.system_intro,.full_row){grid-template-columns:minmax(0,1fr)!important;row-gap:1.6vw}\n  body.toc-on .toc-sec :is(.problem_layout,.whitelabel_row,.whitelabel_split,.constraints_copy,.cproof_row,.proposal_track,.change_intro,.change_layout,.system_intro,.full_row)>*{grid-column:1!important;grid-row:auto!important}\n  body.toc-on .toc-sec .change_detail-stack>.change_detail{grid-column:1!important}\n  body.toc-on .toc-sec .system_cards{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))}\n  body.toc-on .toc-sec .callout_card{margin-left:0;margin-right:0;width:100%;max-width:none}\n}\n.toc_nav{position:fixed;left:var(--toc-list,3.96vw);top:38vh;z-index:20;display:flex;flex-direction:column;gap:1.1vw;opacity:0;pointer-events:none;transition:opacity .25s;font-family:Figtree,sans-serif}\n.toc_nav.is-shown{opacity:1;pointer-events:auto}\n.toc_link{font-family:Figtree,sans-serif!important;color:#6f7278;font-size:max(14px,1.05vw);line-height:1.3;text-decoration:none;transition:color .2s,font-size .2s}\n.toc_link:hover{color:#d4d4d4}\n.toc_link.is-active{color:#fff;font-size:max(20px,1.7vw);font-weight:600}\n@media (max-width:991px){.toc_nav{display:none}}\n";document.head.appendChild(st);})();
(function(){
function init(){
  var hero=document.querySelector('.hero_section.is-marlin'),res=document.querySelector('.results_section'),exp=document.querySelector('.expand_section');
  if(!hero||!exp||document.querySelector('.toc_nav'))return;
  var secs=[],n=exp.nextElementSibling;
  while(n){if(n.offsetHeight>0)secs.push(n);n=n.nextElementSibling}
  if(res)secs.push(res);
  var reel=secs.filter(function(e){return e.classList.contains('reel_track')})[0];
  secs.forEach(function(e){if(e===reel)return;e.classList.add('toc-sec');var c=getComputedStyle(e).backgroundColor;if(c==='rgba(0, 0, 0, 0)')e.style.backgroundColor='#1a1a1a'});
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

  /* drag-to-adjust panel, only with ?adjust in the address */
  if(/[?&]adjust/.test(location.search)){
    var box=document.createElement('div');
    box.style.cssText='position:fixed;right:1.2vw;bottom:1.2vw;z-index:9999;background:#fff;color:#111;border-radius:12px;padding:14px 16px;width:300px;font:13px/1.4 Figtree,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.5)';
    [['Grid starts at','--toc-start',18,48,42.6],['Section list starts at','--toc-list',1,14,3.96]].forEach(function(c){
      var lab=document.createElement('label');lab.style.cssText='display:block;margin:0 0 8px';
      var t=document.createElement('div'),r=document.createElement('input');
      r.type='range';r.min=c[2];r.max=c[3];r.step=0.1;r.value=c[4];r.style.width='100%';
      function show(){t.textContent=c[0]+': '+(+r.value).toFixed(1)+'vw'}
      r.addEventListener('input',function(){document.documentElement.style.setProperty(c[1],r.value+'vw');show()});
      r.addEventListener('change',function(){window.dispatchEvent(new Event('resize'))});
      show();lab.appendChild(t);lab.appendChild(r);box.appendChild(lab);
    });
    document.body.appendChild(box);
  }

  /* trimmed "What I changed" (mock only) */
  var L={'Three metrics became two':'Less to read, more room to breathe.','A bigger assist banner':'The mode reads at a glance.','A takeover when you tab up':'A mode change is hard to miss.','Metrics regrouped':'Speed sits with range.','Metrics cut':'Power and calories came off.','A locked screen':'It says so before asking for a code.','Starts at 5, not 0':'Every digit is closer.','A back arrow':'Fix one digit, not all of them.','A fourth digit':'10\u00d7 more possible codes.','A wrong-code screen':'It says how to try again.','Settings in one step':'No more tabbing past every metric.','Settings keep your place':'Closing returns you where you were.','Exit at both ends':'A hold closes it from anywhere.','Delete trip, nested in settings':'A stray press can\u2019t wipe a trip.'};
  document.querySelectorAll('.change_change').forEach(function(c){var b=c.children[1];if(!b||b.children.length<2)return;var k=b.children[0].textContent.trim();if(L[k])b.children[1].textContent=L[k]});
  document.querySelectorAll('.change_detail-sub').forEach(function(e){e.style.display='none'});
  document.querySelectorAll('.change_impact-row').forEach(function(r){if(r.textContent.indexOf('[X]')>-1)r.style.display='none'});
  var intro=document.querySelector('.change_intro-copy p');if(intro)intro.textContent='Each change, before and after.';
  window.dispatchEvent(new Event('resize'));
}
if(document.readyState==='complete')setTimeout(init,100);else window.addEventListener('load',function(){setTimeout(init,100)});
})();
