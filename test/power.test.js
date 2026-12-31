import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import Ajv from "ajv/dist/2020.js";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

for (const file of ["plugin.json", "mcp.json"]) {
  test(`${file} matches its published schema`, async () => {
    const data = JSON.parse(read(file));
    const answer = await fetch(data.$schema);
    assert.equal(answer.status, 200);
    const validate = new Ajv({ strict: false }).compile(await answer.json());
    assert.ok(validate(data), JSON.stringify(validate.errors));
  });
}

test("every skill has a name equal to its folder and a description", () => {
  const skills = readdirSync(new URL("skills/", root));
  assert.ok(skills.length > 0);
  for (const skill of skills) {
    const head = read(`skills/${skill}/SKILL.md`).split("---")[1];
    assert.equal(head.match(/^name: (.+)$/m)[1], skill);
    assert.ok(head.match(/^description: (.+)$/m)[1].length <= 1024);
  }
});

test("the overview and the README name only skills that exist", () => {
  for (const file of ["dev.kiro/INSTRUCTIONS.md", "README.md"]) {
    for (const [, name] of read(file).matchAll(/`(?:skills\/)?((?:research|check|hand)-[a-z-]+)`/g)) {
      assert.ok(existsSync(new URL(`skills/${name}/SKILL.md`, root)), name);
    }
  }
});
