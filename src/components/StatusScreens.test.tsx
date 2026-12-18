import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { ErrorBoundary, ErrorFallback } from "./ErrorBoundary";
import { InvitationSkeleton } from "./Skeleton";
import NotFound from "@/app/invitation/[id]/not-found";

const EMOJI = /\p{Extended_Pictographic}/u;

const renderWithProvider = (ui: React.ReactElement) => {
  return render(<MantineProvider>{ui}</MantineProvider>);
};

const expectNeutralBackground = (container: HTMLElement) => {
  const screenRoot = container.querySelector('main, div') as HTMLElement;
  expect(screenRoot.style.background).not.toContain('gradient');
  expect(screenRoot.style.backgroundColor).toBe('var(--mantine-color-gray-0)');
};

const Thrower = () => {
  throw new Error('boom');
};

describe('로딩·오류·없음 화면', () => {
  it('로딩 스켈레톤은 테마와 무관한 단색 배경을 쓴다', () => {
    const { container } = renderWithProvider(<InvitationSkeleton />);

    expectNeutralBackground(container);
  });

  it('오류 화면은 이모지 없이 다시 시도 안내와 새로고침 버튼을 보여준다', () => {
    const { container } = renderWithProvider(<ErrorFallback />);

    expectNeutralBackground(container);
    expect(container.textContent).not.toMatch(EMOJI);
    expect(screen.getByText('잠시 후 다시 시도해주세요.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '새로고침' })).toBeInTheDocument();
  });

  it('ErrorBoundary 기본 화면도 이모지 없이 다시 시도 안내를 보여준다', () => {
    const originalError = console.error;
    console.error = () => undefined;
    const { container } = renderWithProvider(
      <ErrorBoundary>
        <Thrower />
      </ErrorBoundary>,
    );
    console.error = originalError;

    expectNeutralBackground(container);
    expect(container.textContent).not.toMatch(EMOJI);
    expect(screen.getByText(/잠시 후 다시 시도해주세요/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '새로고침' })).toBeInTheDocument();
  });

  it('없음 화면은 이모지 없이 단색 배경을 쓴다', () => {
    const { container } = renderWithProvider(<NotFound />);

    expectNeutralBackground(container);
    expect(container.textContent).not.toMatch(EMOJI);
  });
});
