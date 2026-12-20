import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const app = readFileSync(join(root, "enzyme-simulator", "index.html"), "utf8");
const css = readFileSync(join(root, "enzyme-simulator", "app.css"), "utf8");

test("enzyme web app keeps the educational model and working controls", () => {
  for (const id of ["sim", "chartT", "chartS", "temp", "subs", "ph", "seed", "speed", "playBtn", "resetBtn", "logBtn", "csvBtn", "fullscreenBtn", "feedback", "logBody"]) {
    assert.match(app, new RegExp(`id="${id}"`));
  }
  assert.match(app, /교육용 모델/);
  assert.match(app, /실제 실험 데이터가 아닌/);
  assert.match(app, /function theoryRate/);
  assert.match(app, /function downloadCSV/);
  assert.match(app, /function checkPrediction/);
  assert.match(app, /function reset/);
  assert.match(css, /\.workspace-grid/);
  assert.match(css, /@media \(max-width: 720px\)/);
  const source = app.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(source);
  assert.doesNotThrow(() => new Script(source));
});
