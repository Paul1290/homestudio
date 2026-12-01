"""Read-only inventory of upstream integration identifiers before staging a fork."""
from pathlib import Path
import re
import json

ROOT = Path(__file__).resolve().parents[2]
PATTERNS = {
    "namespace": re.compile(r"neonplan3d|floorplan_3d|NeonPlanAsk|neonplan_who", re.I),
    "external_url": re.compile(r"https?://[^\s\"'<>]+"),
    "registration": re.compile(r"customElements\.define|websocket_command|register_view|async_register_panel|localStorage|sessionStorage|indexedDB"),
}
SUFFIXES = {".py", ".ts", ".js", ".mjs", ".json", ".yaml", ".yml"}

def inventory():
    results = []
    for base in ("custom_components/neonplan3d", "frontend/src", "frontend/build.mjs", "hacs.json"):
        root = ROOT / base
        for path in sorted(root.rglob("*") if root.is_dir() else [root]):
            if not path.is_file() or path.suffix not in SUFFIXES:
                continue
            if "frontend" in path.relative_to(ROOT).parts[1:3] and path.relative_to(ROOT).parts[0] == "custom_components":
                continue
            for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
                matches = {key: sorted(set(m.group(0) for m in pattern.finditer(line))) for key, pattern in PATTERNS.items()}
                matches = {key: value for key, value in matches.items() if value}
                if matches:
                    results.append({"path": path.relative_to(ROOT).as_posix(), "line": number, "matches": matches})
    return results

if __name__ == "__main__":
    print(json.dumps(inventory(), indent=2, ensure_ascii=False))
