// Runs every episode file and checks that it finishes without an error.
import { test } from "node:test";
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const files = readdirSync(".", { recursive: true })
  .filter((f) => /(^|\/)ep\d\d(-build)?\.mjs$/.test(f))
  .sort();

for (const file of files) {
  test(`${file} runs`, () => {
    execFileSync(process.execPath, [file], { cwd: ".", stdio: "pipe" });
  });
}
