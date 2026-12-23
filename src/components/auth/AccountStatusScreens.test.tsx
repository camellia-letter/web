import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { PendingApprovalScreen } from "./PendingApprovalScreen";
import { RejectedScreen } from "./RejectedScreen";
import { SUPPORT_EMAIL } from "@/constants/contact.constants";

vi.mock('@/auth', () => ({
  signOut: vi.fn(),
}));

const renderWithProvider = (ui: React.ReactElement) => {
  return render(<MantineProvider>{ui}</MantineProvider>);
};

describe('PendingApprovalScreen', () => {
  it('구현되지 않은 이메일 알림과 근거 없는 소요 기간을 안내하지 않는다', () => {
    renderWithProvider(<PendingApprovalScreen />);

    expect(screen.queryByText(/이메일로 알려/)).not.toBeInTheDocument();
    expect(screen.queryByText(/1-2일/)).not.toBeInTheDocument();
    expect(screen.getByText(/이 페이지에서 바로 시작할 수 있어요/)).toBeInTheDocument();
  });

  it('로그아웃 버튼을 보여준다', () => {
    renderWithProvider(<PendingApprovalScreen />);

    expect(screen.getByRole('button', { name: '로그아웃' })).toBeInTheDocument();
  });
});

describe('문의 이메일', () => {
  it.each([
    ['승인 대기', <PendingApprovalScreen key="pending" />],
    ['거절', <RejectedScreen key="rejected" reason="정보 부족" />],
  ])('%s 화면에 메일 링크로 보여준다', (_, ui) => {
    renderWithProvider(ui);

    expect(screen.getByRole('link', { name: SUPPORT_EMAIL })).toHaveAttribute('href', `mailto:${SUPPORT_EMAIL}`);
  });
});

describe('RejectedScreen', () => {
  it('플레이스홀더 연락처를 보여주지 않는다', () => {
    renderWithProvider(<RejectedScreen reason="정보 부족" />);

    expect(screen.queryByText(/example\.com/)).not.toBeInTheDocument();
    expect(screen.getByText('사유: 정보 부족')).toBeInTheDocument();
  });

  it('로그아웃 버튼을 보여준다', () => {
    renderWithProvider(<RejectedScreen />);

    expect(screen.getByRole('button', { name: '로그아웃' })).toBeInTheDocument();
  });
});
