import { describe, expect, it } from 'vitest';
import { brand, camellia, fontTokens, theme } from './theme';

// WCAG 2.x 상대 휘도와 대비
const toLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (foreground: string, background: string) => {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
};

// Mantine light 변형 배경(색-6을 10% 불투명도로 흰 바탕에 얹은 색)
const tintOnWhite = (hex: string, alpha: number) =>
  `#${[1, 3, 5]
    .map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * alpha + 255 * (1 - alpha)))
    .map((value) => value.toString(16).padStart(2, '0'))
    .join('')}`;

const WHITE = '#FFFFFF';

describe('brand theme', () => {
  it('camellia 6번이 동백 기준색이고 primary로 쓰인다', () => {
    expect(camellia).toHaveLength(10);
    expect(camellia[6]).toBe('#A8323A');
    expect(theme.primaryColor).toBe('camellia');
  });

  it('서비스 본문은 Pretendard, 제목은 마루부리 토큰을 쓴다', () => {
    expect(theme.fontFamily).toBe(fontTokens.body);
    expect(theme.headings?.fontFamily).toBe(fontTokens.heading);
    expect(fontTokens.body.startsWith('var(--font-pretendard)')).toBe(true);
    expect(fontTokens.body).toContain('sans-serif');
    expect(fontTokens.heading.startsWith('var(--font-maru-buri)')).toBe(true);
  });

  it.each([
    ['본문 / 종이', brand.ink, brand.paper],
    ['본문 / 흰색', brand.ink, WHITE],
    ['보조 텍스트 / 종이', brand.inkMuted, brand.paper],
    ['보조 텍스트 / 흰색', brand.inkMuted, WHITE],
    ['흰 글자 / filled 버튼', WHITE, camellia[6]],
    ['흰 글자 / filled hover', WHITE, camellia[7]],
    ['동백 글자 / 흰색', camellia[6], WHITE],
    ['동백 글자 / 종이', camellia[6], brand.paper],
    ['동백 글자 / light 배경', camellia[6], tintOnWhite(camellia[6], 0.1)],
    ['잎색 글자 / 종이', brand.leaf, brand.paper],
    ['흰 글자 / 잎색', WHITE, brand.leaf],
  ])('%s 대비가 4.5:1 이상이다', (_label, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });
});
