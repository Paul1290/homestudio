import ast
from pathlib import Path
import time
from types import SimpleNamespace
from typing import Any

src = Path("custom_components/homestudio/websocket.py").read_text()
tree = ast.parse(src)
node = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == "_take_part")
env = {"time": time, "Any": Any, "HomeAssistant": object, "websocket_api": SimpleNamespace(ActiveConnection=object), "_SAVE_PARTS": "chunks"}
exec(compile(ast.Module(body=[node], type_ignores=[]), "<chunk test>", "exec"), env)
take = env["_take_part"]
class Connection:
    def __init__(self): self.results = []; self.errors = []
    def send_result(self, i, result): self.results.append(result)
    def send_error(self, i, code, message): self.errors.append(code)
hass = SimpleNamespace(data={})
con = Connection()
def part(index, chunk, total=2, upload="a", type="homestudio/building/save_part", **kwargs):
    return take(hass, con, {"id": 1, "type": type, "upload": upload, "index": index, "total": total, "chunk": chunk, **kwargs})
assert part(0, '{"x":') is None
assert con.results[-1] == {"received": 1}
assert part(1, "1}") == '{"x":1}'
assert not hass.data["chunks"]
assert part(1, "late") is None and con.errors[-1] == "upload_out_of_order"
assert part(0, "a", total=68, plan="main", base_revision=1) is None
assert part(1, "b", total=68, plan="garage", base_revision=1) is None and con.errors[-1] == "upload_out_of_order"
assert part(0, "a", type="homestudio/backup/import_part") is None
assert part(1, "b") is None and con.errors[-1] == "upload_out_of_order"
assert part(0, "backup", total=1, type="homestudio/backup/import_part") == "backup"
assert "ws_backup_import_part," in src and "ws_save_building_part," in src
print("Chunk order, scope, large upload, and backup/plan command registration passed")
