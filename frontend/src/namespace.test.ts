import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

test("frontend transport and custom elements use the HomeStudio namespace", () => {
  const backend = files(join(root, "custom_components/homestudio"))
    .filter(path => path.endsWith(".py"))
    .map(path => readFileSync(path, "utf8")).join("\n");
  const commands = new Set(Array.from(backend.matchAll(/["'](?:homestudio|\{DOMAIN\})\/([\w/]+)["']/g), m => "homestudio/" + m[1]));
  assert.ok(commands.size > 30);
  for (const path of files(join(root, "frontend/src")).filter(path => /\.[jt]s$/.test(path) && !path.endsWith(".test.ts"))) {
    const source = readFileSync(path, "utf8");
    assert.doesNotMatch(source, /["'`]neonplan3d\//, path);
    assert.doesNotMatch(source, /callService\(["']neonplan3d["']/, path);
    assert.doesNotMatch(source, /customElements\.define\(["'](?:neonplan3d-|fp3d-)/, path);
    for (const match of source.matchAll(/["'](homestudio\/[\w/]+)["']/g)) {
      assert.ok(commands.has(match[1]), path + ": unknown backend command " + match[1]);
    }
  }
});
