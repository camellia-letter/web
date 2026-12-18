import { describe, it, expect, vi } from "vitest";

// 전역 setup의 '@/lib/fonts' 목을 풀고, next/font 로더만 흉내 내 실제 매핑을 검사한다
vi.unmock('@/lib/fonts');

vi.mock('next/font/local', () => ({
  default: (options: { src: { path: string }[] }) => {
    const file = options.src[0].path.split('/').pop() ?? '';
    return { style: { fontFamily: `local:${file}` }, className: '', variable: '' };
  },
}));

vi.mock('next/font/google', () => {
  const googleFont = (name: string) => () => ({
    style: { fontFamily: `google:${name}` },
    className: '',
    variable: '',
  });
  return {
    Noto_Sans_KR: googleFont('Noto Sans KR'),
    Noto_Serif_KR: googleFont('Noto Serif KR'),
    Gowun_Batang: googleFont('Gowun Batang'),
    Nanum_Myeongjo: googleFont('Nanum Myeongjo'),
  };
});

describe('FONT_FAMILY_CSS', () => {
  it('폰트 ID마다 이름과 같은 실제 폰트를 1:1로 쓴다', async () => {
    const { FONT_FAMILY_CSS } = await import('@/lib/fonts');

    expect(FONT_FAMILY_CSS).toEqual({
      pretendard: 'local:Pretendard-Regular.subset.woff2',
      'noto-serif': 'google:Noto Serif KR',
      'gowun-batang': 'google:Gowun Batang',
      'nanum-myeongjo': 'google:Nanum Myeongjo',
      'cafe24-surround': 'local:Cafe24Ssurround.woff2',
    });
    expect(new Set(Object.values(FONT_FAMILY_CSS)).size).toBe(Object.keys(FONT_FAMILY_CSS).length);
  });
});
