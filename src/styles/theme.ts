import { createTheme, rem } from "@mantine/core";
import type { CSSVariablesResolver, MantineColorsTuple } from "@mantine/core";
import { BRAND_COLORS, BRAND_RADIUS_PX, CAMELLIA_SCALE } from '@camellia-letter/shared-types';

// 동백 10단계와 기본색은 @camellia-letter/shared-types 토큰을 쓴다. 대비 기준은 패키지 테스트에서 확인한다
export const camellia: MantineColorsTuple = CAMELLIA_SCALE;

export const brand = BRAND_COLORS;

// 청첩장 CalendarButtons가 color="dark"를 쓰므로 Mantine 8 기본값 대신 지금까지 쓰던 값을 유지한다
const dark: MantineColorsTuple = [
  '#C1C2C5',
  '#A6A7AB',
  '#909296',
  '#5C5F66',
  '#373A40',
  '#2C2E33',
  '#25262b',
  '#1A1B1E',
  '#141517',
  '#101113',
];

// 서비스 화면(랜딩·로그인·대시보드·헤더·푸터) 글꼴 토큰. 폰트 파일은 src/lib/fonts.ts에서 한 번만 로드한다
// 청첩장 영역은 사용자가 고른 테마 폰트를 쓰며 ThemedContent가 이 값을 덮는다
export const fontTokens = {
  body: "var(--font-pretendard), 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif",
  heading: "var(--font-maru-buri), 'AppleMyungjo', serif",
} as const;

export const theme = createTheme({
  colors: { camellia, dark },
  primaryColor: 'camellia',
  defaultRadius: 'md',
  // 버튼·입력 8px(md), 카드 12px(lg)
  radius: {
    md: rem(BRAND_RADIUS_PX.md),
    lg: rem(BRAND_RADIUS_PX.lg),
  },
  // 본문 Pretendard, 제목 마루부리. Mantine이 --mantine-font-family(-headings) CSS 변수로 내보낸다
  fontFamily: fontTokens.body,
  headings: {
    fontFamily: fontTokens.heading,
  },
  lineHeights: {
    md: '1.6',
  },
});

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    '--cl-color-ink': brand.ink,
    '--cl-color-ink-muted': brand.inkMuted,
    '--cl-color-paper': brand.paper,
    '--cl-color-line': brand.line,
    '--cl-color-leaf': brand.leaf,
  },
  // 기본 dimmed(gray.6)는 흰 배경 대비 3.3:1이라 보조 텍스트색으로 바꾼다
  light: {
    '--mantine-color-dimmed': brand.inkMuted,
  },
  dark: {},
});
