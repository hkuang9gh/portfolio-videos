import json, os
P = "/home/claude/portfolio-videos/dc-swap/project"

BW, BH = 536, 402          # one page box (4:3), as on the Webflow page
def dev(s, inner, x, y, z=1, shadow=False):
    w, h = 320*s, 170*s
    sh = "box-shadow:0 10px 24px rgba(0,0,0,.6);" if shadow else ""
    return ('<div style="position:absolute;left:%.1fpx;top:%.1fpx;z-index:%d;background:#1a1a1a;border:3px solid #2a2a2a;border-radius:12px;padding:8px;%s">'
            '<div style="width:%.1fpx;height:%.1fpx;overflow:hidden;border-radius:5px"><div style="width:320px;height:170px;transform:scale(%s);transform-origin:0 0">%s</div></div></div>'
            % (x, y, z, sh, w, h, s, inner))
def bez(s): return 320*s+22, 170*s+22

def imp(side, kind):
    if kind == "ride":
        return '<dc-import name="%s" mode="{{ mode }}" hint-size="320px,170px"></dc-import>' % ("ScreenOrig" if side == "b" else "ScreenNew")
    return '<dc-import name="Screen" screen="%s" hint-size="320px,170px"></dc-import>' % kind

def label(text): return '<div style="position:absolute;left:20px;top:16px;font-size:14px;font-weight:600;color:#d4d4d4">%s</div>' % text

def box(side, body):
    t = "Before · GOBAO stock" if side == "b" else "After · whitelabel"
    return ('<div style="position:relative;width:%dpx;height:%dpx;box-sizing:border-box;background:#0d0d0d;border:1px solid #262626;border-radius:16px;overflow:hidden">%s%s</div>' % (BW, BH, label(t), body))

def layout_a(side):
    rs, ss = 0.95, 0.62
    rw, rh = bez(rs); sw, sh = bez(ss)
    cx0, cw = 20, 494
    out = dev(rs, imp(side, "ride"), cx0+(cw-rw)/2, 48)
    gap = 16; tot = 2*sw+gap; x0 = cx0+(cw-tot)/2; y = 48+rh+14
    out += dev(ss, imp(side, "settings"), x0, y) + dev(ss, imp(side, "passcode"), x0+sw+gap, y)
    return out

def layout_b(side):
    s = 0.78; w, h = bez(s)
    dx, dy = (494-w)/2, (336-h)/2
    return (dev(s, imp(side, "ride"), 20, 48, 1, True) + dev(s, imp(side, "settings"), 20+dx, 48+dy, 2, True) + dev(s, imp(side, "passcode"), 20+2*dx, 48+2*dy, 3, True))

def layout_c(side):
    s = 1.15; w, h = bez(s)
    out = ""
    for k, kind in enumerate(["ride", "settings", "passcode"]):
        out += '<sc-if value="{{ tab%d }}" hint-placeholder-val="{{ %s }}">%s</sc-if>' % (k, "true" if k == 0 else "false", dev(s, imp(side, kind), 20+(494-w)/2, 52))
    tabs = ('<div style="position:absolute;left:20px;top:%.1fpx;width:494px;display:flex;gap:12px">'
            '<sc-for list="{{ items }}" as="t" hint-placeholder-count="3"><button onClick="{{ t.pick }}" style="flex:1;display:flex;flex-direction:column;gap:8px;color:{{ t.color }};font-size:14px;font-weight:600">'
            '<span style="height:2px;background:#262626;display:block"><span style="{{ t.bar }};display:block"></span></span><span>{{ t.label }}</span></button></sc-for></div>' % (52+h+20))
    return out + tabs

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>%(title)s</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&display=swap" rel="stylesheet">
<style>
body{margin:0}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:left}
button:focus-visible{outline:2px solid #fff;outline-offset:3px}
</style>
</helmet>
<div style="width:1280px;height:700px;box-sizing:border-box;padding:48px 80px;background:#000;font-family:Figtree,system-ui,sans-serif;display:flex;flex-direction:column;gap:36px">
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:48px;align-items:start;height:96px">
<h2 style="margin:0;font-size:32px;font-weight:600;letter-spacing:-.02em;color:#fff">A whitelabel first.</h2>
<p style="margin:0;font-size:15px;line-height:1.5;color:#d4d4d4">Following the first vendor meeting on 6/29, which put UI due within a week and broke our timeline, my first response was a whitelabel version. I was unsure it would be approved, but the step mattered.</p>
</div>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:48px">
%(boxes)s
</div>
<div style="font-size:13px;color:#737373">%(note)s</div>
</div>
</x-dc>
'''
def script(extra_vals, extra_methods=""):
    return '''<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1280,"height":700}}'>
class Component extends DCLogic {
get keys() { return ["off", "eco", "tour", "turbo"]; }
get st() { const s = this.state || {}; return { t: s.t ?? 0 }; }
componentDidMount() { this._t = setInterval(() => this.setState({ t: this.st.t + 1 }), 80); }
componentWillUnmount() { clearInterval(this._t); }
renderVals() {
const { t } = this.st;
const mode = this.keys[Math.floor(t / 12) %% 4];
%s
}
}
</script>
</body>
</html>
''' % extra_vals

def write(name, title, fn, note, vals):
    boxes = box("b", fn("b")) + box("a", fn("a"))
    with open(os.path.join(P, name), "w") as f:
        f.write(HEAD % dict(title=title, boxes=boxes, note=note) + script(vals))

plain = 'return { mode };'
write("BoxA.dc.html", "A · Hero + pair", layout_a,
      "Ride screen leads at full width. Settings and passcode sit below at one shared smaller scale. Everything visible at once, nothing to click.", plain)
write("BoxB.dc.html", "B · Cascade", layout_b,
      "Three devices at one scale, overlapped on a diagonal. Reads as one set. Back screens only show a corner, so the ride screen is the one that cycles.", plain)
write("BoxC.dc.html", "C · One device + tabs", layout_c,
      "One large device per box. Ride, settings and passcode cycle every ~4s, and both boxes always show the same screen so the comparison holds. Click a tab to jump.",
      '''const tab = Math.floor(t / 48) % 3;
const labels = ["Ride screen", "Settings", "Passcode"];
const items = labels.map((label, k) => { const active = k === tab; return { label, color: active ? "#ffffff" : "#a3a3a3", bar: "height:2px;background:#fff;width:" + (active ? ((t % 48) / 48) * 100 : 0) + "%", pick: () => this.setState({ t: k * 48 }) }; });
return { mode, items, tab0: tab === 0, tab1: tab === 1, tab2: tab === 2 };''')

c = json.load(open(P + "/canvas.json"))
for i, (n, ttl) in enumerate([("BoxA.dc.html", "Whitelabel boxes · A · Hero + pair"), ("BoxB.dc.html", "Whitelabel boxes · B · Cascade"), ("BoxC.dc.html", "Whitelabel boxes · C · One device + tabs")]):
    c["boards"][n] = {"x": 0, "y": 3320 + i*820, "w": 1280, "h": 700, "title": ttl, "is_interactive": True}
    if n not in c["order"]: c["order"].insert(4+i, n)
json.dump(c, open(P + "/canvas.json", "w"))
print("ok", c["order"])
