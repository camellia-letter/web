import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import type { Invitation, InvitationBlock } from "@camellia-letter/shared-types";
import { AnimatedBlock } from "./AnimatedBlock";
import { BlockRenderer } from "./BlockRenderer";
import { ThemeProvider } from "@/contexts/ThemeContext";

const originalMatchMedia = window.matchMedia;
const originalIntersectionObserver = global.IntersectionObserver;

const mockReducedMotion = (reduce: boolean) => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

afterEach(() => {
  window.matchMedia = originalMatchMedia;
  global.IntersectionObserver = originalIntersectionObserver;
});

const getWrapper = (text: string) => screen.getByText(text).closest('[data-animated-block]') as HTMLElement;

describe('AnimatedBlock', () => {
  it('화면에 들어오기 전에는 짧은 거리로 숨겨 두고 400ms로 전환한다', () => {
    mockReducedMotion(false);
    render(<AnimatedBlock>내용</AnimatedBlock>);

    const wrapper = getWrapper('내용');
    expect(wrapper.style.opacity).toBe('0');
    expect(wrapper.style.transform).toBe('translateY(0.75rem)');
    expect(wrapper.style.transitionDuration).toBe('400ms');
    expect(wrapper.style.transitionDelay).toBe('');
  });

  it('감소 모션 설정에서는 숨기거나 전환하지 않고 바로 보여준다', async () => {
    mockReducedMotion(true);
    render(<AnimatedBlock>내용</AnimatedBlock>);

    const wrapper = getWrapper('내용');
    await waitFor(() => expect(wrapper.style.opacity).toBe(''));
    expect(wrapper.style.transform).toBe('');
    expect(wrapper.style.transitionProperty).toBe('');
  });

  it('IntersectionObserver가 없는 환경에서는 바로 보여준다', async () => {
    mockReducedMotion(false);
    // @ts-expect-error 미지원 환경을 흉내 내기 위해 제거한다
    delete global.IntersectionObserver;
    render(<AnimatedBlock>내용</AnimatedBlock>);

    await waitFor(() => expect(getWrapper('내용').style.opacity).toBe('1'));
  });
});

describe('BlockRenderer 애니메이션', () => {
  const invitation = {
    id: 'inv-1',
    groomName: '홍길동',
    brideName: '김영희',
  } as Invitation;

  const messageBlock = (id: string, order: number, title: string) =>
    ({ id, order, type: 'MESSAGE', data: { title } }) as InvitationBlock;

  it('첫 블록은 애니메이션 없이, 이후 블록은 지연 없이 애니메이션한다', () => {
    mockReducedMotion(false);
    render(
      <MantineProvider>
        <ThemeProvider theme={DEFAULT_THEME}>
          <BlockRenderer
            blocks={[messageBlock('b2', 2, '두 번째'), messageBlock('b1', 1, '첫 번째')]}
            invitation={invitation}
          />
        </ThemeProvider>
      </MantineProvider>,
    );

    expect(screen.getByText('첫 번째').closest('[data-animated-block]')).toBeNull();
    const second = getWrapper('두 번째');
    expect(second).not.toBeNull();
    expect(second.style.transitionDelay).toBe('');
  });
});
