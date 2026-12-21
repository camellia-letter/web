/**
 * 업로드 이미지의 목록용 썸네일 주소.
 * api는 jpeg·png·webp 업로드 때 원본 키의 마지막 확장자를 `.thumb.webp`로 바꾼 키에 폭 600px 썸네일을 함께 올린다
 * (api `src/storage/image-thumbnail.ts`의 getThumbnailKey와 같은 규칙).
 *   https://<R2 공개 주소>/gallery/<uuid>.jpg -> https://<R2 공개 주소>/gallery/<uuid>.thumb.webp
 * 썸네일 기능 이전에 올린 사진에는 썸네일이 없으므로, 쓰는 쪽은 썸네일 실패 시 원본으로 다시 시도해야 한다.
 */
const THUMBNAIL_SUFFIX = '.thumb.webp';
// api가 썸네일을 만들지 않는 형식(gif는 움직임 손실, svg는 벡터)
const ORIGINAL_ONLY_EXTENSIONS = ['gif', 'svg'];

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '');

/**
 * R2 공개 주소(api의 R2_PUBLIC_URL과 같은 값)로 시작하는 업로드 이미지면 썸네일 주소를, 아니면 원본을 돌려준다.
 * 공개 주소가 설정되지 않았거나 외부 주소·상대 경로·gif·svg·쿼리가 붙은 주소는 원본 그대로다.
 */
export const getThumbnailUrl = (
  url: string,
  publicBaseUrl: string | undefined = process.env.NEXT_PUBLIC_R2_PUBLIC_URL,
): string => {
  const base = trimTrailingSlash(publicBaseUrl?.trim() ?? '');
  if (!base || !url.startsWith(`${base}/`)) return url;

  const key = url.slice(base.length + 1);
  // 업로드 키에는 쿼리·해시가 없다. 서명 주소 등 모르는 형태는 건드리지 않는다
  if (!key || key.endsWith('/') || /[?#]/.test(key) || key.endsWith(THUMBNAIL_SUFFIX)) return url;

  const slashIndex = key.lastIndexOf('/');
  const dotIndex = key.lastIndexOf('.');
  const hasExtension = dotIndex > slashIndex;
  const extension = hasExtension ? key.slice(dotIndex + 1).toLowerCase() : '';
  if (ORIGINAL_ONLY_EXTENSIONS.includes(extension)) return url;

  const keyBase = hasExtension ? key.slice(0, dotIndex) : key;
  return `${base}/${keyBase}${THUMBNAIL_SUFFIX}`;
};
