"""
Генерирует точку входа библиотеки src/lib/index.ts: export * из всех компонентов кита.
Проверяет, что имена экспортов не пересекаются между файлами.

  python scripts/build-lib-entry.py

Запускается автоматически в `npm run build:lib`.
"""
import collections
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GROUPS = [
    ("Базовые компоненты (shadcn/ui, доработаны под MGC)", "components/ui"),
    ("Компоненты MGC", "components/mgc"),
    ("Каркас платформы", "components/platform"),
    ("Мобильные", "components/mobile"),
    ("Бренд", "components/brand"),
]

lines = [
    "/*",
    " * @mgc/ui — UI-кит MGC GROUP. Точка входа библиотеки.",
    ' * Стили: import "@mgc/ui/styles.css" (или "@mgc/ui/theme.css" для проектов с Tailwind v4).',
    " * Сгенерировано scripts/build-lib-entry.py — не править руками.",
    " */",
    "",
    "// CSS не попадает в JS: Vite выносит его в dist/styles.css, потребитель подключает явно.",
    'import "./styles.css"',
    "",
]
# Данные без React: их читают и React-, и Vue-пакет. Наружу их отдаёт компонент (logo.tsx, chart-kit.tsx).
SHARED = {"brand/logo-data.ts", "mgc/nice-ticks.ts", "mgc/time-scale.ts", "mgc/logic.ts", "mgc/qr-encode.ts", "mgc/data-text.ts"}
owners = collections.defaultdict(set)
for title, folder in GROUPS:
    lines.append(f"// {title}")
    for f in sorted(os.listdir(os.path.join(ROOT, "src", folder))):
        if not f.endswith((".ts", ".tsx")):
            continue
        if f"{folder.split('/')[-1]}/{f}" in SHARED:
            continue
        mod = f.rsplit(".", 1)[0]
        src = open(os.path.join(ROOT, "src", folder, f), encoding="utf-8").read()
        for m in re.finditer(r"export\s*\{([^}]*)\}", src):
            for n in m.group(1).split(","):
                n = n.strip().replace("type ", "")
                if n:
                    owners[n.split(" as ")[-1].strip()].add(f"{folder}/{mod}")
        for m in re.finditer(r"export (?:async )?(?:function|const|type|interface|class) (\w+)", src):
            owners[m.group(1)].add(f"{folder}/{mod}")
        lines.append(f'export * from "../{folder}/{mod}"')
    lines.append("")
lines += [
    "// Утилиты",
    'export { useIsMobile } from "../hooks/use-mobile"',
    'export { ThemeProvider, useTheme } from "../components/theme-provider"',
    'export { cn } from "cn"',
    "",
    "// Та же копия, что внутри кита: вторая копия sonner уведомления не покажет",
    'export { toast } from "sonner"',
    'export type { ColumnDef } from "@tanstack/react-table"',
    "",
]

dups = {k: sorted(v) for k, v in owners.items() if len(v) > 1}
if dups:
    print("Пересечение имён экспортов:", dups, file=sys.stderr)
    sys.exit(1)

open(os.path.join(ROOT, "src/lib/index.ts"), "w", encoding="utf-8").write("\n".join(lines))
print(f"src/lib/index.ts: {sum(1 for l in lines if l.startswith('export *'))} модулей, {len(owners)} экспортов")
