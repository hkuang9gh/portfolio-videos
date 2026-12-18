/* Marlin+ Exploration stepper.
   Drives #dx inside .decisions_section. Step = scroll progress through the section (same math as DecisionsSwap),
   so the section's own height sets the pacing. Screens render as schematic SVG until a frame URL is set in FRAMES.
   To use real Figma frames: put one image URL per step in FRAMES.trek / FRAMES.venice (index 0..3), commit, and repoint the embed. */
(function () {
  var SRC = document.currentScript && document.currentScript.src || '';
  var root = document.getElementById('dx');
  if (!root) return;
  var sec = root.closest('.decisions_section');
  if (!sec) return;

  var BASE = SRC.replace(/[^\/]*$/, '') + 'exploration/';
  var FRAMES = { trek: [1, 2, 3, 4].map(function (i) { return BASE + 'trek-r' + i + '.png'; }), venice: [1, 2, 3, 4].map(function (i) { return BASE + 'venice-r' + i + '.png'; }) };

  var gid = 0;
  function scr(o) {
    o = o || {};
    var g = 'dxg' + (++gid);
    var s = '<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" font-family="Figtree,system-ui,sans-serif">';
    s += '<defs><radialGradient id="' + g + '" cx=".88" cy=".92" r=".95"><stop offset="0" stop-color="#00c94a" stop-opacity=".6"/><stop offset="1" stop-color="#00c94a" stop-opacity="0"/></radialGradient></defs>';
    s += '<rect width="320" height="170" fill="#000"/>';
    if (o.bg) s += '<rect width="320" height="170" fill="url(#' + g + ')"/>';
    s += '<rect x="8" y="6" width="92" height="18" rx="6" fill="none" stroke="#fff" stroke-width="1.5"/>';
    s += '<text x="14" y="20" font-size="12" fill="#fff" font-weight="600">73%</text>';
    for (var i = 0; i < 5; i++) s += '<rect x="' + (52 + i * 9) + '" y="10" width="6" height="10" rx="1" fill="' + (i < 4 ? '#fff' : '#555') + '"/>';
    s += '<text x="112" y="20" font-size="13" fill="#fff" font-weight="600">12:04</text>';
    s += '<path d="M278 19 l5 -9 l5 9z" fill="#ff7a1a"/>';
    s += '<rect x="108" y="27" width="204" height="' + (o.rule ? 3 : 1) + '" fill="' + (o.rule ? '#00c94a' : '#777') + '"/>';
    if (o.cards === 'bento') s += '<rect x="8" y="34" width="92" height="62" rx="8" fill="#1a1a1a"/><rect x="8" y="100" width="92" height="62" rx="8" fill="#1a1a1a"/>';
    s += '<text x="16" y="52" font-size="11" fill="#9aa0ad">Power</text><text x="16" y="76" font-size="19" fill="#fff" font-weight="600">7 W</text>';
    s += '<text x="16" y="120" font-size="11" fill="#9aa0ad">Calories</text><text x="16" y="144" font-size="19" fill="#fff" font-weight="600">1258</text>';
    s += '<text x="112" y="46" font-size="11" fill="#9aa0ad">MPH</text>';
    s += '<text x="312" y="122" font-size="78" fill="#fff" text-anchor="end" font-weight="500">23</text>';
    if (o.banner) s += '<rect x="112" y="130" width="200" height="30" rx="8" fill="#00c94a"/><text x="122" y="152" font-size="19" fill="#000" font-style="italic" font-weight="700">ECO</text>';
    if (o.badge === 'small') s += '<rect x="112" y="136" width="44" height="18" rx="5" fill="#00c94a"/><text x="118" y="149" font-size="12" fill="#000" font-style="italic" font-weight="700">ECO</text>';
    if (o.badge === 'text') s += '<text x="112" y="152" font-size="17" fill="#fff" font-style="italic" font-weight="700">ECO</text>';
    if (o.side) s += '<rect x="0" y="30" width="4" height="140" fill="#00c94a"/>';
    return s + '</svg>';
  }

  var TC = ['Long banner, text speed unit', 'Speed icon and a thin edge of color', 'Metrics as stacked cards', 'Mirrored: cards left, speed right <span class="dx-ch">✓ Chosen</span>'];
  var VC = ['Framed in the mode color, small badge', 'Long banner inside the frame', 'Metrics as stacked cards', 'Mirrored: cards left, speed right'];
  var ST = [
    ['Two directions.', 'Venice flooded the frame with the mode color and tucked a small badge inside. Trek View kept Trek’s color rules and used a long banner.'],
    ['Make the mode obvious.', 'The small badge was too small to read, so Venice moved to the long banner too. Both gained a speed icon and a thin edge of color.'],
    ['Add contrast.', 'Stacked metrics blended into the background. Both moved them onto bento cards.'],
    ['Flip the layout.', 'Cards move left and speed moves right. Both were ready. I leaned Trek View, presented, and the team agreed.']
  ];
  var ALSO = [
    '',
    'Banner between the square and the background: too small again · Sidebar on the bottom: looked weird · Mode inside the sidebar: its position moved per assist mode',
    'A line between metrics: still flat · Plain black behind metrics: still blended in',
    ''
  ];
  var N = ST.length;

  var el = {
    t: root.querySelector('.dx-t'), s: root.querySelector('.dx-s'),
    l: root.querySelector('[data-dx="l"]'), r: root.querySelector('[data-dx="r"]'),
    lc: root.querySelector('[data-dx="lc"]'), rc: root.querySelector('[data-dx="rc"]'),
    a: root.querySelector('.dx-also'), left: root.querySelector('.dx-left')
  };
  var cur = -1;

  function paint(box, url, o, alt) {
    box.innerHTML = url ? '<img src="' + url + '" alt="' + alt + '" loading="lazy">' : scr(o);
  }
  function restart(e) { e.classList.remove('dx-swap'); void e.offsetWidth; e.classList.add('dx-swap'); }

  function render(n) {
    if (n === cur) return;
    cur = n;
    el.t.textContent = ST[n][0];
    el.s.textContent = ST[n][1];
    paint(el.l, FRAMES.trek[n], null, 'Trek View-leaning ride screen, step ' + (n + 1));
    paint(el.r, FRAMES.venice[n], null, 'Venice-leaning ride screen, step ' + (n + 1));
    el.lc.innerHTML = TC[n];
    el.rc.innerHTML = VC[n];
    el.r.classList.toggle('dx-dim', n === N - 1);
    el.a.innerHTML = ALSO[n] ? '<b>Also tried</b>' + ALSO[n] : '';
    el.a.classList.toggle('dx-show', !!ALSO[n]);
    [el.left, el.l, el.r].forEach(restart);
  }

  var queued = false;
  function update() {
    queued = false;
    var b = sec.getBoundingClientRect(), d = b.height - innerHeight;
    var p = d > 0 ? Math.min(Math.max(-b.top / d, 0), 0.999) : 0;
    render(Math.floor(p * N));
  }
  function req() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  render(0);
  update();
})();
