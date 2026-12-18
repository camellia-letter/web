import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME as MANTINE_DEFAULT_THEME, mergeMantineTheme, rem } from '@mantine/core';
import { BRAND_COLORS, BRAND_RADIUS_PX, CAMELLIA_SCALE } from '@camellia-letter/shared-types';
import { brand, camellia, cssVariablesResolver, fontTokens, theme } from './theme';

// 색 대비(WCAG 4.5:1)는 @camellia-letter/shared-types 패키지 테스트에서 확인한다
describe('brand theme', () => {
  it('동백 토큰을 공유 패키지에서 가져와 primary로 쓴다', () => {
    expect(camellia).toBe(CAMELLIA_SCALE);
    expect(camellia[6]).toBe('#A8323A');
    expect(theme.colors?.camellia).toBe(CAMELLIA_SCALE);
    expect(theme.primaryColor).toBe('camellia');
  });

  it('radius와 기본색 CSS 변수가 공유 토큰 값을 쓴다', () => {
    expect(brand).toBe(BRAND_COLORS);
    expect(theme.radius).toEqual({ md: rem(BRAND_RADIUS_PX.md), lg: rem(BRAND_RADIUS_PX.lg) });
    const { variables, light } = cssVariablesResolver(mergeMantineTheme(MANTINE_DEFAULT_THEME, theme));
    expect(variables['--cl-color-ink']).toBe(BRAND_COLORS.ink);
    expect(light['--mantine-color-dimmed']).toBe(BRAND_COLORS.inkMuted);
  });

  it('서비스 본문은 Pretendard, 제목은 마루부리 토큰을 쓴다', () => {
    expect(theme.fontFamily).toBe(fontTokens.body);
    expect(theme.headings?.fontFamily).toBe(fontTokens.heading);
    expect(fontTokens.body.startsWith('var(--font-pretendard)')).toBe(true);
    expect(fontTokens.body).toContain('sans-serif');
    expect(fontTokens.heading.startsWith('var(--font-maru-buri)')).toBe(true);
  });
});
