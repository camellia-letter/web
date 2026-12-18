import type { Invitation } from "@camellia-letter/shared-types";

/**
 * 청첩장 대표 사진 경로(가공 전).
 * mainImageUrl을 먼저 보고, 없으면 순서가 가장 앞선 HERO 블록의 사진을 쓴다.
 * 에디터가 아직 mainImageUrl을 저장하지 않아 실제 사진은 대부분 HERO 블록에 있다.
 */
export const getInvitationImagePath = (invitation: Invitation): string | null => {
  // blocks는 DB의 JSON 열이라 배열이 아닐 수도 있다. 사진 하나 때문에 화면 전체가 깨지지 않게 막는다
  const blocks = Array.isArray(invitation.blocks) ? invitation.blocks : [];
  const heroImageUrl = [...blocks]
    .sort((a, b) => a.order - b.order)
    .map((block) => (block.type === 'HERO' ? block.data?.imageUrl : undefined))
    .find((url) => Boolean(url));

  return invitation.mainImageUrl || heroImageUrl || null;
};

/**
 * 청첩장 대표 사진의 절대 주소. 상대 경로는 baseUrl을 붙인다.
 * 공유 미리보기(OG·트위터·JSON-LD)와 대시보드 카드가 같이 쓴다.
 */
export const getInvitationImageUrl = (invitation: Invitation, baseUrl: string): string | null => {
  const path = getInvitationImagePath(invitation);

  if (!path) return null;
  return path.startsWith('http') ? path : `${baseUrl}${path}`;
};
