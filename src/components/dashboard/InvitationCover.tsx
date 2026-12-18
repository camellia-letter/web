import { AspectRatio, Flex, Image, Text } from "@mantine/core";
import type { Invitation } from "@camellia-letter/shared-types";
import { formatDateKR } from "@/lib/dateUtils";

// 대표 사진 비율. 사진이 없을 때의 면도 같은 비율이라 카드 높이가 맞는다
const COVER_RATIO = 3 / 2;

/**
 * 카드에 쓸 대표 사진 주소.
 * mainImageUrl을 먼저 보고, 없으면 청첩장 첫 HERO 블록의 사진을 쓴다.
 * 에디터가 아직 mainImageUrl을 저장하지 않아 실제 사진은 대부분 HERO 블록에 있다.
 * 상대 경로는 청첩장 페이지의 OG 이미지와 같은 방식으로 baseUrl을 붙인다.
 */
export const getCoverImageUrl = (invitation: Invitation, baseUrl: string): string | null => {
  // blocks는 DB의 JSON 열이라 배열이 아닐 수도 있다. 카드 하나 때문에 대시보드가 깨지지 않게 막는다
  const blocks = Array.isArray(invitation.blocks) ? invitation.blocks : [];
  const heroImageUrl = [...blocks]
    .sort((a, b) => a.order - b.order)
    .map((block) => (block.type === 'HERO' ? block.data?.imageUrl : undefined))
    .find((url) => Boolean(url));

  const rawUrl = invitation.mainImageUrl || heroImageUrl;

  if (!rawUrl) return null;
  return rawUrl.startsWith('http') ? rawUrl : `${baseUrl}${rawUrl}`;
};

interface InvitationCoverProps {
  invitation: Invitation;
  baseUrl: string;
}

export const InvitationCover = ({ invitation, baseUrl }: InvitationCoverProps) => {
  const coverImageUrl = getCoverImageUrl(invitation, baseUrl);
  const coupleName = `${invitation.groomName} ♥ ${invitation.brideName}`;

  if (coverImageUrl) {
    return (
      <AspectRatio ratio={COVER_RATIO}>
        <Image
          src={coverImageUrl}
          alt={`${coupleName} 청첩장 대표 사진`}
          fit="cover"
          radius={0}
        />
      </AspectRatio>
    );
  }

  // 사진이 없으면 종이색 면에 이름과 날짜만 둔다. 아래 제목과 같은 내용이라 보조기기에는 숨긴다
  return (
    <AspectRatio ratio={COVER_RATIO}>
      <Flex
        data-testid="invitation-cover-fallback"
        aria-hidden="true"
        direction="column"
        justify="flex-end"
        gap={4}
        p="lg"
        bg="var(--cl-color-paper)"
        style={{ borderBottom: '1px solid var(--cl-color-line)' }}
      >
        <Text fz="1.75rem" fw={500} c="var(--cl-color-ink)" lh={1.35}>
          {invitation.groomName}
          <br />
          {invitation.brideName}
        </Text>
        <Text size="sm" c="var(--cl-color-ink-muted)">
          {formatDateKR(invitation.weddingDate, { year: 'numeric', month: 'long', day: 'numeric' })}
        </Text>
      </Flex>
    </AspectRatio>
  );
};
