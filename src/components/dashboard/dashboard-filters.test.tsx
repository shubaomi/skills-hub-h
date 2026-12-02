// @vitest-environment jsdom
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import type { SkillBoardModel } from "@/src/types/board";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

it("finds a skill by category and recovers from combined filters using the keyboard", async () => {
  vi.stubGlobal("React", React);
  const { DashboardPage } = await import("./dashboard-page");
  const { ToastProvider } = await import("@/src/components/ui/toast");
  const skill = {
    name: "draft-helper", description: "整理提纲", sourcePath: "/fixture/draft", skillFilePath: "/fixture/draft/SKILL.md",
    masterAgentId: "fixture", hasSkillMd: true, updatedAt: "", isCustom: true,
  };
  const model: SkillBoardModel = {
    agents: [], pendingSyncCount: 0,
    categories: [{ id: "writing", name: "内容创作", icon: "", desc: "", color: "#555", order: 0, isPreset: false, keywords: [] }],
    rows: [{ ...skill, categoryIds: ["writing"], cells: [], missingCount: 0, canSync: false, raw: { ...skill, states: [] } }],
  };
  const user = userEvent.setup();
  render(<ToastProvider><DashboardPage model={model} /></ToastProvider>);
  const search = screen.getByRole("textbox", { name: "搜索 Skill" });
  await user.type(search, "创作");
  expect(screen.getByText(skill.name)).toBeTruthy();
  await user.click(screen.getByRole("button", { name: /内容创作/ }));
  const broken = screen.getByRole("button", { name: /异常/ });
  broken.focus();
  await user.keyboard("{Enter}");
  expect(broken.getAttribute("aria-pressed")).toBe("true");
  expect(screen.queryByText(skill.name)).toBeNull();
  await user.click(screen.getByRole("button", { name: "清除全部筛选" }));
  expect(document.activeElement).toBe(search);
  expect((search as HTMLInputElement).value).toBe("");
  expect(screen.getByRole("button", { name: "全部分类" }).getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByText(skill.name)).toBeTruthy();
});
