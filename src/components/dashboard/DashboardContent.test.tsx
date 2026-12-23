import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import type { Session } from "next-auth";
import { HEADER_HEIGHT } from "@/components/layout/Header";
import { DashboardContent } from "./DashboardContent";
import { DashboardSkeleton } from "./DashboardSkeleton";

const session = {
  user: { id: "user-1", name: "예시 사용자" },
  expires: "2099-01-01",
} as Session;

vi.mock("@/auth", () => ({
  signOut: vi.fn(),
}));

vi.mock("@/lib/serverApi", () => ({
  getUserStatus: vi.fn().mockResolvedValue({ status: "APPROVED" }),
}));

vi.mock("@/lib/api", () => ({
  exchangeSessionForJwt: vi.fn().mockResolvedValue(null),
  getInvitations: vi.fn().mockResolvedValue([]),
}));

describe("대시보드 페이지", () => {
  it("고정 헤더 높이만큼 본문 위에 여백을 둬 제목이 가려지지 않는다", async () => {
    const page = await DashboardContent({ session });
    render(<MantineProvider>{page}</MantineProvider>);

    const title = screen.getByRole("heading", { level: 1, name: "내 청첩장" });
    const header = screen.getByRole("banner");

    // 제목을 감싼 요소 중 하나가 헤더 높이만큼 위 여백을 가져야 한다(헤더 자체는 제외)
    const offsetAncestor = (() => {
      let node: HTMLElement | null = title.parentElement;
      while (node) {
        if (!header.contains(node) && node.style.paddingTop.includes(HEADER_HEIGHT)) {
          return node;
        }
        node = node.parentElement;
      }
      return null;
    })();

    expect(offsetAncestor).not.toBeNull();
    expect(offsetAncestor?.contains(header)).toBe(true);
  });

  it("데이터를 기다리는 동안 헤더와 불러오는 중 안내를 보여준다", () => {
    render(
      <MantineProvider>
        <DashboardSkeleton session={session} />
      </MantineProvider>,
    );

    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("청첩장을 불러오는 중이에요");
  });
});
