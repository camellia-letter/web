import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { LegalDocument } from "./LegalDocument";
import { Footer } from "@/components/layout/Footer";

vi.mock('@/components/layout/Header', () => ({
  HEADER_HEIGHT: '4rem',
  Header: () => null,
}));

const renderWithProvider = (ui: React.ReactElement) => render(<MantineProvider>{ui}</MantineProvider>);

describe('LegalDocument', () => {
  it('제목, 시행일, 번호 붙은 조항을 보여 준다', () => {
    renderWithProvider(
      <LegalDocument
        title="개인정보처리방침"
        effectiveDate="2026년 12월 23일"
        intro="안내"
        session={null}
        sections={[
          { title: '처리하는 개인정보', items: ['이메일'] },
          { title: '보관 기간', paragraphs: ['탈퇴할 때까지'] },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: '개인정보처리방침' })).toBeInTheDocument();
    expect(screen.getByText('시행일 2026년 12월 23일')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '1. 처리하는 개인정보' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: '2. 보관 기간' })).toBeInTheDocument();
    expect(screen.getByText('이메일')).toBeInTheDocument();
  });
});

describe('Footer', () => {
  it('이용약관과 개인정보처리방침 링크를 보여 준다', () => {
    renderWithProvider(<Footer />);

    expect(screen.getByRole('link', { name: '이용약관' })).toHaveAttribute('href', '/terms');
    expect(screen.getByRole('link', { name: '개인정보처리방침' })).toHaveAttribute('href', '/privacy');
  });
});
