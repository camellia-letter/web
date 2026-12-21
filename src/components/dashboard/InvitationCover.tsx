import { AspectRatio, Flex, Text } from "@mantine/core";
import type { Invitation } from "@camellia-letter/shared-types";
import { formatDateKR } from "@/lib/dateUtils";
import { getInvitationImageUrl } from "@/lib/invitationImage";
import { CoverPhoto } from "./CoverPhoto";

// 대표 사진 비율. 사진이 없을 때의 면도 같은 비율이라 카드 높이가 맞는다
const COVER_RATIO = 3 / 2;

interface InvitationCoverProps {
  invitation: Invitation;
  baseUrl: string;
}

export const InvitationCover = ({ invitation, baseUrl }: InvitationCoverProps) => {
  const coverImageUrl = getInvitationImageUrl(invitation, baseUrl);
  const coupleName = `${invitation.groomName} ♥ ${invitation.brideName}`;

  // 사진이 없거나 불러오지 못하면 종이색 면에 이름과 날짜만 둔다. 아래 제목과 같은 내용이라 보조기기에는 숨긴다
  const fallback = (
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
  );

  return (
    <AspectRatio ratio={COVER_RATIO}>
      {coverImageUrl ? (
        <CoverPhoto src={coverImageUrl} alt={`${coupleName} 청첩장 대표 사진`} fallback={fallback} />
      ) : (
        fallback
      )}
    </AspectRatio>
  );
};
