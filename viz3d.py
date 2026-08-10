"""
3D / animation components for the portfolio (theme-aware).
Each function returns a self-contained HTML document that app.py embeds.
Three.js is inlined from static/three.min.js (offline-safe), with a CDN fallback.
"""

import json
from pathlib import Path

THREE_CDN = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"

_LOCAL_THREE = Path(__file__).parent / "static" / "three.min.js"
if _LOCAL_THREE.exists():
    _THREE_TAG = "<script>" + _LOCAL_THREE.read_text(encoding="utf-8") + "</script>"
else:
    _THREE_TAG = '<script src="' + THREE_CDN + '"></script>'


def _hex(v: int) -> str:
    return f"0x{v:06X}"


# =============================================================================
# HERO — split: circular animated portrait (left) + name & description (right)
# =============================================================================
def hero_html(name: str, roles: list, location: str, T: dict) -> str:
    import base64
    photo = ""
    p = Path(__file__).parent / "portrait_frame.jpg"
    if p.exists():
        b64 = base64.b64encode(p.read_bytes()).decode()
        photo = f'<img class="ph" src="data:image/jpeg;base64,{b64}" alt="{name}"/>'
    else:
        photo = '<div class="ph-fallback">SB</div>'

    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/>
<style>
  html,body {{ margin:0; background:transparent;
    font-family:'Segoe UI', system-ui, sans-serif; }}
  #wrap {{
    position:relative; width:100%; min-height:600px; box-sizing:border-box;
    display:grid; grid-template-columns:minmax(300px,.9fr) 1.1fr; gap:48px;
    align-items:center; padding:40px 24px; perspective:1100px;
  }}

  /* ---------- left: circular photo ---------- */
  .stage {{ position:relative; display:flex; align-items:center; justify-content:center;
    animation:phIn 1.3s ease .3s both; }}
  .glow {{
    position:absolute; left:50%; top:50%; transform:translate(-50%,-50%);
    width:118%; aspect-ratio:1; border-radius:50%;
    background:radial-gradient(circle at 50% 50%, {T['c3']}45 0%, {T['c1']}22 42%, transparent 70%);
    filter:blur(30px); z-index:1; animation:breathe 7s ease-in-out infinite alternate;
  }}
  @keyframes breathe {{ to {{ transform:translate(-50%,-50%) scale(1.09); opacity:.9; }} }}
  .tilt {{
    position:relative; z-index:2; width:min(380px,80%); aspect-ratio:1;
    transform-style:preserve-3d;
    transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));
    transition:transform .25s cubic-bezier(.2,.8,.2,1);
  }}
  .frame {{ position:relative; width:100%; height:100%; border-radius:50%; perspective:1000px; }}
  /* rotating conic gradient ring */
  .frame::before {{
    content:''; position:absolute; inset:-3px; border-radius:50%; z-index:0;
    background:conic-gradient(from 0deg, {T['c1']}, {T['c2']}, {T['c3']}, {T['c1']});
    animation:spin 6s linear infinite;
  }}
  /* dashed counter-rotating ring for extra flair */
  .frame::after {{
    content:''; position:absolute; inset:-16px; border-radius:50%; z-index:0;
    border:1.5px dashed {T['c1']}55; animation:spin 22s linear infinite reverse;
  }}
  @keyframes spin {{ to {{ transform:rotate(360deg); }} }}

  /* ---- coin toss ---- */
  .hop {{ position:absolute; inset:3px; z-index:1; border-radius:50%;
    box-shadow:0 30px 80px -30px rgba(0,0,0,.75);
    animation:hop 2.1s cubic-bezier(.3,.7,.3,1) both; }}
  @keyframes hop {{
    0% {{ transform:translateY(0) scale(1); }}
    28% {{ transform:translateY(-70px) scale(1.05); }}
    100% {{ transform:translateY(0) scale(1); }}
  }}
  .coin {{
    position:absolute; inset:0; border-radius:50%; transform-style:preserve-3d;
    transform:rotateY(0deg); transition:transform 2.1s cubic-bezier(.2,.85,.25,1);
  }}
  .face {{ position:absolute; inset:0; border-radius:50%; overflow:hidden;
    -webkit-backface-visibility:hidden; backface-visibility:hidden; }}
  .face.tails {{
    transform:rotateY(180deg);
    display:flex; align-items:center; justify-content:center;
    background:#000000;
    color:#ffffff; font-size:120px; font-weight:900; letter-spacing:.04em;
    font-family:Georgia, serif; text-shadow:0 0 40px rgba(255,255,255,.35);
  }}
  .ph {{
    width:100%; height:100%; object-fit:cover; object-position:50% 20%; display:block;
    will-change:transform; animation:kenburns 12s ease-in-out infinite alternate;
  }}
  @keyframes kenburns {{
    0% {{ transform:scale(1.05) translate(0,0); }}
    100% {{ transform:scale(1.18) translate(1%,-2%); }}
  }}
  .duotone {{ position:absolute; inset:0; z-index:2; pointer-events:none; mix-blend-mode:soft-light;
    background:linear-gradient(150deg, {T['c1']}55, transparent 45%, {T['c3']}66); }}
  .shine {{ position:absolute; top:-40%; bottom:-40%; width:45%; left:-60%; z-index:3;
    transform:skewX(-16deg); pointer-events:none;
    background:linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent);
    animation:sweep 5.5s ease-in-out infinite; }}
  @keyframes sweep {{ 0%,72% {{ left:-60%; }} 88%,100% {{ left:130%; }} }}
  .orbit {{ position:absolute; inset:-16px; z-index:2; border-radius:50%;
    animation:spin 14s linear infinite; }}
  .orbit i {{ position:absolute; top:-5px; left:50%; width:11px; height:11px; border-radius:50%;
    background:{T['c2']}; box-shadow:0 0 14px {T['c2']}; }}
  .ph-fallback {{
    position:absolute; inset:3px; border-radius:50%; z-index:1;
    display:flex; align-items:center; justify-content:center; font-size:96px; font-weight:900;
    color:{T['c1']}; background:{T['card_grad']};
  }}
  @keyframes phIn {{ from {{ opacity:0; transform:translateY(24px) scale(.96); }} }}

  /* ---------- right: text ---------- */
  .right {{ text-align:left; }}
  .chip {{
    display:inline-flex; align-items:center; gap:9px;
    font-family:'Consolas', monospace; font-size:10px; letter-spacing:.32em;
    text-transform:uppercase; color:{T['muted']};
    border:1px solid {T['card_border']}; border-radius:99px; padding:8px 16px;
    animation:fadeD 1s ease .2s both;
  }}
  .chip i {{ width:7px; height:7px; border-radius:50%; background:#7ddf9a; font-style:normal;
    box-shadow:0 0 10px #7ddf9a; animation:pulse 2s ease-in-out infinite; }}
  @keyframes pulse {{ 50% {{ opacity:.4; }} }}
  @keyframes fadeD {{ from {{ opacity:0; transform:translateY(-14px); }} }}
  .name {{
    margin:18px 0 0; font-size:clamp(42px, 5.6vw, 82px); font-weight:900; line-height:.98;
    letter-spacing:-.02em;
    background:linear-gradient(92deg, {T['c1']}, {T['c3']} 55%, {T['c2']});
    -webkit-background-clip:text; background-clip:text; color:transparent;
    animation:nameIn 1.1s cubic-bezier(.16,.9,.3,1.05) .2s both;
  }}
  @keyframes nameIn {{ from {{ opacity:0; transform:translateY(40px); letter-spacing:.05em; }} }}
  .desc {{
    max-width:520px; margin:20px 0 0; font-size:18px; line-height:1.7; color:{T['muted']};
    animation:fadeU 1s ease .55s both;
  }}
  .desc em {{ font-style:italic; color:{T['text']}; }}
  .desc b {{ font-weight:700; color:{T['text']}; }}
  #rotRole {{
    font-family:Georgia, serif; font-style:italic; font-weight:700; color:{T['c1']};
    display:inline-block; border-bottom:2px solid {T['c1']}55; padding-bottom:1px;
    transition:opacity .38s ease, transform .38s ease;
  }}
  @keyframes fadeU {{ from {{ opacity:0; transform:translateY(18px); }} }}

  @media (max-width:820px) {{
    #wrap {{ grid-template-columns:1fr; gap:30px; text-align:center; padding:30px 20px; }}
    .right {{ text-align:center; }}
    .desc {{ margin-left:auto; margin-right:auto; }}
    .tilt {{ width:min(300px,70%); margin:0 auto; }}
    .name {{ font-size:44px; }}
  }}
</style>
</head>
<body>
<div id="wrap">
  <div class="stage">
    <div class="glow"></div>
    <div class="tilt" id="tilt">
      <div class="orbit"><i></i></div>
      <div class="frame">
        <div class="hop">
          <div class="coin" id="coin">
            <div class="face heads">
              {photo}
              <div class="duotone"></div>
              <div class="shine"></div>
            </div>
            <div class="face tails"><span>SB</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="right">
    <div class="chip"><i></i>Available for work · {location.split(",")[0]}</div>
    <h1 class="name">{name}</h1>
    <p class="desc">I&rsquo;m <span id="rotArt">a</span> <span id="rotRole">Data Scientist</span>
    based out of Kolkata, India. I build <em>intelligent</em> systems &mdash;
    <b>pricing engines, RAG &amp; AI agents</b> &mdash; that turn data into decisions.</p>
  </div>
</div>
<script>
const ROLES = ["Data Scientist", "Data Engineer", "AI Developer",
               "RAG Architect", "Prompt Engineer", "GenAI Engineer",
               "Pricing Specialist", "Business Analyst", "Data Analyst"];
const article = (r) => "aeiouAEIOU".indexOf(r[0]) >= 0 ? "an" : "a";
const el = document.getElementById('rotRole');
const art = document.getElementById('rotArt');
let ri = 0;
setInterval(() => {{
  el.style.opacity = 0; el.style.transform = 'translateY(8px)';
  setTimeout(() => {{
    ri = (ri + 1) % ROLES.length;
    el.textContent = ROLES[ri];
    if (art) art.textContent = article(ROLES[ri]);
    el.style.opacity = 1; el.style.transform = 'none';
  }}, 380);
}}, 2400);

// coin toss — always lands HEADS (photo); then flips to the other face
// every 120s, alternating photo <-> monogram indefinitely.
(function() {{
  const coin = document.getElementById('coin');
  if (!coin) return;
  let deg = 360 * 5;                               // 5 spins, settle on heads (photo)
  setTimeout(() => {{ coin.style.transform = 'rotateY(' + deg + 'deg)'; }}, 80);
  setInterval(() => {{
    deg += 180;                                    // half turn -> show the other face
    coin.style.transform = 'rotateY(' + deg + 'deg)';
  }}, 120000);
}})();

// 3D tilt following the cursor
(function() {{
  const wrap = document.getElementById('wrap');
  const tilt = document.getElementById('tilt');
  if (!wrap || !tilt) return;
  wrap.addEventListener('mousemove', e => {{
    const r = tilt.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width/2)) / r.width;
    const y = (e.clientY - (r.top + r.height/2)) / r.height;
    tilt.style.setProperty('--ry', (x * 16) + 'deg');
    tilt.style.setProperty('--rx', (-y * 14) + 'deg');
  }});
  wrap.addEventListener('mouseleave', () => {{
    tilt.style.setProperty('--ry','0deg'); tilt.style.setProperty('--rx','0deg');
  }});
}})();
</script>
</body>
</html>
"""


# =============================================================================
# SKILL GLOBE — words orbiting on a rotating, draggable 3D sphere
# =============================================================================
def globe_html(skills: list, T: dict) -> str:
    skills_js = json.dumps(skills)
    colors_js = json.dumps(T["globe_label_colors"])
    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/>
<style>
  html,body {{ margin:0; overflow:hidden; background:transparent; }}
  #wrap {{ width:100%; height:420px; cursor:grab; }}
  #wrap:active {{ cursor:grabbing; }}
</style>
</head>
<body>
<div id="wrap"></div>
{_THREE_TAG}
<script>
const skills = {skills_js};
const colors = {colors_js};
const wrap = document.getElementById('wrap');
const W = () => wrap.clientWidth, H = () => wrap.clientHeight;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, W()/H(), .1, 1000);
camera.position.z = 34;
const renderer = new THREE.WebGLRenderer({{ antialias:true, alpha:true }});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
renderer.setSize(W(), H());
wrap.appendChild(renderer.domElement);

function label(text, color) {{
  const pad = 18, fs = 46;
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  ctx.font = `600 ${{fs}}px 'Segoe UI', sans-serif`;
  c.width = ctx.measureText(text).width + pad*2;
  c.height = fs + pad*2;
  const ctx2 = c.getContext('2d');
  ctx2.font = `600 ${{fs}}px 'Segoe UI', sans-serif`;
  ctx2.shadowColor = color; ctx2.shadowBlur = {12 if T['additive'] else 4};
  ctx2.fillStyle = color;
  ctx2.textBaseline = 'middle';
  ctx2.fillText(text, pad, c.height/2);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({{ map:tex, transparent:true }}));
  sp.scale.set(c.width/28, c.height/28, 1);
  return sp;
}}

const globe = new THREE.Group();
const R = 14, N = skills.length;
const sprites = [];
skills.forEach((s, i) => {{
  const y = 1 - (i / (N-1)) * 2;
  const rad = Math.sqrt(1 - y*y);
  const theta = i * 2.39996;
  const sp = label(s, colors[i % colors.length]);
  sp.position.set(Math.cos(theta)*rad*R, y*R, Math.sin(theta)*rad*R);
  sp.userData = {{ ts: .6 + Math.random()*1.4, tp: Math.random()*6.28 }};
  sprites.push(sp);
  globe.add(sp);
}});

// pulsing energy core at the centre
const core = new THREE.Mesh(
  new THREE.SphereGeometry(2.4, 24, 24),
  new THREE.MeshBasicMaterial({{ color:colors[2], transparent:true, opacity:.5 }}));
globe.add(core);
const coreHalo = new THREE.Mesh(
  new THREE.SphereGeometry(3.4, 24, 24),
  new THREE.MeshBasicMaterial({{ color:colors[0], transparent:true, opacity:.16, wireframe:true }}));
globe.add(coreHalo);

globe.add(new THREE.Mesh(
  new THREE.SphereGeometry(R*.94, 20, 20),
  new THREE.MeshBasicMaterial({{ color:{_hex(T['globe_wire'])}, wireframe:true, transparent:true, opacity:.3 }})
));
scene.add(globe);

let vx = .0035, vy = .0016, dragging = false, px=0, py=0;
wrap.addEventListener('mousedown', e => {{ dragging=true; px=e.clientX; py=e.clientY; }});
window.addEventListener('mouseup', () => dragging=false);
window.addEventListener('mousemove', e => {{
  if (!dragging) return;
  vx = (e.clientX-px)*.00028; vy = (e.clientY-py)*.00028;
  px = e.clientX; py = e.clientY;
}});

const gClock = new THREE.Clock();
(function animate() {{
  requestAnimationFrame(animate);
  const t = gClock.getElapsedTime();
  globe.rotation.y += vx; globe.rotation.x += vy;
  if (!dragging) {{ vx += (.0035-vx)*.01; vy += (.0016-vy)*.01; }}
  // labels twinkle at their own rhythm
  sprites.forEach(sp => {{
    sp.material.opacity = .72 + .28 * Math.sin(t * sp.userData.ts + sp.userData.tp);
  }});
  // core breathes
  const pulse = 1 + Math.sin(t*1.8)*.14;
  core.scale.setScalar(pulse);
  coreHalo.scale.setScalar(1 + Math.sin(t*1.8 + 1)*.2);
  coreHalo.rotation.y = t*.4;
  renderer.render(scene, camera);
}})();
window.addEventListener('resize', () => {{
  camera.aspect = W()/H(); camera.updateProjectionMatrix(); renderer.setSize(W(), H());
}});
</script>
</body>
</html>
"""


# =============================================================================
# PROJECT CARDS — 3D perspective tilt-on-hover with glow
# =============================================================================
def projects_html(projects: list, T: dict) -> str:
    cards = ""
    for p in projects:
        tech = "".join(f'<span class="chip">{t}</span>' for t in p["tech"])
        if p.get("links"):
            link = " &nbsp; ".join(
                f'<a class="plink" href="{u}" target="_blank">{lbl} ↗</a>'
                for lbl, u in p["links"]
            )
        elif p.get("link"):
            link = f'<a class="plink" href="{p["link"]}" target="_blank">View project ↗</a>'
        else:
            link = ""
        cards += f"""
    <div class="card" style="--accent:{p['accent']}">
      <div class="inner">
        <div class="ptitle">{p['title']}</div>
        <div class="psub">{p['subtitle']}</div>
        <p class="pdesc">{p['description']}</p>
        <div class="chips">{tech}</div>
        {link}
      </div>
      <div class="glow"></div>
      <div class="sheen"></div>
    </div>"""

    title_shadow = "0 0 24px var(--accent)" if T["additive"] else "none"
    glow_opacity = ".28" if T["additive"] else ".12"
    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/>
<style>
  html,body {{ margin:0; background:transparent; font-family:'Segoe UI', system-ui, sans-serif; }}
  .grid {{
    display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));
    gap:26px; padding:10px;
  }}
  .card {{
    position:relative; border-radius:18px; perspective:900px;
    transform-style:preserve-3d; transition:transform .18s ease;
    background:{T['card_grad']};
    border:1px solid {T['card_border']};
    box-shadow:0 10px 34px -18px {T['shadow_soft']};
    min-height:320px; overflow:hidden;
    animation:cardIn .8s ease backwards;
  }}
  .card:nth-child(2) {{ animation-delay:.15s; }}
  .card:nth-child(3) {{ animation-delay:.3s; }}
  @keyframes cardIn {{ from {{ opacity:0; transform:translateY(40px) scale(.96); }} }}
  .card::before {{
    content:''; position:absolute; inset:0; border-radius:18px; padding:1px;
    background:linear-gradient(140deg, var(--accent), transparent 40%, transparent 60%, var(--accent));
    -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite:xor; mask-composite:exclude;
    opacity:.55; transition:opacity .3s;
  }}
  .card:hover::before {{ opacity:1; }}
  .inner {{ position:relative; z-index:2; padding:26px; transform:translateZ(40px); }}
  .glow {{
    position:absolute; width:220px; height:220px; border-radius:50%;
    background:radial-gradient(circle, var(--accent) 0%, transparent 70%);
    opacity:0; filter:blur(40px); pointer-events:none; transition:opacity .3s; z-index:1;
  }}
  .card:hover .glow {{ opacity:{glow_opacity}; }}
  .sheen {{
    position:absolute; top:-20%; bottom:-20%; width:55%; z-index:3; pointer-events:none;
    background:linear-gradient(105deg, transparent, rgba(255,255,255,.13), transparent);
    transform:translateX(-220%) skewX(-14deg);
  }}
  .card:hover .sheen {{ animation:sheenSweep .9s cubic-bezier(.3,.7,.4,1); }}
  @keyframes sheenSweep {{ to {{ transform:translateX(340%) skewX(-14deg); }} }}
  .chip {{ animation:chipIn .55s cubic-bezier(.2,.8,.2,1) backwards; }}
  .chips .chip:nth-child(1) {{ animation-delay:.45s; }} .chips .chip:nth-child(2) {{ animation-delay:.55s; }}
  .chips .chip:nth-child(3) {{ animation-delay:.65s; }} .chips .chip:nth-child(4) {{ animation-delay:.75s; }}
  .chips .chip:nth-child(5) {{ animation-delay:.85s; }} .chips .chip:nth-child(6) {{ animation-delay:.95s; }}
  .chips .chip:nth-child(7) {{ animation-delay:1.05s; }}
  @keyframes chipIn {{ from {{ opacity:0; transform:translateY(12px) scale(.8); }} }}
  .ptitle {{
    font-size:26px; font-weight:800; color:{T['text']};
    text-shadow:{title_shadow};
  }}
  .psub {{ color:var(--accent); font-size:13.5px; letter-spacing:.12em; text-transform:uppercase; margin:6px 0 14px; font-weight:600; }}
  .pdesc {{ color:{T['muted']}; font-size:14.5px; line-height:1.65; }}
  .chips {{ display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }}
  .chip {{
    font-size:11.5px; color:{T['chip_text']}; padding:4px 12px; border-radius:99px;
    border:1px solid {T['card_border']}; background:{T['card_bg']};
    transition:all .25s;
  }}
  .card:hover .chip {{ border-color:var(--accent); box-shadow:0 0 10px -4px var(--accent); }}
  .plink {{
    display:inline-block; margin-top:18px; color:var(--accent); text-decoration:none;
    font-weight:700; font-size:14px; letter-spacing:.05em;
  }}
  .plink:hover {{ text-shadow:0 0 14px var(--accent); }}
</style>
</head>
<body>
<div class="grid" id="grid">{cards}</div>
<script>
document.querySelectorAll('.card').forEach(card => {{
  const glow = card.querySelector('.glow');
  card.addEventListener('mousemove', e => {{
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `rotateY(${{x*14}}deg) rotateX(${{-y*14}}deg) scale(1.03)`;
    glow.style.left = (e.clientX - r.left - 110) + 'px';
    glow.style.top  = (e.clientY - r.top  - 110) + 'px';
  }});
  card.addEventListener('mouseleave', () => {{ card.style.transform = 'none'; }});
}});
</script>
</body>
</html>
"""


def projects_height(projects: list) -> int:
    rows = (len(projects) + 2) // 3
    return max(1, rows) * 465 + 40


# =============================================================================
# IMPACT DASHBOARD — glass cards whose numbers count up on load
# =============================================================================
def impact_html(impact: list, T: dict) -> str:
    cards = ""
    for i, (value, suffix, headline, context) in enumerate(impact):
        cards += f"""
    <div class="ic" style="animation-delay:{i * 0.12:.2f}s">
      <div class="num"><span class="v" data-target="{value}">0</span><span class="sfx">{suffix}</span></div>
      <div class="hl">{headline}</div>
      <div class="ctx">{context}</div>
      <div class="spark"></div>
    </div>"""

    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/>
<style>
  html,body {{ margin:0; background:transparent; font-family:'Segoe UI', system-ui, sans-serif; }}
  .grid {{ display:grid; grid-template-columns:repeat(auto-fit, minmax(280px,1fr)); gap:22px; padding:8px; }}
  .ic {{
    position:relative; overflow:hidden; padding:26px 26px 22px; border-radius:18px;
    background:{T['card_grad']}; border:1px solid {T['card_border']};
    box-shadow:0 10px 32px -20px {T['shadow_soft']};
    transition:transform .3s ease, border-color .3s ease, box-shadow .3s ease;
    animation:up .8s cubic-bezier(.2,.8,.2,1) backwards;
  }}
  @keyframes up {{ from {{ opacity:0; transform:translateY(34px); }} }}
  .ic:hover {{ transform:translateY(-6px); border-color:{T['c1']};
    box-shadow:0 18px 48px -20px {T['c1']}; }}
  .num {{ display:flex; align-items:baseline; gap:3px; }}
  .v, .sfx {{
    font-size:44px; font-weight:900; line-height:1;
    background:linear-gradient(92deg, {T['c1']}, {T['c2']});
    -webkit-background-clip:text; background-clip:text; color:transparent;
  }}
  .sfx {{ font-size:26px; }}
  .hl {{ margin-top:10px; color:{T['text']}; font-weight:700; font-size:16px; }}
  .ctx {{ margin-top:6px; color:{T['muted']}; font-size:13.5px; line-height:1.6; }}
  .spark {{
    position:absolute; left:0; right:0; bottom:0; height:3px;
    background:linear-gradient(90deg, {T['c1']}, {T['c2']}, {T['c3']});
    transform:scaleX(0); transform-origin:left;
    animation:sweep 1.6s cubic-bezier(.2,.8,.2,1) .4s forwards;
  }}
  @keyframes sweep {{ to {{ transform:scaleX(1); }} }}
</style>
</head>
<body>
<div class="grid">{cards}</div>
<script>
// count-up: eased 0 → target, honouring one decimal place when present
function countUp(el, delay) {{
  const target = parseFloat(el.dataset.target);
  const decimals = (el.dataset.target.split('.')[1] || '').length;
  const dur = 1700, t0 = performance.now() + (delay || 0);
  el.dataset.run = (parseInt(el.dataset.run || '0') + 1) + '';
  const myRun = el.dataset.run;
  function tick(now) {{
    if (el.dataset.run !== myRun) return;           // superseded by a newer run
    const p = Math.min(Math.max((now - t0) / dur, 0), 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (p < 1) requestAnimationFrame(tick);
  }}
  requestAnimationFrame(tick);
}}
function resetAll() {{
  document.querySelectorAll('.v').forEach(el => {{
    el.dataset.run = (parseInt(el.dataset.run || '0') + 1) + '';  // cancel running ticks
    el.textContent = '0';
  }});
}}
function runAll() {{
  document.querySelectorAll('.v').forEach((el, i) => countUp(el, i * 120));
}}
// Replay the 0 → N cycle EVERY time the section scrolls into view.
// root:null in an iframe intersects against the top-level page viewport.
let visible = false;
const io = new IntersectionObserver((entries) => {{
  entries.forEach(e => {{
    if (e.isIntersecting && !visible) {{ visible = true; runAll(); }}
    else if (!e.isIntersecting && visible) {{ visible = false; resetAll(); }}
  }});
}}, {{ threshold: 0.25 }});
io.observe(document.querySelector('.grid'));
// hover replays the count for that card
document.querySelectorAll('.ic').forEach(card => {{
  card.addEventListener('mouseenter', () => countUp(card.querySelector('.v'), 0));
}});
</script>
</body>
</html>
"""


def impact_height(impact: list) -> int:
    rows = (len(impact) + 2) // 3
    return max(1, rows) * 215 + 40


# =============================================================================
# EXPERIENCE ACCORDION — editorial stacked bands, click to expand downward
# =============================================================================
def experience_html(experience: list) -> str:
    # alternating editorial bands: paper → stone → blue → black (like the ref)
    # white → off-white → tan → olive → black (the recommended palette)
    bands = [
        ("#ffffff", "#16150f", "rgba(22,21,15,.6)", "#8a6a4e"),
        ("#ebebe9", "#16150f", "rgba(22,21,15,.6)", "#6b6754"),
        ("#e0cbbb", "#16150f", "rgba(22,21,15,.62)", "#5d452f"),
        ("#767263", "#f4f2ea", "rgba(244,242,234,.72)", "#e0cbbb"),
        ("#0d0d0b", "#f4f2ea", "rgba(244,242,234,.6)", "#e0cbbb"),
    ]
    items = ""
    for i, job in enumerate(experience):
        bg, fg, sub, acc = bands[i % 5]
        teaser = job["points"][0]
        if len(teaser) > 110:
            teaser = teaser[:107].rsplit(" ", 1)[0] + "…"
        bullets = "".join(f"<li>{p}</li>" for p in job["points"])
        tags = "".join(f'<span class="tag">{t}</span>' for t in job["tags"])
        opencls = " open" if i == 0 else ""
        items += f"""
  <div class="band{opencls}" style="--bg:{bg};--fg:{fg};--sub:{sub};--acc:{acc}">
    <button class="hd" aria-expanded="{'true' if i == 0 else 'false'}">
      <div class="l">
        <div class="meta">{job['period']} · {job['location']}</div>
        <div class="tz">“{teaser}</div>
      </div>
      <div class="r">
        <span class="quote">“</span>{job['role']}
        <span class="co">@ {job['company']}</span>
      </div>
      <span class="chev">▾</span>
    </button>
    <div class="bd">
      <div class="bd-in">
        <ul>{bullets}</ul>
        <div class="tags">{tags}</div>
      </div>
    </div>
  </div>"""

    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/>
<style>
  html,body {{ margin:0; background:transparent;
    font-family:'Segoe UI', system-ui, sans-serif; }}
  .acc {{ border-radius:14px; overflow:hidden; box-shadow:0 18px 60px -30px rgba(0,0,0,.55); }}
  .band {{ background:var(--bg); color:var(--fg); }}
  .hd {{
    all:unset; box-sizing:border-box; cursor:default; width:100%;
    display:grid; grid-template-columns:minmax(200px,1fr) 2.2fr 34px;
    gap:26px; align-items:center; padding:26px 30px;
    transition:filter .25s ease;
  }}
  .meta {{
    font-family:'Consolas', monospace; font-size:11px; letter-spacing:.14em;
    text-transform:uppercase; color:var(--sub); margin-bottom:7px;
  }}
  .tz {{ font-size:12.5px; line-height:1.55; color:var(--sub); }}
  .r {{
    font-family:Georgia, 'Times New Roman', serif;
    font-size:clamp(20px, 2.6vw, 31px); line-height:1.22; font-weight:600;
  }}
  .quote {{ opacity:.85; }}
  .co {{ color:var(--acc); font-style:italic; }}
  .chev {{
    justify-self:center; font-size:15px; color:var(--sub);
    transition:transform .45s cubic-bezier(.2,.8,.2,1);
  }}
  .band.open .chev {{ transform:rotate(180deg); }}
  .bd {{ max-height:0; overflow:hidden;
    transition:max-height .65s cubic-bezier(.25,.8,.25,1); }}
  .bd-in {{ padding:2px 30px 30px; }}
  .bd ul {{ margin:0 0 14px; padding-left:20px; max-width:860px; }}
  .bd li {{ font-size:14.5px; line-height:1.75; margin-bottom:8px; color:var(--fg); opacity:.86; }}
  .tags {{ display:flex; flex-wrap:wrap; gap:8px; }}
  .tag {{
    font-family:'Consolas', monospace; font-size:10.5px; letter-spacing:.08em;
    padding:4px 13px; border-radius:99px;
    border:1.4px solid var(--sub); color:var(--fg); opacity:.85;
  }}
  @media (max-width:700px) {{
    .hd {{ grid-template-columns:1fr 26px; padding:18px 18px; gap:4px 14px; }}
    .l {{ display:block; grid-column:1; grid-row:1; }}
    .l .tz {{ display:none; }}              /* hide teaser, keep the date line */
    .meta {{ margin-bottom:0; font-size:10px; }}
    .r {{ grid-column:1; grid-row:2; font-size:17px; }}
    .chev {{ grid-column:2; grid-row:1 / span 2; align-self:center; }}
    .bd-in {{ padding:0 18px 22px; }}
    .bd li {{ font-size:13.5px; }}
  }}
</style>
</head>
<body>
<div class="acc">{items}</div>
<script>
const bands = [...document.querySelectorAll('.band')];
function setOpen(band, open) {{
  const bd = band.querySelector('.bd');
  band.classList.toggle('open', open);
  bd.style.maxHeight = open ? bd.scrollHeight + 'px' : '0px';
}}
// Bands open and close from SCROLLING, not clicks: as the page scrolls, the
// band nearest the centre of the visible window slides open, others close.
let current = -1;
function pick(rect) {{
  const centerY = (rect.top + rect.bottom) / 2;
  let best = 0, bestD = Infinity;
  bands.forEach((b, i) => {{
    const hb = b.querySelector('.hd').getBoundingClientRect();
    const d = Math.abs((hb.top + hb.bottom) / 2 - centerY);
    if (d < bestD) {{ bestD = d; best = i; }}
  }});
  if (best !== current) {{
    current = best;
    bands.forEach((b, i) => setOpen(b, i === best));
  }}
}}
const io = new IntersectionObserver((entries) => {{
  const e = entries[0];
  if (e.isIntersecting && e.intersectionRect.height > 0) pick(e.intersectionRect);
}}, {{ threshold: Array.from({{ length: 101 }}, (_, i) => i / 100) }});
io.observe(document.querySelector('.acc'));
pick({{top: 0, bottom: 600}});   // sensible default before first scroll
</script>
</body>
</html>
"""


def experience_height(experience: list) -> int:
    # collapsed headers + room for one expanded body.
    # extra buffer so wrapped headers on narrow / mobile screens are never clipped.
    return len(experience) * 132 + 560


# =============================================================================
# CLIENT SLIDESHOW — auto-playing editorial slides (no client names in bands)
# =============================================================================
def clients_html(clients: list) -> str:
    palette = [
        ("#ffffff", "#16150f", "#8a6a4e"),
        ("#e0cbbb", "#16150f", "#5d452f"),
        ("#767263", "#f4f2ea", "#e0cbbb"),
        ("#0d0d0b", "#f4f2ea", "#e0cbbb"),
        ("#ebebe9", "#16150f", "#6b6754"),
    ]
    n = len(clients)
    cards = ""
    for i, (name, sector, note) in enumerate(clients):
        bg, fg, acc = palette[i % 5]
        cards += f"""
  <div class="card" data-i="{i}" style="--bg:{bg};--fg:{fg};--acc:{acc}">
    <div class="top">
      <span class="sec-tag">{sector}</span>
      <span class="idx">{i + 1:02d} / {n:02d}</span>
    </div>
    <div class="cname">{name}</div>
    <div class="uline"></div>
    <div class="cnote">{note}</div>
  </div>"""

    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/>
<style>
  html,body {{ margin:0; background:transparent; font-family:Georgia, 'Times New Roman', serif; }}
  .deck {{
    position:relative; height:318px; display:flex; align-items:center; justify-content:center;
    perspective:1100px;
  }}
  .card {{
    position:absolute; width:min(620px, 82%); box-sizing:border-box;
    background:var(--bg); color:var(--fg); border-radius:20px;
    padding:30px 36px 26px; border:1px solid rgba(22,21,15,.12);
    box-shadow:0 24px 60px -24px rgba(0,0,0,.5);
    transition:transform .75s cubic-bezier(.22,.9,.24,1), opacity .6s ease, filter .75s ease;
    will-change:transform, opacity;
  }}
  /* deck positions */
  .card.p0 {{ transform:none; opacity:1; z-index:5; filter:none; }}
  .card.p1 {{ transform:translate(34px, 14px) scale(.94) rotate(2.4deg); opacity:.85;
    z-index:4; filter:saturate(.9) brightness(.97); }}
  .card.p2 {{ transform:translate(66px, 26px) scale(.88) rotate(4.6deg); opacity:.55;
    z-index:3; filter:saturate(.8) brightness(.94); }}
  .card.back {{ transform:translate(90px, 36px) scale(.84) rotate(6deg); opacity:0; z-index:2; }}
  .card.gone {{
    transform:translateX(-125%) rotate(-10deg); opacity:0; z-index:6;
  }}
  .top {{ display:flex; justify-content:space-between; align-items:baseline; margin-bottom:12px; }}
  .sec-tag {{
    font-family:'Consolas', monospace; font-size:10.5px; letter-spacing:.3em;
    text-transform:uppercase; color:var(--acc);
  }}
  .idx {{ font-family:'Consolas', monospace; font-size:11px; letter-spacing:.18em; opacity:.55; }}
  .cname {{ font-size:clamp(30px, 3.8vw, 46px); font-weight:700; line-height:1.04; }}
  .card.p0 .cname {{ animation:pop .7s cubic-bezier(.18,.9,.28,1.12) .12s backwards; }}
  @keyframes pop {{ from {{ opacity:0; transform:translateY(16px) scale(.97); }} }}
  .uline {{ height:2.5px; width:58px; background:var(--acc); margin:12px 0 12px; transform-origin:left; }}
  .card.p0 .uline {{ animation:grow .7s cubic-bezier(.2,.8,.2,1) .35s backwards; }}
  @keyframes grow {{ from {{ transform:scaleX(0); }} }}
  .cnote {{ font-size:14px; opacity:.75; font-style:italic; line-height:1.6; }}
  .card.p0 .cnote {{ animation:pop .7s ease .45s backwards; }}
  @media (max-width:700px) {{
    .deck {{ height:296px; }}
    .card {{ width:88%; padding:22px 22px 20px; }}
    .cname {{ font-size:26px; }}
    .cnote {{ font-size:12.5px; }}
    .card.p1 {{ transform:translate(18px, 10px) scale(.94) rotate(2deg); }}
    .card.p2 {{ transform:translate(36px, 20px) scale(.88) rotate(4deg); }}
  }}
</style>
</head>
<body>
<div class="deck">{cards}</div>
<script>
const cards = [...document.querySelectorAll('.card')];
const n = cards.length;
let cur = 0;
function layout(leaving) {{
  cards.forEach(c => {{
    const i = +c.dataset.i;
    const rel = (i - cur + n) % n;
    c.className = 'card ' + (
      leaving === i ? 'gone' :
      rel === 0 ? 'p0' : rel === 1 ? 'p1' : rel === 2 ? 'p2' : 'back');
  }});
}}
layout();
setInterval(() => {{
  const leaving = cur;
  cur = (cur + 1) % n;
  layout(leaving);
  // after the exit animation, tuck the old card at the back of the deck
  setTimeout(() => layout(), 780);
}}, 3600);
</script>
</body>
</html>
"""


# =============================================================================
# AI CORE — noise-displaced 3D blob interlude (Dribbble-style abstract 3D)
# =============================================================================
def ai_core_html(T: dict) -> str:
    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/>
<style>
  html,body {{ margin:0; background:transparent; overflow:hidden; }}
  #wrap {{ position:relative; width:100%; height:440px;
    font-family:'Consolas', monospace; }}
  .cap {{
    position:absolute; left:0; right:0; bottom:14px; text-align:center;
    font-size:10.5px; letter-spacing:.5em; text-transform:uppercase;
    color:{T['faint']}; pointer-events:none;
  }}
  .tag {{
    position:absolute; top:22px; left:50%; transform:translateX(-50%);
    font-size:10px; letter-spacing:.4em; text-transform:uppercase;
    color:{T['c2']}; pointer-events:none;
  }}
</style>
</head>
<body>
<div id="wrap">
  <div class="tag">// the core</div>
  <div class="cap">ALWAYS LEARNING · ALWAYS OPTIMIZING</div>
</div>
{_THREE_TAG}
<script>
const wrap = document.getElementById('wrap');
const W = () => wrap.clientWidth, H = () => wrap.clientHeight;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, W()/H(), .1, 100);
camera.position.z = 6.2;
const renderer = new THREE.WebGLRenderer({{ antialias:true, alpha:true }});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(W(), H());
wrap.insertBefore(renderer.domElement, wrap.firstChild);

// noise-displaced wireframe blob
const geo = new THREE.IcosahedronGeometry(1.9, 24);
const base = geo.attributes.position.array.slice();
const blob = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({{
  color:{_hex(T['wire1'])}, wireframe:true, transparent:true,
  opacity:{'.34' if T['additive'] else '.5'} }}));
scene.add(blob);
// inner glow core
const core = new THREE.Mesh(new THREE.SphereGeometry(1.05, 32, 32),
  new THREE.MeshBasicMaterial({{ color:{_hex(T['wire2'])}, transparent:true, opacity:.35 }}));
scene.add(core);
// orbit ring
const ring = new THREE.Mesh(new THREE.TorusGeometry(3.1, .012, 8, 160),
  new THREE.MeshBasicMaterial({{ color:{_hex(T['wire3'])}, transparent:true, opacity:.55 }}));
ring.rotation.x = Math.PI/2.4;
scene.add(ring);
// orbiting mote
const mote = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 12),
  new THREE.MeshBasicMaterial({{ color:{_hex(T['wire1'])} }}));
scene.add(mote);

let mx = 0, my = 0;
document.addEventListener('mousemove', e => {{
  mx = (e.clientX / W() - .5) * 2; my = (e.clientY / H() - .5) * 2;
}});
const pos = geo.attributes.position;
const clock = new THREE.Clock();
(function anim() {{
  requestAnimationFrame(anim);
  const t = clock.getElapsedTime();
  for (let i = 0; i < pos.count; i++) {{
    const x = base[i*3], y = base[i*3+1], z = base[i*3+2];
    const n = Math.sin(x*2.1 + t*1.1) * Math.cos(y*2.3 + t*.9) * .5
            + Math.sin((y+z)*1.7 + t*.7) * .5;
    const s = 1 + n * .16;
    pos.array[i*3] = x*s; pos.array[i*3+1] = y*s; pos.array[i*3+2] = z*s;
  }}
  pos.needsUpdate = true;
  blob.rotation.y = t*.18 + mx*.4;
  blob.rotation.x = Math.sin(t*.2)*.15 + my*.25;
  core.scale.setScalar(1 + Math.sin(t*1.6)*.09);
  ring.rotation.z = t*.12;
  mote.position.set(Math.cos(t*.7)*3.1, Math.sin(t*.7)*3.1*Math.cos(Math.PI/2.4), Math.sin(t*.7)*1.1);
  renderer.render(scene, camera);
}})();
window.addEventListener('resize', () => {{
  camera.aspect = W()/H(); camera.updateProjectionMatrix(); renderer.setSize(W(), H());
}});
</script>
</body>
</html>
"""
