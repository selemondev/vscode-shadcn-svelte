import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { getDirtyStatus } from "./git";

it("passes component directories to Git as literal paths", async () => {
  const cwd = await mkdtemp(join(tmpdir(), "shadcn-git-"));
  try {
    execFileSync("git", ["init", "--quiet"], { cwd });
    const target = join(cwd, "$lib [ui]");
    await mkdir(target);
    await writeFile(join(cwd, "unrelated.txt"), "");
    expect(await getDirtyStatus(cwd, target)).toEqual({ isRepo: true, dirty: false });
    await writeFile(join(target, "button.svelte"), "");
    expect(await getDirtyStatus(cwd, target)).toEqual({ isRepo: true, dirty: true });
  } finally {
    await rm(cwd, { recursive: true });
  }
});
