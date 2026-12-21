import { describe, it, expect } from "vitest";
import { getThumbnailUrl } from "../imageThumbnail";

const R2 = 'https://images.camellia.example';

describe('getThumbnailUrl', () => {
  it.each([
    ['gallery/abc.jpg', 'gallery/abc.thumb.webp'],
    ['hero/abc.JPEG', 'hero/abc.thumb.webp'],
    ['images/abc.png', 'images/abc.thumb.webp'],
    ['gallery/abc.webp', 'gallery/abc.thumb.webp'],
    // api getThumbnailKey는 마지막 확장자만 뺀다
    ['gallery/my.photo.jpg', 'gallery/my.photo.thumb.webp'],
    // 확장자가 없으면 뒤에 붙인다. 폴더 이름의 점은 확장자가 아니다
    ['gallery.v2/abc', 'gallery.v2/abc.thumb.webp'],
  ])('R2 공개 주소의 %s는 %s 썸네일로 바꾼다', (key, thumbnailKey) => {
    expect(getThumbnailUrl(`${R2}/${key}`, R2)).toBe(`${R2}/${thumbnailKey}`);
  });

  it('공개 주소 설정 끝의 슬래시는 무시한다', () => {
    expect(getThumbnailUrl(`${R2}/gallery/abc.jpg`, `${R2}/`)).toBe(`${R2}/gallery/abc.thumb.webp`);
  });

  it.each([
    ['gif', `${R2}/gallery/abc.gif`],
    ['svg', `${R2}/gallery/abc.SVG`],
    ['이미 썸네일', `${R2}/gallery/abc.thumb.webp`],
    ['쿼리가 붙은 주소', `${R2}/gallery/abc.jpg?v=1`],
    ['해시가 붙은 주소', `${R2}/gallery/abc.jpg#x`],
    ['공개 주소 자체', `${R2}/`],
    ['외부 주소', 'https://cdn.example/gallery/abc.jpg'],
    ['공개 주소와 앞부분만 같은 다른 호스트', `${R2}.evil.example/gallery/abc.jpg`],
    ['상대 경로', '/uploads/hero.jpg'],
    ['data URL', 'data:image/png;base64,AAAA'],
  ])('%s는 원본을 그대로 돌려준다', (_label, url) => {
    expect(getThumbnailUrl(url, R2)).toBe(url);
  });

  it.each([undefined, '', '  '])('공개 주소가 설정되지 않으면(%j) 원본을 그대로 돌려준다', (base) => {
    const url = `${R2}/gallery/abc.jpg`;

    expect(getThumbnailUrl(url, base)).toBe(url);
  });
});
