import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import type { InvitationTheme } from "@camellia-letter/shared-types";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";

const FontProbe = () => {
  const { fontFamily } = useTheme();
  return <span>{fontFamily}</span>;
};

// 저장된 데이터에 잘못된 값이 있을 수 있어 타입을 우회한다
const themeWithFont = (fontFamily: unknown) =>
  ({ ...DEFAULT_THEME, fontFamily }) as unknown as InvitationTheme;

const renderedFont = (theme: InvitationTheme | undefined) => {
  render(
    <ThemeProvider theme={theme}>
      <FontProbe />
    </ThemeProvider>,
  );
  return screen.getByText(/./).textContent;
};

describe('ThemeProvider 폰트', () => {
  it('기본 테마 폰트는 Pretendard다', () => {
    expect(DEFAULT_THEME.fontFamily).toBe('pretendard');
    expect(renderedFont(undefined)).toBe('Pretendard, sans-serif');
  });

  it('고른 폰트를 그대로 쓴다', () => {
    expect(renderedFont(themeWithFont('nanum-myeongjo'))).toBe('Nanum Myeongjo, serif');
  });

  it.each([
    ['누락', undefined],
    ['빈 문자열', ''],
    ['없는 ID', 'comic-sans'],
    ['프로토타입 키', 'toString'],
  ])('폰트가 %s이면 마루부리가 아니라 기본 폰트(Pretendard)로 그린다', (_label, fontFamily) => {
    expect(renderedFont(themeWithFont(fontFamily))).toBe('Pretendard, sans-serif');
  });
});
