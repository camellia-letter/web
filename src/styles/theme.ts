import { createTheme, rem } from "@mantine/core";
import type { CSSVariablesResolver, MantineColorsTuple } from "@mantine/core";

// 동백 꽃잎색 #A8323A를 6번(filled 기본 단계)에 두고 OKLCH 밝기로 만든 10단계
export const camellia: MantineColorsTuple = [
  '#FFF2F1',
  '#FEDFDE',
  '#FDC1BF',
  '#F4A19F',
  '#E47E7D',
  '#C8575A',
  '#A8323A',
  '#8F202A',
  '#77101E',
  '#600212',
];

// 서비스 화면(랜딩·로그인·대시보드)에서 쓰는 기본색. 대비 기준은 theme.test.ts에서 확인한다
export const brand = {
  ink: '#2A2523', // 본문
  inkMuted: '#6B625C', // 보조 텍스트
  paper: '#FAF7F2', // 종이 배경
  line: '#E6E0D8', // 구분선. 대비가 낮아 글자나 입력 테두리에는 쓰지 않는다
  leaf: '#3E5A47', // 성공
} as const;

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
    md: rem(8),
    lg: rem(12),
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
