import { describe, expect, it } from "vitest";
import { join, resolve } from "node:path";

import { scanClaudeInstructions } from "@/src/lib/instructions/scan-claude-instructions";

describe("scanClaudeInstructions", () => {
  it("finds only the global Claude root file", async () => {
    const root = resolve("tests/fixtures/instructions/claude-project");
    const result = await scanClaudeInstructions(root);

    expect(result.assets.some((asset) => asset.path === join(root, "CLAUDE.md") && asset.exists)).toBe(true);
    expect(result.assets).toHaveLength(1);
    expect(result.assets.every((asset) => asset.kind === "main")).toBe(true);
    expect(result.assets.find((asset) => asset.kind === "main")?.scope).toBe("user");
    expect(result.assets.find((asset) => asset.kind === "main")?.isEditable).toBe(true);
    expect(result.summary.ruleFiles).toBe(0);
  });
});
