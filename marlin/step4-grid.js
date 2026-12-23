/* STEP 05 GRID, THEN HANDLEBAR (Marlin reel). Builds a 3x3 grid of nine screens inside .reel_sticky.
   Visible only while reel step 05 is active (the 5th .reel_step has crossed the viewport center).
   Idle: the handlebar (.reel_device) is hidden and the grid shows on the left stage.
   Hover, focus or tap a tile: the grid fades out, the handlebar fades back in and that screen shows on its display.
   Leave the grid area: the handlebar fades out and the grid returns. No autoplay.
   Touch: tap a tile to select, tap the same area again to go back. Keyboard: tiles are buttons, focus selects.
   Reduced motion: no transitions. */
(function(){
  var g = document.querySelector('.reel_gallery'); if (!g || g.__s4) return; g.__s4 = 1;
  var stick = g.querySelector('.reel_sticky'), scr = g.querySelector('.reel_screen');
  var steps = [].slice.call(g.querySelectorAll('.reel_step'));
  if (!stick || !scr || steps.length < 5) return;
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '') + 'screens/';
  var S = [
    ['eco-mode', 'Eco mode'], ['walk-assist', 'Walk assist'], ['passcode-incorrect', 'Incorrect passcode'],
    ['charging-low', 'Charging, low'], ['charging-default', 'Charging'], ['charging-full', 'Charging, full'],
    ['firmware-updating', 'Firmware updating'], ['firmware-complete', 'Firmware complete'], ['firmware-error', 'Firmware error']
  ];
  var calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var T = function(s){ return calm ? '' : s; };
  var css = document.createElement('style');
  css.textContent =
    '.s4{position:absolute;left:4vw;top:50%;width:48vw;transform:translateY(-50%);z-index:2;opacity:0;visibility:hidden;font-family:Figtree,sans-serif;' + T('transition:opacity .5s ease,visibility 0s linear .5s;') + '}' +
    '.s4.is-on{opacity:1;visibility:visible;' + T('transition:opacity .5s ease,visibility 0s;') + '}' +
    '.s4_grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.8vw;' + T('transition:opacity .35s ease;') + '}' +
    '.s4.is-sel .s4_grid{opacity:0}' +
    '.s4_tile{all:unset;box-sizing:border-box;display:block;cursor:pointer;aspect-ratio:1280/680;border-radius:.5vw;overflow:hidden;background:#000;position:relative;outline:1px solid rgba(255,255,255,.12)}' +
    '.s4_tile img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}' +
    '.s4_tile:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '.s4_cap{position:absolute;left:0;right:0;top:100%;margin:1.2vw 0 0;color:rgba(255,255,255,.7);font-size:max(12px,.85vw);font-weight:600;letter-spacing:.12em;text-transform:uppercase;min-height:1.4em;pointer-events:none}' +
    '.s4_view{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:block;width:100%;height:100%;object-fit:cover;opacity:0;pointer-events:none;' + T('transition:opacity .35s ease;') + '}' +
    '.s4_view.is-on{opacity:1}' +
    '.reel_gallery .reel_device{' + T('transition:opacity .5s ease;') + '}.reel_gallery.s4-on .reel_device{opacity:0}.reel_gallery.s4-on.s4-sel .reel_device{opacity:1}' +
    '.reel_steps{pointer-events:none}.reel_step>*{pointer-events:auto}' +
    '@media (max-width:767px){.s4{left:6vw;top:9vh;width:88vw;transform:none}.s4_grid{gap:1.6vw}.s4_tile{border-radius:1.2vw}.s4_cap{font-size:12px;margin-top:3vw}}';
  document.head.appendChild(css);
  var view = document.createElement('img'); view.className = 's4_view'; view.alt = ''; view.decoding = 'async';
  var glare = scr.querySelector('.reel_glare'); scr.insertBefore(view, glare || null);
  var w = document.createElement('div'); w.className = 's4'; w.setAttribute('aria-label', 'Additional screens');
  var grid = document.createElement('div'); grid.className = 's4_grid';
  var cap = document.createElement('p'); cap.className = 's4_cap'; cap.setAttribute('aria-live', 'polite');
  var cur = -1, on = 0, touchSel = false;
  var tiles = S.map(function(s, i){
    var b = document.createElement('button'); b.type = 'button'; b.className = 's4_tile'; b.setAttribute('aria-label', s[1]);
    var im = document.createElement('img'); im.src = BASE + s[0] + '.png'; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
    b.appendChild(im); grid.appendChild(b);
    var t;
    b.addEventListener('pointerenter', function(e){ if (e.pointerType === 'touch') return; clearTimeout(t); t = setTimeout(function(){ pick(i); }, 110); });
    b.addEventListener('pointerleave', function(){ clearTimeout(t); });
    b.addEventListener('pointerdown', function(e){ if (e.pointerType === 'touch') { touchSel = true; if (cur >= 0) { clear(); } else { pick(i); } } });
    b.addEventListener('focus', function(){ if (!touchSel) pick(i); });
    b.addEventListener('click', function(e){ if (!touchSel && e.detail === 0) pick(i); });
    return b;
  });
  w.appendChild(grid); w.appendChild(cap); stick.appendChild(w);
  function pick(i){
    if (!on) return; cur = i;
    var src = BASE + S[i][0] + '.png'; if (view.getAttribute('src') !== src) view.src = src;
    view.classList.add('is-on'); cap.textContent = S[i][1];
    w.classList.add('is-sel'); g.classList.add('s4-sel');
  }
  function clear(){
    cur = -1; view.classList.remove('is-on'); cap.textContent = '';
    w.classList.remove('is-sel'); g.classList.remove('s4-sel');
  }
  w.addEventListener('pointerleave', function(e){ if (e.pointerType !== 'touch') clear(); });
  w.addEventListener('focusout', function(){ if (!w.contains(document.activeElement)) clear(); });
  var q = 0;
  function frame(){
    q = 0; var vh = window.innerHeight || 1;
    var a = steps[4].getBoundingClientRect().top < vh * 0.5;
    if (a === !!on) return; on = a ? 1 : 0;
    w.classList.toggle('is-on', !!on); g.classList.toggle('s4-on', !!on);
    w.style.pointerEvents = on ? 'auto' : 'none';
    if (!on) clear();
  }
  w.style.pointerEvents = 'none';
  function req(){ if (!q) { q = 1; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', req, { passive: true }); window.addEventListener('resize', req);
  frame();
})();
