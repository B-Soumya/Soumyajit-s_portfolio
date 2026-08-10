"""
🌌 3D Animated Portfolio — Streamlit + Three.js
Run:  streamlit run app.py
Edit your details in profile_data.py (look for [EDIT] markers).
Use the ☀ / 🌙 toggle (top-right) to switch light / dark themes.
"""

import importlib

import streamlit as st

import profile_data
import theme
import viz3d

# Always pick up on-disk edits to these modules, even while the server is
# running — Streamlit re-runs this script on refresh but would otherwise
# keep previously imported modules cached in memory.
profile_data = importlib.reload(profile_data)
theme = importlib.reload(theme)
viz3d = importlib.reload(viz3d)

import base64 as _b64
from pathlib import Path as _Path
_resume = _Path(__file__).parent / "static" / "resume.pdf"
_CV_HREF = (
    "data:application/pdf;base64," + _b64.b64encode(_resume.read_bytes()).decode()
    if _resume.exists() else "#"
)

PROFILE = profile_data.PROFILE
THEMES = theme.THEMES


def embed(html: str, height: int, fit: str = "content") -> None:
    """Embed a self-contained HTML doc. On new Streamlit versions the iframe
    auto-sizes to its content (so mobile and desktop both fit perfectly);
    older versions fall back to the fixed height."""
    if hasattr(st, "iframe"):
        st.iframe(html, height="content" if fit == "content" else height)
    else:
        import streamlit.components.v1 as components

        components.html(html, height=height)


# ----------------------------------------------------------------------------- page
st.set_page_config(
    page_title=f"{PROFILE['name']} · Portfolio",
    page_icon="🌌",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ----------------------------------------------------------------- theme toggle
# The chosen theme is stored in the URL (?theme=light / ?theme=dark), so a
# refresh keeps your selection until you click the toggle again.
if "dark" not in st.session_state:
    st.session_state.dark = st.query_params.get("theme", "dark") != "light"


def _persist_theme() -> None:
    st.query_params["theme"] = "dark" if st.session_state.dark else "light"


_, tcol = st.columns([8, 1.2])
with tcol:
    st.toggle(
        "🌙 Dark",
        key="dark",
        on_change=_persist_theme,
        help="Switch between dark and light themes — your choice survives refreshes.",
    )

T = THEMES["dark" if st.session_state.dark else "light"]
C1, C2, C3 = T["c1"], T["c2"], T["c3"]

# ----------------------------------------------------------------------- global css
st.markdown(
    f"""
<style>
  /* ------- themed base ------- */
  .stApp {{
    background: {T['bg_css']};
    color:{T['text']};
  }}

  /* ------- page-wide animated aurora ------- */
  .stApp::before, .stApp::after {{
    content:''; position:fixed; z-index:0; border-radius:50%;
    filter:blur(90px); pointer-events:none;
  }}
  .stApp::before {{
    width:58vw; height:58vw; top:-20vw; left:-14vw;
    background:radial-gradient(circle, {C3}55, transparent 65%);
    animation:drift1 26s ease-in-out infinite alternate;
  }}
  .stApp::after {{
    width:50vw; height:50vw; bottom:-18vw; right:-12vw;
    background:radial-gradient(circle, {C1}45, transparent 65%);
    animation:drift2 34s ease-in-out infinite alternate;
  }}
  @keyframes drift1 {{ to {{ transform:translate(14vw, 10vh) scale(1.18); }} }}
  @keyframes drift2 {{ to {{ transform:translate(-12vw, -9vh) scale(1.14); }} }}
  [data-testid="stMain"] {{ position:relative; z-index:1; }}

  #MainMenu, footer, header {{ visibility:hidden; }}
  .block-container {{ padding-top:4.6rem; max-width:1200px; }}
  html {{ scroll-behavior:smooth; }}

  /* ------- sticky glass nav ------- */
  .nav {{
    position:fixed; top:0; left:0; right:0; z-index:999;
    display:flex; justify-content:center;
    background:{T['card_bg']}; backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px);
    border-bottom:1px solid {T['card_border']};
  }}
  .nav-inner {{
    width:100%; max-width:1200px; display:flex; align-items:center;
    justify-content:space-between; padding:13px 22px; gap:18px;
  }}
  .nav .brand {{
    font-family:Georgia, 'Times New Roman', serif;
    font-weight:500; font-size:19px; letter-spacing:.01em; text-decoration:none;
    color:{T['text']}; white-space:nowrap;
  }}
  .nav .links {{ display:flex; gap:26px; flex-wrap:nowrap; align-items:center; }}
  .nav .links a {{
    position:relative; color:{T['muted']}; text-decoration:none; font-size:11.5px;
    font-weight:700; letter-spacing:.14em; text-transform:uppercase;
    padding:4px 0; white-space:nowrap; transition:color .28s ease;
  }}
  /* animated underline that grows from the centre on hover / active */
  .nav .links a::after {{
    content:''; position:absolute; left:0; right:0; bottom:-3px; height:2px;
    background:linear-gradient(90deg,{C1},{C2}); border-radius:2px;
    transform:scaleX(0); transform-origin:center; transition:transform .3s ease;
  }}
  .nav .links a:hover {{ color:{T['text']}; }}
  .nav .links a:hover::after {{ transform:scaleX(1); }}
  .nav .links a.active {{ color:{C1}; }}
  .nav .links a.active::after {{ transform:scaleX(1); }}
  .nav .cv-btn {{
    white-space:nowrap; text-decoration:none; font-size:11px; font-weight:700;
    letter-spacing:.14em; text-transform:uppercase; color:{T['bg']};
    background:{T['text']}; padding:9px 18px; border-radius:99px;
    transition:background .25s, color .25s, transform .25s;
  }}
  .nav .cv-btn:hover {{ background:{C1}; color:{T['bg']}; transform:translateY(-2px); }}
  .anchor {{ display:block; position:relative; top:-72px; visibility:hidden; }}

  /* ------- marquee ------- */
  .marquee {{
    overflow:hidden; white-space:nowrap; margin:26px 0 6px;
    border-top:1px solid {T['card_border']}; border-bottom:1px solid {T['card_border']};
    padding:15px 0;
    -webkit-mask-image:linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
    mask-image:linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  }}
  .marquee .track {{ display:inline-block; animation:mscroll 30s linear infinite; }}
  .marquee .mi {{
    font-size:15px; font-weight:800; letter-spacing:.28em; text-transform:uppercase;
    color:{T['text']}; margin:0 18px;
  }}
  .marquee .ms {{ color:{C2}; margin:0 4px; font-size:15px; }}
  @keyframes mscroll {{ to {{ transform:translateX(-50%); }} }}

  /* ------- section kicker ------- */
  .sec .kick {{
    font-family:monospace; color:{T['faint']}; font-size:12px; letter-spacing:.24em;
    text-transform:uppercase; display:block; margin-bottom:2px;
  }}

  /* ------- principles ------- */
  .prin {{ display:grid; grid-template-columns:repeat(auto-fit, minmax(280px,1fr)); gap:22px; margin-top:18px; }}
  .pr {{
    position:relative; padding:28px 26px; border-radius:18px;
    background:{T['card_bg']}; border:1px solid {T['card_border']};
    box-shadow:0 10px 32px -20px {T['shadow_soft']};
    transition:all .3s ease; animation:floatIn .8s ease backwards;
  }}
  .pr:nth-child(2) {{ animation-delay:.14s; }} .pr:nth-child(3) {{ animation-delay:.28s; }}
  .pr:hover {{ transform:translateY(-6px); border-color:{C3}; box-shadow:0 18px 48px -22px {C3}; }}
  .pr .star {{ font-size:22px; color:{C2}; }}
  .pr .pt {{ margin:10px 0 8px; font-size:18.5px; font-weight:800; color:{T['text']}; }}
  .pr .pd {{ color:{T['muted']}; font-size:14.5px; line-height:1.7; }}

  /* ================= EXTRA ANIMATION LAYER ================= */

  /* scroll progress bar (scroll-driven animation; hides gracefully elsewhere) */
  .progress {{
    position:fixed; top:0; left:0; height:3px; width:100%; z-index:1001;
    background:linear-gradient(90deg,{C1},{C2},{C3});
    transform-origin:0 50%; transform:scaleX(0);
    animation:growX linear both; animation-timeline:scroll();
  }}
  @keyframes growX {{ to {{ transform:scaleX(1); }} }}

  /* scroll-triggered reveals: sections blur-fade in as they enter the viewport */
  @supports (animation-timeline: view()) {{
    .sec, .about, .tl-item, .stat, .edu, .cert, .pr, .sk {{
      animation:reveal 1ms both; animation-timeline:view();
      animation-range:entry 0% entry 42%;
    }}
    @keyframes reveal {{
      from {{ opacity:0; filter:blur(7px); }}
      to   {{ opacity:1; filter:blur(0); }}
    }}
  }}

  /* section divider line draws itself */
  .sec .line {{ transform-origin:left; animation:lineDraw 1.3s cubic-bezier(.2,.8,.2,1) backwards; }}
  @keyframes lineDraw {{ from {{ transform:scaleX(0); }} }}

  /* skill bars: moving light shimmer */
  .fill {{ position:relative; overflow:hidden; }}
  .fill::after {{
    content:''; position:absolute; inset:0;
    background:linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
    transform:translateX(-100%); animation:shimmer 2.8s ease-in-out infinite;
  }}
  @keyframes shimmer {{ 55%, 100% {{ transform:translateX(100%); }} }}

  /* stat numbers gently float */
  .stat .v {{ display:inline-block; animation:floaty 3.6s ease-in-out infinite alternate; }}
  .stat:nth-child(2) .v {{ animation-delay:.5s; }}
  .stat:nth-child(3) .v {{ animation-delay:1s; }}
  .stat:nth-child(4) .v {{ animation-delay:1.5s; }}
  @keyframes floaty {{ to {{ transform:translateY(-5px); }} }}

  /* about card: slow rotating gradient border */
  @property --ang {{ syntax:'<angle>'; initial-value:0deg; inherits:false; }}
  .about {{ position:relative; }}
  .about::before {{
    content:''; position:absolute; inset:-1px; border-radius:14px; padding:1.2px;
    background:conic-gradient(from var(--ang), {C1}, {C2}, {C3}, {C1});
    -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite:xor; mask-composite:exclude;
    animation:spinAng 7s linear infinite; opacity:.5; pointer-events:none;
  }}
  @keyframes spinAng {{ to {{ --ang:360deg; }} }}

  /* timeline: the vertical rail glows up and down */
  .tl {{ position:relative; }}
  .tl::after {{
    content:''; position:absolute; left:-5px; top:0; width:8px; height:56px;
    border-radius:99px; background:linear-gradient({C1}, transparent);
    filter:blur(4px); animation:railScan 6s ease-in-out infinite alternate;
  }}
  @keyframes railScan {{ to {{ transform:translateY(70vh); }} }}

  /* tags wiggle on hover */
  .tag:hover {{ animation:wiggle .45s ease; }}
  @keyframes wiggle {{ 25% {{ transform:rotate(2.5deg); }} 75% {{ transform:rotate(-2.5deg); }} }}

  /* solid contact button: radiating pulse ring */
  .btn.solid {{ position:relative; }}
  .btn.solid::after {{
    content:''; position:absolute; inset:0; border-radius:99px;
    box-shadow:0 0 0 0 {C2}90; animation:ring 2.6s ease-out infinite; pointer-events:none;
  }}
  @keyframes ring {{ to {{ box-shadow:0 0 0 20px transparent; }} }}

  /* ghost buttons breathe */
  .btn.ghost {{ animation:breathe 4s ease-in-out infinite alternate; }}
  .btn.ghost:nth-child(3) {{ animation-delay:1.3s; }}
  .btn.ghost:nth-child(4) {{ animation-delay:2.6s; }}
  @keyframes breathe {{ to {{ box-shadow:0 0 22px -8px {C1}; }} }}

  /* aurora blobs slowly shift hue as they drift */
  @keyframes drift1 {{ to {{ transform:translate(14vw, 10vh) scale(1.18); filter:blur(90px) hue-rotate(50deg); }} }}
  @keyframes drift2 {{ to {{ transform:translate(-12vw, -9vh) scale(1.14); filter:blur(90px) hue-rotate(-45deg); }} }}

  /* footer marquee runs the other way */
  .marquee.rev {{ margin:56px 0 -20px; }}
  .marquee.rev .track {{ animation-direction:reverse; animation-duration:36s; }}

  /* ------- Dribbble-style giant outline typography ------- */
  .sec {{ position:relative; }}
  .sec .ghost {{
    position:absolute; left:-8px; top:-54px; z-index:-1;
    font-weight:900; font-size:clamp(64px, 9vw, 118px);
    letter-spacing:.03em; white-space:nowrap; pointer-events:none; user-select:none;
    color:transparent; -webkit-text-stroke:1.3px {C1}; opacity:.16;
    animation:ghostIn 1.4s cubic-bezier(.2,.8,.2,1) backwards;
  }}
  @keyframes ghostIn {{ from {{ opacity:0; transform:translateX(-40px); }} to {{ opacity:.16; }} }}

  .cta-let {{
    display:flex; align-items:center; justify-content:center; gap:26px;
    margin:80px 0 -20px; font-weight:900; letter-spacing:.02em;
    font-size:clamp(56px, 9vw, 120px); line-height:1;
  }}
  .cta-let .fixed {{
    color:transparent; -webkit-text-stroke:1.8px {T['text']};
  }}
  .cta-let .swap {{
    position:relative; display:inline-block; overflow:hidden;
    height:1.04em; min-width:8.6ch; vertical-align:middle;
  }}
  .cta-let .w {{
    position:absolute; left:0; top:0; line-height:1.04; color:{C1};
    opacity:0; transform:translateY(70%);
    animation:wcycle 7.8s cubic-bezier(.2,.8,.2,1) infinite;
  }}
  .cta-let .w:nth-child(1) {{ animation-delay:0s; }}
  .cta-let .w:nth-child(2) {{ animation-delay:2.6s; }}
  .cta-let .w:nth-child(3) {{ animation-delay:5.2s; }}
  @keyframes wcycle {{
    0%   {{ opacity:0; transform:translateY(72%); }}
    5%   {{ opacity:1; transform:none; }}
    30%  {{ opacity:1; transform:none; }}
    35%  {{ opacity:0; transform:translateY(-72%); }}
    100% {{ opacity:0; transform:translateY(72%); }}
  }}
  @media (max-width:820px) {{
    .cta-let {{ gap:14px; margin:52px 0 -12px; }}
  }}
  .marquee.giant {{ border:none; padding:4px 0; margin:76px 0 -26px; }}
  .marquee.giant .track {{ animation-duration:26s; }}
  .marquee.giant .mi {{
    font-size:clamp(52px, 8vw, 104px); font-weight:900; letter-spacing:.03em;
    color:transparent; -webkit-text-stroke:1.6px {T['text']}; margin:0 26px;
    transition:color .35s ease;
  }}
  .marquee.giant .mi:hover {{ color:{C1}; -webkit-text-stroke:1.6px {C1}; }}
  .marquee.giant .ms {{ font-size:44px; }}
  @media (max-width:820px) {{
    .sec .ghost {{ font-size:44px; top:-26px; }}
    .marquee.giant .mi {{ font-size:40px; }}
  }}

  /* ------- Got a Vision CTA ------- */
  .vision {{
    text-align:center; padding:74px 20px 66px; margin-top:30px;
    background:{T['card_bg']}; border-radius:18px;
    border:1px solid {T['card_border']};
  }}
  .vision h3 {{
    margin:0 0 16px; font-size:clamp(28px, 4vw, 46px); font-weight:800;
    color:{T['text']}; letter-spacing:-.01em;
  }}
  .vision p {{
    margin:0 auto 30px; max-width:660px; color:{T['muted']};
    font-size:15.5px; line-height:1.8;
  }}
  /* expressive typography: words rise through a mask, staggered */
  .vision .w {{ display:inline-block; overflow:hidden; vertical-align:bottom; padding-bottom:.1em; }}
  .vision .w > span {{
    display:inline-block; transform:translateY(115%) rotate(4deg); opacity:0;
  }}
  .vision.go .w > span {{ animation:wordRise .7s cubic-bezier(.2,.9,.3,1.1) forwards; }}
  @keyframes wordRise {{ to {{ transform:none; opacity:1; }} }}
  .vlinks {{ display:flex; gap:34px; justify-content:center; flex-wrap:wrap;
    animation:floatIn .9s ease .3s backwards; }}
  .vision a.vlink, .vision a.vlink:link, .vision a.vlink:visited {{
    color:{T['text']} !important; text-decoration:none !important; font-weight:700; font-size:15px;
    border-bottom:1.6px solid {T['text']}; padding-bottom:3px;
    transition:color .25s, border-color .25s;
  }}
  .vision a.vlink .arr {{ display:inline-block; transition:transform .25s; }}
  .vision a.vlink:hover {{ color:{C2} !important; border-color:{C2}; text-decoration:none !important; }}
  .vision a.vlink:hover .arr {{ transform:translate(3px,-3px); }}
  @media (max-width:820px) {{
    .vision {{ padding:48px 16px 44px; }}
    .vlinks {{ gap:20px; }}
  }}

  /* ------- mobile layout ------- */
  .mnav {{ display:none; position:relative; }}
  .mnav summary {{
    list-style:none; cursor:pointer; font-size:20px; color:{T['text']};
    padding:2px 10px; border:1px solid {T['card_border']}; border-radius:10px;
  }}
  .mnav summary::-webkit-details-marker {{ display:none; }}
  .mnav .mlinks {{
    position:absolute; right:0; top:42px; display:flex; flex-direction:column;
    gap:4px; min-width:190px; padding:12px; border-radius:14px;
    background:{T['card_grad']}; border:1px solid {T['card_border']};
    box-shadow:0 22px 60px -24px {T['shadow_soft']};
  }}
  .mnav .mlinks a {{
    color:{T['text']}; text-decoration:none; font-size:13px; font-weight:600;
    letter-spacing:.1em; text-transform:uppercase; padding:8px 10px; border-radius:8px;
  }}
  .mnav .mlinks a:hover {{ background:{C1}22; color:{C1}; }}
  @media (max-width:820px) {{
    .nav .links {{ display:none; }}
    .nav .cv-btn {{ display:none; }}
    .mnav {{ display:block; }}
    .nav .brand {{ font-size:16px; }}
    .nav-inner {{ padding-right:96px; }}
    .block-container {{ padding-left:.9rem; padding-right:.9rem; padding-top:4.2rem; }}
    .sec {{ margin:40px 0 8px; gap:12px; }}
    .sec h2 {{ font-size:24px; }}
    .sec .kick {{ font-size:10px; }}
    .about {{ padding:20px 18px; font-size:15px; }}
    .stat .v {{ font-size:26px; }}
    .marquee .mi {{ font-size:12px; letter-spacing:.2em; margin:0 10px; }}
    .contact h3 {{ font-size:26px; }}
    .btn {{ padding:11px 22px; font-size:13px; }}
    .pr {{ padding:20px 18px; }}
    [data-testid="stCheckbox"] {{ top:12px; right:64px; }}
  }}

  /* accessibility: honour reduced-motion preferences */
  @media (prefers-reduced-motion: reduce) {{
    *, *::before, *::after {{
      animation-duration:.01ms !important; animation-iteration-count:1 !important;
      transition-duration:.01ms !important;
    }}
  }}

  /* theme toggle lives in the nav, beside Contact */
  [data-testid="stCheckbox"] {{
    position:fixed; top:11px; right:max(20px, calc((100vw - 1200px)/2 + 12px));
    z-index:1002; margin:0 !important;
  }}
  [data-testid="stWidgetLabel"] p {{ color:{T['muted']} !important; font-size:12px; }}
  .nav-inner {{ padding-right:120px; }}

  ::-webkit-scrollbar {{ width:9px; }}
  ::-webkit-scrollbar-track {{ background:{T['bg']}; }}
  ::-webkit-scrollbar-thumb {{
    background:linear-gradient({C1}, {C2}); border-radius:99px;
  }}

  /* ------- section headers ------- */
  .sec {{
    display:flex; align-items:center; gap:18px; margin:64px 0 8px;
    animation:secIn .9s ease backwards;
  }}
  .sec .num {{
    font-family:monospace; color:{C2}; font-size:15px; letter-spacing:.2em;
  }}
  .sec h2 {{
    margin:0; font-size:34px; font-weight:800;
    background:linear-gradient(90deg, {T['header_from']}, {C1});
    -webkit-background-clip:text; background-clip:text; color:transparent;
  }}
  .sec .line {{
    flex:1; height:1px;
    background:linear-gradient(90deg, {C1}88, transparent);
  }}
  @keyframes secIn {{ from {{ opacity:0; transform:translateX(-30px); }} }}

  /* ------- stat tiles ------- */
  .stats {{ display:grid; grid-template-columns:repeat(auto-fit, minmax(160px,1fr)); gap:18px; margin-top:-6px; }}
  .stat {{
    text-align:center; padding:22px 10px; border-radius:16px;
    background:{T['card_bg']}; border:1px solid {T['card_border']};
    backdrop-filter:blur(8px); transition:all .3s ease;
    box-shadow:0 8px 26px -16px {T['shadow_soft']};
    animation:floatIn .8s ease backwards;
  }}
  .stat:nth-child(2) {{ animation-delay:.12s; }} .stat:nth-child(3) {{ animation-delay:.24s; }}
  .stat:nth-child(4) {{ animation-delay:.36s; }}
  .stat:hover {{ transform:translateY(-6px); border-color:{C1}; box-shadow:0 14px 40px -18px {C1}; }}
  .stat .v {{
    font-size:34px; font-weight:800;
    background:linear-gradient(90deg,{C1},{C2});
    -webkit-background-clip:text; background-clip:text; color:transparent;
  }}
  .stat .k {{ color:{T['muted']}; font-size:12.5px; letter-spacing:.18em; text-transform:uppercase; margin-top:6px; }}
  @keyframes floatIn {{ from {{ opacity:0; transform:translateY(28px); }} }}

  /* ------- about ------- */
  .about {{
    font-size:17px; line-height:1.85; color:{T['text']};
    background:{T['card_bg']}; border:1px solid {T['card_border']};
    border-left:3px solid {C1}; border-radius:14px; padding:26px 30px;
    box-shadow:0 8px 26px -16px {T['shadow_soft']};
    animation:floatIn .9s ease backwards;
  }}

  /* ------- timeline ------- */
  .tl {{ position:relative; margin:26px 0 0 14px; padding-left:34px;
    border-left:2px solid {C1}55; }}
  .tl-item {{
    position:relative; margin-bottom:34px; padding:24px 28px; border-radius:16px;
    background:{T['card_grad']};
    border:1px solid {T['card_border']};
    box-shadow:0 10px 30px -18px {T['shadow_soft']};
    transition:all .3s ease; animation:tlIn .8s ease backwards;
  }}
  .tl-item:nth-child(2) {{ animation-delay:.18s; }} .tl-item:nth-child(3) {{ animation-delay:.36s; }}
  @keyframes tlIn {{ from {{ opacity:0; transform:translateX(46px); }} }}
  .tl-item:hover {{ border-color:{C2}; transform:translateX(6px);
    box-shadow:0 18px 50px -22px {C2}; }}
  .tl-item::before {{
    content:''; position:absolute; left:-45px; top:30px; width:16px; height:16px;
    border-radius:50%; background:{C1};
    box-shadow:0 0 0 5px {C1}30, 0 0 22px {C1};
    animation:pulse 2.4s ease-in-out infinite;
  }}
  @keyframes pulse {{ 50% {{ box-shadow:0 0 0 10px {C1}10, 0 0 30px {C1}; }} }}
  .tl-role {{ font-size:21px; font-weight:700; color:{T['text']}; }}
  .tl-co {{ color:{C1}; font-weight:600; }}
  .tl-meta {{ color:{T['muted']}; font-size:13px; margin:4px 0 12px; letter-spacing:.06em; }}
  .tl-item ul {{ margin:0; padding-left:20px; }}
  .tl-item li {{ color:{T['muted']}; font-size:14.5px; line-height:1.7; margin-bottom:7px; }}
  .tags {{ margin-top:14px; }}
  .tag {{
    display:inline-block; font-size:11.5px; color:{T['chip_text']}; padding:3px 12px; margin:0 7px 7px 0;
    border-radius:99px; border:1px solid {C1}59; background:{C1}10;
  }}

  /* ------- skill bars ------- */
  .skill-cat {{ color:{C2}; font-size:13px; letter-spacing:.28em; text-transform:uppercase;
    margin:26px 0 14px; font-weight:700; }}
  .sk {{ margin-bottom:15px; }}
  .sk .row {{ display:flex; justify-content:space-between; font-size:13.5px; color:{T['text']}; margin-bottom:6px; }}
  .sk .pct {{ color:{C1}; font-family:monospace; }}
  .bar {{ height:7px; background:{T['card_border']}; border-radius:99px; overflow:hidden; }}
  .fill {{
    height:100%; border-radius:99px;
    background:linear-gradient(90deg, {C1}, {C2});
    box-shadow:0 0 12px {C1}90;
    animation:grow 1.6s cubic-bezier(.2,.8,.2,1) backwards;
  }}
  @keyframes grow {{ from {{ width:0 !important; }} }}

  /* ------- education / cert cards ------- */
  .edu {{
    padding:24px 28px; border-radius:16px; margin-bottom:16px;
    background:{T['card_bg']}; border:1px solid {T['card_border']};
    box-shadow:0 8px 26px -16px {T['shadow_soft']};
    transition:all .3s; animation:floatIn .8s ease backwards;
  }}
  .edu:hover {{ border-color:{C3}; box-shadow:0 14px 44px -20px {C3}; transform:translateY(-4px); }}
  .edu .d {{ font-size:19px; font-weight:700; color:{T['text']}; }}
  .edu .s {{ color:{C3}; font-weight:600; margin-top:2px; }}
  .edu .m {{ color:{T['muted']}; font-size:13px; margin-top:4px; }}
  .cert {{
    display:flex; gap:12px; align-items:center; padding:14px 20px; margin-bottom:12px;
    border-radius:12px; background:{T['card_bg']}; border:1px solid {T['card_border']};
    color:{T['text']}; font-size:14.5px; transition:all .3s;
  }}
  .cert:hover {{ border-color:{C1}; transform:translateX(6px); }}

  /* ------- contact ------- */
  .contact {{
    text-align:center; padding:56px 20px 30px; margin-top:70px;
    border-top:1px solid {T['card_border']};
  }}
  .contact h3 {{
    font-size:36px; font-weight:800; margin:0 0 10px;
    background:linear-gradient(90deg,{C1},{C2},{C3});
    background-size:200% 100%;
    -webkit-background-clip:text; background-clip:text; color:transparent;
    animation:shineTxt 5s linear infinite;
  }}
  @keyframes shineTxt {{ to {{ background-position:200% 0; }} }}
  .contact p {{ color:{T['muted']}; max-width:520px; margin:0 auto 28px; line-height:1.7; }}
  .btns {{ display:flex; gap:18px; justify-content:center; flex-wrap:wrap; }}
  .btn {{
    padding:13px 34px; border-radius:99px; text-decoration:none; font-weight:700;
    letter-spacing:.06em; font-size:14.5px; transition:all .3s ease;
  }}
  .btn.solid {{ color:#ffffff; background:linear-gradient(90deg,{C1},{C2});
    box-shadow:0 10px 34px -12px {C2}; }}
  .btn.solid:hover {{ transform:translateY(-4px) scale(1.04); box-shadow:0 16px 44px -12px {C1}; }}
  .btn.ghost {{ color:{C1}; border:1.5px solid {C1}; }}
  .btn.ghost:hover {{ background:{C1}18; box-shadow:0 0 26px -6px {C1};
    transform:translateY(-4px); }}
  /* animated social icon buttons — transparent, single row */
  .iconrow {{ display:flex; gap:22px; justify-content:center; flex-wrap:nowrap; margin-top:6px; }}
  .iconbtn {{
    position:relative; width:48px; height:48px; border-radius:14px;
    display:flex; align-items:center; justify-content:center;
    color:{T['text']} !important; text-decoration:none !important;
    border:none; background:transparent;
    transition:transform .32s cubic-bezier(.2,.8,.2,1), color .3s;
  }}
  .iconbtn .ic {{ display:flex; animation:iconFloat 4s ease-in-out infinite; }}
  .iconbtn:nth-child(2) .ic {{ animation-delay:.5s; }}
  .iconbtn:nth-child(3) .ic {{ animation-delay:1s; }}
  .iconbtn:nth-child(4) .ic {{ animation-delay:1.5s; }}
  .iconbtn:nth-child(5) .ic {{ animation-delay:2s; }}
  .iconbtn .ic svg {{ width:27px; height:27px;
    transition:transform .35s cubic-bezier(.2,.8,.3,1.3), filter .3s; }}
  .iconbtn:hover {{ transform:translateY(-7px) scale(1.1); color:var(--b) !important; }}
  .iconbtn:hover .ic svg {{ transform:rotate(-8deg) scale(1.12);
    filter:drop-shadow(0 6px 14px var(--b)); }}
  .iconbtn .tip {{
    position:absolute; bottom:-28px; left:50%; transform:translateX(-50%) translateY(4px);
    white-space:nowrap; font-size:11px; font-weight:700; letter-spacing:.03em;
    padding:4px 10px; border-radius:8px; background:{T['text']}; color:{T['bg']};
    opacity:0; pointer-events:none; transition:opacity .25s, transform .25s;
  }}
  .iconbtn:hover .tip {{ opacity:1; transform:translateX(-50%) translateY(0); }}
  @keyframes iconFloat {{ 0%,100%{{ transform:translateY(0); }} 50%{{ transform:translateY(-5px); }} }}
  @media (max-width:560px) {{
    .iconrow {{ gap:12px; }}
    .iconbtn {{ width:44px; height:44px; }}
    .iconbtn .ic svg {{ width:24px; height:24px; }}
  }}
  .foot {{ color:{T['faint']}; font-size:12.5px; margin-top:40px; letter-spacing:.08em; }}
</style>
""",
    unsafe_allow_html=True,
)


def section(num: str, title: str, anchor: str = "", kicker: str = ""):
    import re

    anchor_html = f'<span class="anchor" id="{anchor}"></span>' if anchor else ""
    kicker = re.sub(r"Chapter \d+ · ", "", kicker)  # no numbering anywhere
    kicker_html = f'<span class="kick">{kicker}</span>' if kicker else ""
    ghost = title.split(" ")[0].upper()
    st.markdown(
        f'{anchor_html}<div class="sec"><span class="ghost">{ghost}</span>'
        f"<h2>{kicker_html}{title}</h2>"
        f'<span class="line"></span></div>',
        unsafe_allow_html=True,
    )


# ================================================================== STICKY NAV
_nav_items = [
    ("About", "about"), ("Experience", "experience"), ("Impact", "impact"),
    ("Projects", "projects"), ("Beliefs", "beliefs"), ("Skills", "skills"),
    ("Education", "education"), ("Contact", "contact"),
]
_nav_links = "".join(f'<a href="#{a}" data-target="{a}">{label}</a>' for label, a in _nav_items)
st.markdown(
    f"""
<div class="progress"></div>
<div class="nav"><div class="nav-inner">
  <a class="brand" href="#top">Soumyajit Basak</a>
  <div class="links">{_nav_links}</div>
  <a class="cv-btn" href="{_CV_HREF}" download="Soumyajit_Basak_Resume.pdf" target="_blank">Download CV ↓</a>
  <details class="mnav"><summary>☰</summary>
    <div class="mlinks">{_nav_links}
      <a href="{_CV_HREF}" download="Soumyajit_Basak_Resume.pdf" target="_blank">⬇ Download CV</a>
    </div>
  </details>
</div></div>
<span class="anchor" id="top"></span>
""",
    unsafe_allow_html=True,
)

# scroll-spy: highlight the nav link for whichever section is in view.
# Runs inside a same-origin srcdoc iframe and drives the parent document.
import streamlit.components.v1 as _components

_components.html(
    """
<script>
const doc = window.parent.document;
function spy() {
  const links = [...doc.querySelectorAll('.nav .links a[data-target]')];
  if (!links.length) return;
  let bestId = null, bestTop = -Infinity;
  links.forEach(a => {
    const el = doc.getElementById(a.dataset.target);
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top <= 150 && top > bestTop) { bestTop = top; bestId = a.dataset.target; }
  });
  if (bestId === null) bestId = links[0].dataset.target;   // above the first section
  links.forEach(a => a.classList.toggle('active', a.dataset.target === bestId));
}
setInterval(spy, 250);
spy();
</script>
""",
    height=0,
)

# ================================================================== 1 · HERO (3D)
embed(
    viz3d.hero_html(PROFILE["name"], PROFILE["typed_roles"], PROFILE["location"], T),
    640,
)

# ================================================================== marquee
_mq = "".join(
    f'<span class="mi">{m}</span><span class="ms">✳</span>' for m in PROFILE["marquee"]
)
st.markdown(
    f'<div class="marquee"><div class="track">{_mq}{_mq}</div></div>',
    unsafe_allow_html=True,
)

# ================================================================== stat strip
_stat_tiles = "".join(
    f'<div class="stat"><div class="v">{v}</div><div class="k">{k}</div></div>'
    for v, k in PROFILE["stats"]
)
st.markdown(f'<div class="stats">{_stat_tiles}</div>', unsafe_allow_html=True)

# ================================================================== 2 · ABOUT
section("01", "About Me", anchor="about", kicker="Chapter 01 · Curiosity to systems")
about_html = PROFILE["about"].replace("\n\n", "<br/><br/>")
st.markdown(f'<div class="about">{about_html}</div>', unsafe_allow_html=True)

# ================================================================== AI CORE interlude
embed(viz3d.ai_core_html(T), 445, fit="fixed")

# ================================================================== 3 · EXPERIENCE (collapsible bands)
section("02", "Experience", anchor="experience", kicker="Chapter 02 · The journey so far")
st.markdown(
    f'<div style="color:{T["faint"]};font-family:monospace;font-size:11.5px;'
    'letter-spacing:.2em;margin:-2px 0 14px;">▸ KEEP SCROLLING — EACH ROLE OPENS AS IT REACHES YOU</div>',
    unsafe_allow_html=True,
)
embed(
    viz3d.experience_html(PROFILE["experience"]),
    viz3d.experience_height(PROFILE["experience"]),
)

# clients showcased separately — an auto-playing slideshow instead of names
st.markdown(
    f'<div style="color:{T["faint"]};font-family:monospace;font-size:11.5px;'
    'letter-spacing:.2em;margin:20px 0 12px;">▸ CLIENTS SERVED</div>',
    unsafe_allow_html=True,
)
embed(viz3d.clients_html(PROFILE["clients"]), 350)

# ================================================================== 4 · PROJECTS (3D tilt)
section("03", "Impact", anchor="impact", kicker="Chapter 03 · Outcomes, quantified")
embed(viz3d.impact_html(PROFILE["impact"], T), viz3d.impact_height(PROFILE["impact"]))

# ================================================================== 4 · PROJECTS (3D tilt)
section("04", "Featured Systems", anchor="projects", kicker="Chapter 04 · Things I've built")
embed(
    viz3d.projects_html(PROFILE["projects"], T),
    viz3d.projects_height(PROFILE["projects"]),
)

# ================================================================== 5 · SKILLS (bars + 3D globe)
section("05", "What I Believe", anchor="beliefs", kicker="Chapter 05 · Operating principles")
_prin = "".join(
    f'<div class="pr"><div class="star">✳</div><div class="pt">{t}</div><div class="pd">{d}</div></div>'
    for t, d in PROFILE["principles"]
)
st.markdown(f'<div class="prin">{_prin}</div>', unsafe_allow_html=True)

# ================================================================== 6 · SKILLS (bars + 3D globe)
section("06", "Skills", anchor="skills", kicker="Chapter 06 · The toolkit")
col_bars, col_globe = st.columns([1.05, 1])

with col_bars:
    bars = ""
    delay = 0.0
    for cat, skills in PROFILE["skills"].items():
        bars += f'<div class="skill-cat">▸ {cat}</div>'
        for name, pct in skills:
            bars += f"""
            <div class="sk">
              <div class="row"><span>{name}</span><span class="pct">{pct}%</span></div>
              <div class="bar"><div class="fill" style="width:{pct}%; animation-delay:{delay:.2f}s"></div></div>
            </div>"""
            delay += 0.08
    st.markdown(bars, unsafe_allow_html=True)

with col_globe:
    embed(viz3d.globe_html(PROFILE["globe_skills"], T), 430, fit="fixed")
    st.markdown(
        f'<div style="text-align:center;color:{T["faint"]};font-size:12px;letter-spacing:.15em;">'
        "DRAG THE GLOBE ✦ IT SPINS BACK</div>",
        unsafe_allow_html=True,
    )

# ================================================================== 6 · EDUCATION, CERTS & HONORS
section("07", "Education, Certifications & Honors", anchor="education", kicker="Chapter 07 · Foundations")
col_edu, col_cert = st.columns([1.2, 1])
with col_edu:
    for e in PROFILE["education"]:
        st.markdown(
            f"""<div class="edu">
              <div class="d">🎓 {e['degree']}</div>
              <div class="s">{e['school']}</div>
              <div class="m">{e['period']} · {e['detail']}</div>
            </div>""",
            unsafe_allow_html=True,
        )
    if PROFILE.get("publications"):
        st.markdown('<div class="skill-cat">▸ Publications & Open Source</div>', unsafe_allow_html=True)
        for pub in PROFILE["publications"]:
            st.markdown(f'<div class="cert">📄 <span>{pub}</span></div>', unsafe_allow_html=True)
with col_cert:
    st.markdown('<div class="skill-cat">▸ Certifications</div>', unsafe_allow_html=True)
    for c in PROFILE["certifications"]:
        st.markdown(f'<div class="cert">🏅 <span>{c}</span></div>', unsafe_allow_html=True)
    if PROFILE.get("honors"):
        st.markdown('<div class="skill-cat">▸ Honors & Awards</div>', unsafe_allow_html=True)
        for h in PROFILE["honors"]:
            st.markdown(f'<div class="cert">🏆 <span>{h}</span></div>', unsafe_allow_html=True)

# ================================================================== giant CTA — LET'S + rotating word
st.markdown(
    """
<div class="cta-let">
  <span class="fixed">LET'S</span>
  <span class="swap">
    <span class="w">TALK</span>
    <span class="w">BUILD</span>
    <span class="w">OPTIMIZE</span>
  </span>
</div>
""",
    unsafe_allow_html=True,
)

# ================================================================== GOT A VISION
_wa = "https://wa.me/917003178047"
_wa_chat = _wa + "?text=" + "Hi%20Soumyajit%2C%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20chat.%20I%E2%80%99d%20be%20glad%20to%20connect%20and%20discuss%20potential%20opportunities%20or%20areas%20of%20mutual%20interest.%0APlease%20let%20me%20know%20a%20convenient%20time%20for%20us%20to%20connect."
_wa_call = _wa + "?text=" + "Hi%20Soumyajit%2C%20please%20call%20me%20back%20%E2%80%94%20I%27d%20like%20to%20discuss%20a%20project."


def _words(text: str, base: float, per: float) -> str:
    out = ""
    for i, w in enumerate(text.split(" ")):
        out += f'<span class="w"><span style="animation-delay:{base + i * per:.2f}s">{w}&nbsp;</span></span>'
    return out


_vh = _words("Got a Vision? Let's Bring It to Life!", 0.0, 0.06)
_vp1 = _words("I'm always excited to collaborate on bold ideas, innovative products, and meaningful AI solutions.", 0.5, 0.022)
_vp2 = _words("Whether you're starting from scratch, refining an existing concept, or looking to turn an idea into a production-ready solution — let's build something remarkable together.", 0.9, 0.018)
st.markdown(
    f"""
<div class="vision">
  <h3>{_vh}</h3>
  <p>{_vp1}<br/>{_vp2}</p>
  <div class="vlinks">
    <a class="vlink" href="{_wa_chat}" target="_blank">Chat on WhatsApp <span class="arr">↗</span></a>
    <a class="vlink" href="{_wa_call}" target="_blank">Request a Callback <span class="arr">↗</span></a>
  </div>
</div>
""",
    unsafe_allow_html=True,
)
# trigger the word reveal when the block scrolls into view
_components.html(
    """
<script>
const doc = window.parent.document;
const v = doc.querySelector('.vision');
if (v) {
  const io = new IntersectionObserver((es) => {
    es.forEach(e => { if (e.isIntersecting) { v.classList.add('go'); io.disconnect(); } });
  }, { threshold: 0.2 });
  io.observe(v);
}
</script>
""",
    height=0,
)

# ================================================================== 7 · CONTACT
_ICON_SVG = {
    "email": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/></svg>',
    "linkedin": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    "github": '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.05-1.61-4.05-1.61-.54-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.13-.31-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.63-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.29 0 .32.21.7.82.58C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z"/></svg>',
    "website": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5c2.6 2.7 2.6 16.3 0 19M12 2.5c-2.6 2.7-2.6 16.3 0 19"/></svg>',
    "databreaks": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="9.5" cy="5" rx="6" ry="2.5"/><path d="M3.5 5v6c0 1.38 2.69 2.5 6 2.5"/><path d="M3.5 8c0 1.38 2.69 2.5 6 2.5"/><path d="M15.5 5v4.2"/><path d="M18.4 12.2l.85 2.35 2.35.85-2.35.85-.85 2.35-.85-2.35-2.35-.85 2.35-.85z"/></svg>',
}
# (key, clean label, brand accent) aligned with PROFILE["links"] order
_ICON_META = [
    ("email", "Email", C1),
    ("linkedin", "LinkedIn", C2),
    ("github", "GitHub", C3),
    ("website", "Website", C1),
    ("databreaks", "DatabreaksAI", C2),
]
_btns = "".join(
    f'<a class="iconbtn" style="--b:{brand}" href="{url}"'
    + (' target="_blank"' if not url.startswith("mailto:") else "")
    + f' aria-label="{lbl}"><span class="ic">{_ICON_SVG[key]}</span>'
    + f'<span class="tip">{lbl}</span></a>'
    for (key, lbl, brand), (_, url, _style) in zip(_ICON_META, PROFILE["links"])
)
st.markdown(
    f"""
<span class="anchor" id="contact"></span><div class="contact">
  <h3>Let's Build Something Intelligent</h3>
  <p>{PROFILE['resume_note']}</p>
  <div class="iconrow">{_btns}</div>
  <div class="foot">© 2026 {PROFILE['name']} · Crafted with Streamlit + Three.js ✦</div>
</div>
""",
    unsafe_allow_html=True,
)
