import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import Home from "./page";

vi.mock("@/auth", () => ({
  auth: vi.fn().mockResolvedValue(null),
  signOut: vi.fn(),
}));

describe("랜딩 페이지", () => {
  it("샘플 청첩장은 sample 하나만 '샘플 보기'로 연결한다", async () => {
    const page = await Home();
    render(<MantineProvider>{page}</MantineProvider>);

    const sampleLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/invitation/"));

    expect(sampleLinks.map((link) => link.getAttribute("href"))).toEqual([
      "/invitation/sample",
      "/invitation/sample",
    ]);
    expect(screen.getByRole("link", { name: "샘플 보기" })).toHaveAttribute(
      "href",
      "/invitation/sample",
    );
    expect(screen.queryByRole("link", { name: /샘플 \d 보기/ })).toBeNull();
  });
});
