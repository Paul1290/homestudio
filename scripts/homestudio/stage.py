"""Generate experimental HomeStudio sources outside the upstream checkout.

Not a release builder: external services and compatibility must be reviewed.
"""
from pathlib import Path
import shutil
import tempfile
import json
import argparse
import re

ROOT = Path(__file__).resolve().parents[2]
TEXT = {".py", ".ts", ".js", ".mjs", ".json", ".yaml", ".yml", ".css", ".html", ".md"}
REPLACEMENTS = (
    ("neonplan3d-backup", "neonplan3d-backup"),
    ("neonplan3d", "homestudio"),
    ("fp3d", "hs3d"),
    ("FP3D", "HS3D"),
    ("Fp3d", "Hs3d"),
    ("floorplan_3d", "homestudio_legacy_unused"),
    ("NeonPlanAsk", "HomeStudioAsk"),
    ("neonplan_who", "homestudio_who"),
    ("NeonPlan 3D", "HomeStudio"),
)

def transform(text):
    # Preserve the backup interchange format, not the runtime namespace.
    pattern = re.compile("|".join(re.escape(old) for old, _ in REPLACEMENTS))
    return pattern.sub(lambda m: dict(REPLACEMENTS)[m.group(0)], text)

def stage(destination):
    destination = destination.resolve()
    if destination.exists() or destination.is_relative_to(ROOT):
        raise ValueError("Choose a new directory outside the repository")
    with tempfile.TemporaryDirectory(dir=destination.parent) as temp:
        work = Path(temp) / "stage"
        work.mkdir()
        shutil.copytree(ROOT / "frontend", work / "frontend", ignore=shutil.ignore_patterns("node_modules"))
        shutil.copytree(ROOT / "custom_components/neonplan3d", work / "custom_components/homestudio", ignore=shutil.ignore_patterns("frontend", "__pycache__"))
        (work / "docs").mkdir()
        for name in ("docs/manual.md", "docs/anleitung.md"):
            shutil.copy2(ROOT / name, work / name)
        for name in ("LICENSE", "hacs.json", "README.md", "CHANGELOG.md", "ROADMAP.md"):
            shutil.copy2(ROOT / name, work / name)
        for path in work.rglob("*"):
            if path.is_file() and path.suffix in TEXT and path.name != "LICENSE":
                path.write_text(transform(path.read_text(encoding="utf-8")), encoding="utf-8")
        backend = work / "custom_components/homestudio"
        storage = backend / "storage.py"
        source = storage.read_text(encoding="utf-8")
        old = "await async_migrate_legacy_stores(self.hass)"
        if source.count(old) != 1:
            raise RuntimeError("Legacy migration changed; review upstream before staging")
        storage.write_text(source.replace(old, "pass  # HomeStudio imports legacy data explicitly"), encoding="utf-8")
        # Disable upstream telemetry at both the state and transport boundaries.
        diagnostics = backend / "diagnostics_report.py"
        source = diagnostics.read_text(encoding="utf-8")
        for old, new in (
            ('return bool(self.state.get("enabled"))', 'return False  # HomeStudio telemetry disabled'),
            ('        if on == self.enabled:', '        on = False\n        if on == self.enabled:'),
            ('        session = async_get_clientsession(self.hass)', '        return False  # No upstream telemetry transport\n        session = async_get_clientsession(self.hass)'),
        ):
            if source.count(old) != 1:
                raise RuntimeError("Diagnostics implementation changed; review required")
            source = source.replace(old, new)
        diagnostics.write_text(source, encoding="utf-8")
        voice = backend / "voice.py"
        source = voice.read_text(encoding="utf-8")
        source = source.replace("(haus|neonplan|neon plan)", "(homestudio|home studio)").replace("(house|neonplan|neon plan)", "(homestudio|home studio)")
        voice.write_text(source, encoding="utf-8")
        # No activation, shop requests or paid preview downloads in the independent alpha.
        license_file = backend / "license.py"
        source = license_file.read_text(encoding="utf-8")
        for old, new in (
            ('    # the shop answers an add-on', '    # the shop answers an add-on'),
            ('    session = async_get_clientsession(hass)\n    headers = {"User-Agent": await _user_agent_of(hass)}', '    raise LicenseError("shop_error", "HomeStudio alpha: shop disabled")\n    session = async_get_clientsession(hass)\n    headers = {"User-Agent": await _user_agent_of(hass)}'),
            ('    now = time.time()\n    if _previews["data"]', '    return {"base": None, "packs": [], "items": []}\n    now = time.time()\n    if _previews["data"]'),
        ):
            if source.count(old) != 1:
                raise RuntimeError("Shop implementation changed; review required")
            source = source.replace(old, new)
        license_file.write_text(source, encoding="utf-8")
        manifest = backend / "manifest.json"
        data = json.loads(manifest.read_text())
        data.update(domain="homestudio", name="HomeStudio", version="0.3.10", codeowners=["@Paul1290"], documentation="https://github.com/Paul1290/homestudio", issue_tracker="https://github.com/Paul1290/homestudio/issues")
        manifest.write_text(json.dumps(data, indent=2) + "\n")
        # Never ship this experimental output before reviewing telemetry,
        # external endpoints, intent collisions and generated frontend bundles.
        (work / "NOT_FOR_INSTALLATION.txt").write_text("Experimental source staging only. Not reviewed, built or tested.\n")
        work.rename(destination)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    stage(parser.parse_args().destination)
