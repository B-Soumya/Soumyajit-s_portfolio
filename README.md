# 🌌 3D Animated Portfolio — Soumyajit Basak

A dark, neon, 3D-animated personal portfolio built with **Streamlit + Three.js**.

## What's inside

- **3D hero** — interactive particle universe with a neon wireframe core, orbiting satellites and mouse-parallax camera, plus a typing headline
- **3D skill globe** — your skills orbiting on a draggable, auto-rotating sphere
- **3D tilt project cards** — cursor-tracking perspective tilt with neon glow
- **Animated timeline** for experience, glowing skill bars, stat tiles, gradient contact section
- **Light / dark themes** — the ☀/🌙 toggle at the top-right re-skins everything, including all three 3D scenes (palettes live in `theme.py`)

## Run it

```bash
pip install -r requirements.txt
streamlit run app.py
```

Then open http://localhost:8501 (Streamlit opens it automatically).

## Put in your real LinkedIn details

Everything shown on the site lives in **`profile_data.py`** — one Python dict.
Search for **`[EDIT]`** markers and replace them with content from your LinkedIn
profile (headline, about, experience bullets, education, certifications, links).
No other file needs to change.

Tip: on LinkedIn, go to your profile → **More → Save to PDF** to get all your
details in one document you can copy from.

## Files

| File | Purpose |
|---|---|
| `app.py` | Page layout, sections, global CSS animations, theme toggle |
| `profile_data.py` | **Your content — the only file to edit** |
| `viz3d.py` | Three.js scenes (hero, skill globe, tilt cards) |
| `theme.py` | Light & dark colour palettes (page + 3D) |

Note: the 3D scenes load Three.js from the cdnjs CDN, so an internet connection
is needed when viewing the site.
