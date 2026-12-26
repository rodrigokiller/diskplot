import assert from "node:assert/strict";
import { test } from "node:test";
import { resolve } from "node:path";
import { launchRoot } from "./cli";

const cwd = resolve("projects", "diskplot");

test("no folder opens the start screen, including in development", () => {
  assert.equal(launchRoot(["Diskplot.exe"], cwd), undefined);
  assert.equal(launchRoot(["electron", ".", "--inspect=9229"], cwd, true), undefined);
});

test("relative folders use the launching terminal's working directory", () => {
  assert.equal(launchRoot(["Diskplot.exe", "."], cwd), cwd);
  assert.equal(launchRoot(["electron", ".", ".."], cwd, true), resolve(cwd, ".."));
  assert.equal(launchRoot(["Diskplot.exe", "--no-sandbox", "Café photos #1"], cwd), resolve(cwd, "Café photos #1"));
});

test("absolute folders are independent of the working directory", () => {
  assert.equal(launchRoot(["Diskplot.exe", cwd], resolve("elsewhere")), cwd);
});

test("Windows drive roots and network shares", { skip: process.platform !== "win32" }, () => {
  for (const path of ["D:\\", "\\\\server\\share\\folder"]) {
    assert.equal(launchRoot(["Diskplot.exe", path], cwd), path);
  }
});
