/* STEP 04 GRID WITH SPOTLIGHT (Marlin reel). Builds a 3x3 grid of nine screens inside .reel_sticky.
   Visible only while reel step 04 is active (the 4th .reel_step has crossed the viewport center).
   The handlebar (.reel_device) fades out, the grid fades in on the left stage.
   Hover, focus or tap a tile and it lifts into a large spotlight while the others dim.
   Before the first interaction a tour cycles the tiles; it pauses on pointer or focus and resumes on leave.
   Reduced motion: no tour, no transitions. Touch: tap selects. Keyboard: tiles are buttons, focus selects. */
(function(){
  var g = document.querySelector('.reel_gallery'); if (!g || g.__s4) return; g.__s4 = 1;
  var stick = g.querySelector('.reel_sticky'), dev = g.querySelector('.reel_device');
  var steps = [].slice.call(g.querySelectorAll('.reel_step'));
  if (!stick || steps.length < 4) return;
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '') + 'screens/';
  var S = [
    ['eco-mode', 'Eco mode'], ['walk-assist', 'Walk assist'], ['passcode-incorrect', 'Incorrect passcode'],
    ['charging-low', 'Charging, low'], ['charging-default', 'Charging'], ['charging-full', 'Charging, full'],
    ['firmware-updating', 'Firmware updating'], ['firmware-complete', 'Firmware complete'], ['firmware-error', 'Firmware error']
  ];
  var calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var css = document.createElement('style');
  css.textContent =
    '.s4{position:absolute;left:4vw;top:50%;width:48vw;transform:translateY(-50%);z-index:2;opacity:0;visibility:hidden;font-family:Figtree,sans-serif;' + (calm ? '' : 'transition:opacity .5s ease,visibility 0s linear .5s;') + '}' +
    '.s4.is-on{opacity:1;visibility:visible;' + (calm ? '' : 'transition:opacity .5s ease,visibility 0s;') + '}' +
    '.s4_grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.8vw;position:relative}' +
    '.s4_tile{all:unset;box-sizing:border-box;display:block;cursor:pointer;aspect-ratio:1280/680;border-radius:.5vw;overflow:hidden;background:#000;position:relative;outline:1px solid rgba(255,255,255,.12);' + (calm ? '' : 'transition:opacity .25s ease,outline-color .25s ease;') + '}' +
    '.s4_tile img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}' +
    '.s4_tile:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '.s4.is-sp .s4_tile{opacity:.25}.s4.is-sp .s4_tile.is-on{opacity:1;outline-color:rgba(255,255,255,.7)}' +
    '.s4_spot{position:absolute;left:50%;top:50%;width:92%;pointer-events:none;opacity:0;transform:translate(-50%,-50%) scale(' + (calm ? 1 : .9) + ');border-radius:.8vw;overflow:hidden;background:#000;box-shadow:0 2vw 6vw rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.18);' + (calm ? '' : 'transition:opacity .25s ease,transform .35s cubic-bezier(.16,1,.3,1);') + '}' +
    '.s4.is-sp .s4_spot{opacity:1;transform:translate(-50%,-50%) scale(1)}' +
    '.s4_spot img{display:block;width:100%;height:auto}' +
    '.s4_cap{margin:1.2vw 0 0;color:rgba(255,255,255,.7);font-size:max(12px,.85vw);font-weight:600;letter-spacing:.12em;text-transform:uppercase;min-height:1.4em}' +
    '.reel_gallery .reel_device{' + (calm ? '' : 'transition:opacity .5s ease;') + '}.reel_gallery.s4-on .reel_device{opacity:0}' +
    '.reel_steps{pointer-events:none}.reel_step>*{pointer-events:auto}' +
    '@media (max-width:767px){.s4{left:6vw;top:9vh;width:88vw;transform:none}.s4_grid{gap:1.6vw}.s4_tile{border-radius:1.2vw}.s4_cap{font-size:12px;margin-top:3vw}}';
  document.head.appendChild(css);
  var w = document.createElement('div'); w.className = 's4'; w.setAttribute('aria-label', 'Additional screens');
  var grid = document.createElement('div'); grid.className = 's4_grid';
  var spot = document.createElement('div'); spot.className = 's4_spot'; spot.setAttribute('aria-hidden', 'true');
  var sImg = document.createElement('img'); sImg.alt = ''; spot.appendChild(sImg);
  var cap = document.createElement('p'); cap.className = 's4_cap'; cap.setAttribute('aria-live', 'polite');
  var tiles = S.map(function(s, i){
    var b = document.createElement('button'); b.type = 'button'; b.className = 's4_tile'; b.setAttribute('aria-label', s[1]);
    var im = document.createElement('img'); im.src = BASE + s[0] + '.png'; im.alt = s[1]; im.loading = 'lazy'; im.decoding = 'async';
    b.appendChild(im); grid.appendChild(b);
    var t;
    b.addEventListener('pointerenter', function(e){ if (e.pointerType === 'touch') return; clearTimeout(t); t = setTimeout(function(){ pick(i); }, 110); });
    b.addEventListener('pointerleave', function(){ clearTimeout(t); });
    b.addEventListener('pointerdown', function(e){ if (e.pointerType === 'touch') pick(i); });
    b.addEventListener('focus', function(){ pick(i); });
    b.addEventListener('click', function(){ pick(i); });
    return b;
  });
  grid.appendChild(spot); w.appendChild(grid); w.appendChild(cap); stick.appendChild(w);
  var cur = -1, tour = null, on = 0, active = false;
  function pick(i){
    cur = i;
    tiles.forEach(function(b, j){ b.classList.toggle('is-on', j === i); });
    sImg.src = BASE + S[i][0] + '.png'; cap.textContent = S[i][1];
    w.classList.add('is-sp');
  }
  function startTour(){
    if (calm || tour || !on) return;
    var k = cur < 0 ? 0 : (cur + 1) % S.length; pick(k);
    tour = setInterval(function(){ k = (k + 1) % S.length; pick(k); }, 1800);
  }
  function stopTour(){ if (tour) { clearInterval(tour); tour = null; } }
  function clear(){ cur = -1; tiles.forEach(function(b){ b.classList.remove('is-on'); }); w.classList.remove('is-sp'); cap.textContent = ''; }
  w.addEventListener('pointerenter', function(e){ if (e.pointerType !== 'touch') stopTour(); });
  w.addEventListener('pointerleave', function(e){ if (e.pointerType !== 'touch' && on) { clear(); startTour(); } });
  w.addEventListener('focusin', stopTour);
  w.addEventListener('focusout', function(){ if (on && !w.contains(document.activeElement)) { clear(); startTour(); } });
  if (calm) { w.addEventListener('pointerleave', clear); }
  var q = 0;
  function frame(){
    q = 0; var vh = window.innerHeight || 1;
    var a = steps[3].getBoundingClientRect().top < vh * 0.5;
    if (a === !!on) return; on = a ? 1 : 0;
    w.classList.toggle('is-on', !!on); g.classList.toggle('s4-on', !!on);
    w.style.pointerEvents = on ? 'auto' : 'none';
    if (on) { if (cur < 0) startTour(); } else { stopTour(); clear(); }
  }
  w.style.pointerEvents = 'none';
  function req(){ if (!q) { q = 1; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req);
  document.addEventListener('visibilitychange', function(){ if (document.hidden) stopTour(); else if (on && cur < 0) startTour(); });
  frame();
})();
