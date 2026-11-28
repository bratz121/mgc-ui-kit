"""
Встраивает ресурсы платформы (плитки модулей, знак «ПК», логотипы модулей) в TS-модуль
с data-URI: src/components/platform/assets.ts.

  python scripts/build-assets.py

Зачем: компоненты раздаются через реестр shadcn, а реестр передаёт файлы как текст —
PNG так не перенести. Data-URI работают и во внутренней сети без доступа к CDN.
Исходники лежат в src/assets/platform/ — после их изменения перезапустите скрипт.
"""
import base64
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src/assets/platform")
OUT = os.path.join(ROOT, "src/components/platform/assets.ts")

MIME = {".svg": "image/svg+xml", ".png": "image/png"}


def ident(name: str) -> str:
    base = os.path.splitext(name)[0]
    parts = re.split(r"[^A-Za-z0-9]+", base)
    return parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:] if p)


def uri(path: str) -> str:
    ext = os.path.splitext(path)[1].lower()
    data = open(path, "rb").read()
    if ext == ".svg":
        # SVG компактнее в URL-кодировке, чем в base64
        text = data.decode("utf-8")
        text = re.sub(r">\s+<", "><", text).strip()
        enc = text.replace("%", "%25").replace("#", "%23").replace('"', "'").replace("\n", " ")
        return f"data:{MIME[ext]};charset=utf-8,{enc}"
    return f"data:{MIME[ext]};base64,{base64.b64encode(data).decode('ascii')}"


lines = [
    "// Сгенерировано scripts/build-assets.py — не править руками.",
    "// Плитки модулей (pc_ui_kit), знак «ПК» и логотипы модулей (promo/logos_pk.zip) как data-URI.",
    "",
]
count = 0
for folder, prefix in [(SRC, ""), (os.path.join(SRC, "logos"), "logo-")]:
    for name in sorted(os.listdir(folder)):
        path = os.path.join(folder, name)
        if not os.path.isfile(path) or os.path.splitext(name)[1].lower() not in MIME:
            continue
        lines.append(f'export const {ident(prefix + name)} = "{uri(path)}"')
        count += 1

open(OUT, "w", encoding="utf-8").write("\n".join(lines) + "\n")
print(f"{OUT}: {count} ресурсов, {os.path.getsize(OUT) // 1024} КБ")
