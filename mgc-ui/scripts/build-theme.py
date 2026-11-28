"""
Сборка темы MGC в формате tweakcn / shadcn registry из src/styles/tokens.css.

  python scripts/build-theme.py

Результат:
  public/r/mgc.json         — registry:style для `npx shadcn add https://<сайт>/r/mgc.json`
  public/r/mgc-tweakcn.css  — CSS для tweakcn → Import (редактор https://tweakcn.com/editor/theme)

Источник правды — tokens.css; эти файлы руками не правим.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, "src/styles/tokens.css"), encoding="utf-8").read()
src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)


def block(sel):
    i = src.index(sel + " {")
    j = src.index("\n}", i)
    return dict(re.findall(r"--([\w-]+):\s*([^;]+);", src[i:j]))


root, dark = block(":root"), block(".dark")


def resolve(v, env):
    for _ in range(6):
        v = re.sub(r"var\(--([\w-]+)\)", lambda m: env.get(m.group(1), root.get(m.group(1), m.group(0))), v)
    return v.strip()


COLORS = [
    "background", "foreground", "card", "card-foreground", "popover", "popover-foreground",
    "primary", "primary-foreground", "secondary", "secondary-foreground", "muted", "muted-foreground",
    "accent", "accent-foreground", "destructive", "destructive-foreground", "border", "input", "ring",
    "chart-1", "chart-2", "chart-3", "chart-4", "chart-5",
    "sidebar", "sidebar-foreground", "sidebar-primary", "sidebar-primary-foreground",
    "sidebar-accent", "sidebar-accent-foreground", "sidebar-border", "sidebar-ring",
]
# Акцент меню = акцент модуля (modules.css); в теме — платформенный красный.
SIDEBAR_PRIMARY = {
    "light": {"sidebar-primary": "oklch(0.720 0.174 29.2)", "sidebar-primary-foreground": "oklch(0.2 0 0)"},
    "dark": {"sidebar-primary": "oklch(0.720 0.174 29.2)", "sidebar-primary-foreground": "oklch(0.2 0 0)"},
}
FONTS = {
    "font-sans": '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
    "font-serif": '"IBM Plex Serif", ui-serif, Georgia, serif',
    "font-mono": '"IBM Plex Mono", ui-monospace, monospace',
}
SHADOW = ["shadow-color", "shadow-opacity", "shadow-blur", "shadow-spread", "shadow-offset-x", "shadow-offset-y",
          "shadow-2xs", "shadow-xs", "shadow-sm", "shadow", "shadow-md", "shadow-lg", "shadow-xl", "shadow-2xl"]


def scheme(name, env):
    out = {}
    for k in COLORS:
        out[k] = SIDEBAR_PRIMARY[name].get(k) or resolve(env.get(k) or root[k], env if name == "dark" else root)
    out.update(FONTS)
    out["radius"] = root["radius"]
    for k in SHADOW:
        out[k] = (env.get(k) or root[k]).strip()
    out["tracking-normal"] = root["tracking-normal"]
    out["spacing"] = root["spacing"]
    return out


light, darkv = scheme("light", root), scheme("dark", dark)

registry = {
    "$schema": "https://ui.shadcn.com/schema/registry-item.json",
    "name": "mgc",
    "type": "registry:style",
    "title": "MGC GROUP — Графит",
    "description": "Тема UI-кита MGC GROUP: брендбук, графитовое меню, радиус 6px, графитовые тени, IBM Plex.",
    "css": {"@layer base": {"body": {"letter-spacing": "var(--tracking-normal)"}}},
    "cssVars": {
        "theme": {
            **FONTS,
            "radius": root["radius"],
            "tracking-tighter": "calc(var(--tracking-normal) - 0.03em)",
            "tracking-tight": "calc(var(--tracking-normal) - 0.015em)",
            "tracking-wide": "calc(var(--tracking-normal) + 0.025em)",
            "tracking-wider": "calc(var(--tracking-normal) + 0.06em)",
            "tracking-widest": "calc(var(--tracking-normal) + 0.1em)",
        },
        "light": light,
        "dark": darkv,
    },
}

os.makedirs(os.path.join(ROOT, "public/r"), exist_ok=True)
with open(os.path.join(ROOT, "public/r/mgc.json"), "w", encoding="utf-8") as f:
    json.dump(registry, f, ensure_ascii=False, indent=2)


def css(sel, d):
    return sel + " {\n" + "\n".join(f"  --{k}: {v};" for k, v in d.items()) + "\n}"


with open(os.path.join(ROOT, "public/r/mgc-tweakcn.css"), "w", encoding="utf-8") as f:
    f.write("/* Тема MGC «Графит» — tweakcn → Import. Сгенерировано scripts/build-theme.py */\n")
    f.write(css(":root", light) + "\n\n" + css(".dark", darkv) + "\n")

print("public/r/mgc.json, public/r/mgc-tweakcn.css —", len(light), "переменных на схему")
