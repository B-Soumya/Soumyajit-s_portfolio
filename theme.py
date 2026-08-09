"""
Light / dark theme palettes — built on the editorial palette:
white · off-white · tan (#e0cbbb) · olive (#767263) · black (#0d0d0b).
Both app.py (page CSS) and viz3d.py (3D scenes) read from here.
"""

THEMES = {
    "dark": {
        # accents (tan → warm brown → olive on near-black)
        "c1": "#e0cbbb",   # tan
        "c2": "#b0906f",   # warm brown
        "c3": "#767263",   # olive
        # page
        "bg": "#0d0d0b",
        "bg_css": (
            "radial-gradient(ellipse 80% 50% at 20% -10%, rgba(224,203,187,.07), transparent),"
            "radial-gradient(ellipse 60% 40% at 90% 10%, rgba(118,114,99,.08), transparent),"
            "radial-gradient(ellipse 70% 50% at 50% 110%, rgba(176,144,111,.06), transparent),"
            "#0d0d0b"
        ),
        "text": "#eeece4",
        "muted": "#b7b2a3",
        "faint": "#847f6e",
        "card_bg": "rgba(238,236,228,.055)",
        "card_border": "rgba(238,236,228,.14)",
        "card_grad": "linear-gradient(145deg, rgba(28,27,22,.97), rgba(13,13,11,.97))",
        "header_from": "#ffffff",
        "chip_text": "#e7e3d7",
        "shadow_soft": "rgba(0,0,0,.55)",
        # 3D scene
        "star_colors": [0xE0CBBB, 0xB0906F, 0xF5F2E9],
        "star_opacity": 0.8,
        "additive": True,
        "fog": 0x0D0D0B,
        "wire1": 0xE0CBBB, "wire2": 0xB0906F, "wire3": 0x767263,
        "wire_opacity": 0.55,
        "globe_wire": 0x3A3830,
        "globe_label_colors": ["#e0cbbb", "#b0906f", "#a8a494", "#d8d3c4", "#8f8a77"],
        "hero_text": "#eeece4",
        "hero_muted": "#b7b2a3",
        "halo": "rgba(224,203,187,.14)",
        "pill_bg": "rgba(20,19,16,.6)",
        "pill_border": "rgba(238,236,228,.16)",
        "vignette": "radial-gradient(ellipse 95% 85% at 50% 42%, transparent 62%, rgba(6,6,4,.3))",
    },
    "light": {
        # accents (olive → brown → ink on paper)
        "c1": "#6b6754",   # olive (deepened for contrast)
        "c2": "#8a6a4e",   # brown-tan (deepened)
        "c3": "#3f3c31",   # dark olive-ink
        # page
        "bg": "#e6e5df",
        "bg_css": (
            "radial-gradient(ellipse 80% 50% at 20% -10%, rgba(224,203,187,.35), transparent),"
            "radial-gradient(ellipse 60% 40% at 90% 10%, rgba(255,255,255,.5), transparent),"
            "radial-gradient(ellipse 70% 50% at 50% 110%, rgba(118,114,99,.12), transparent),"
            "#e6e5df"
        ),
        "text": "#16150f",
        "muted": "#4a4638",
        "faint": "#767263",
        "card_bg": "rgba(255,255,255,.9)",
        "card_border": "rgba(22,21,15,.16)",
        "card_grad": "linear-gradient(145deg, rgba(255,255,255,.98), rgba(240,238,231,.98))",
        "header_from": "#16150f",
        "chip_text": "#2c2a20",
        "shadow_soft": "rgba(70,66,52,.3)",
        # 3D scene
        "star_colors": [0x6B6754, 0x8A6A4E, 0x3F3C31],
        "star_opacity": 0.55,
        "additive": False,
        "fog": 0xE6E5DF,
        "wire1": 0x6B6754, "wire2": 0x8A6A4E, "wire3": 0x3F3C31,
        "wire_opacity": 0.75,
        "globe_wire": 0xC9C5B6,
        "globe_label_colors": ["#6b6754", "#8a6a4e", "#3f3c31", "#57735a", "#7a5a3a"],
        "hero_text": "#16150f",
        "hero_muted": "#4a4638",
        "halo": "rgba(255,255,255,.85)",
        "pill_bg": "rgba(255,255,255,.7)",
        "pill_border": "rgba(22,21,15,.15)",
        "vignette": "none",
    },
}
