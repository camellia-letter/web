import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import type { Invitation } from "@camellia-letter/shared-types";
import { ThemedContent } from "./ThemedContent";
import { fontTokens, theme } from "@/styles/theme";

vi.mock('@/lib/api', () => ({ trackView: vi.fn() }));
vi.mock('@/components/ShareButtons', () => ({ ShareButtons: () => null }));
vi.mock('@/components/CalendarButtons', () => ({ CalendarButtons: () => null }));

const invitation = {
  id: 'inv-1',
  slug: 'sample',
  groomName: '신랑',
  brideName: '신부',
  weddingDate: '2027-05-15T03:00:00.000Z',
  venue: '예식장',
  blocks: [],
  theme: { ...DEFAULT_THEME, fontFamily: 'nanum-myeongjo' },
} as unknown as Invitation;

describe('ThemedContent 글꼴', () => {
  it('서비스 글꼴 토큰 대신 사용자가 고른 테마 폰트를 Mantine 변수에 넣는다', () => {
    const { container } = render(
      <MantineProvider theme={theme}>
        <ThemedContent invitation={invitation} invitationUrl="https://example.com/invitation/sample" />
      </MantineProvider>,
    );

    const main = container.querySelector('main') as HTMLElement;
    const userFont = 'Nanum Myeongjo, serif';

    expect(main.style.fontFamily).toContain('Nanum Myeongjo');
    expect(main.style.getPropertyValue('--mantine-font-family')).toBe(userFont);
    expect(main.style.getPropertyValue('--mantine-font-family-headings')).toBe(userFont);
    expect(main.style.getPropertyValue('--mantine-line-height')).toBe('1.55');
    expect(main.getAttribute('style')).not.toContain(fontTokens.body);
    expect(main.getAttribute('style')).not.toContain(fontTokens.heading);
  });
});
