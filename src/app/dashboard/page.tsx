import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: '대시보드 - CamelliaLetter',
  description: '내 청첩장을 관리하고 확인하세요',
};
import {
  Box,
  Button,
  Card,
  Container,
  Flex,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { getInvitations, exchangeSessionForJwt, getUserStatus } from "@/lib/api";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import type { Invitation } from "@camellia-letter/shared-types";
import { Header } from "@/components/layout/Header";
import { PendingApprovalScreen } from "@/components/auth/PendingApprovalScreen";
import { RejectedScreen } from "@/components/auth/RejectedScreen";

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const getDday = (dateString: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const weddingDate = new Date(dateString);
  weddingDate.setHours(0, 0, 0, 0);
  const diff = Math.ceil((weddingDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diff === 0) return 'D-Day';
  if (diff > 0) return `D-${diff}`;
  return `D+${Math.abs(diff)}`;
};

interface InvitationCardProps {
  invitation: Invitation;
  adminUrl: string;
  baseUrl: string;
  adminJwt?: string | null;
}

const InvitationCard = ({ invitation, adminUrl, baseUrl, adminJwt }: InvitationCardProps) => {
  const editorUrl = adminJwt
    ? `${adminUrl}/editor/${invitation.id}?jwt=${adminJwt}`
    : `${adminUrl}/editor/${invitation.id}`;
  const invitationUrl = invitation.slug
    ? `${baseUrl}/invitation/${invitation.slug}`
    : `${baseUrl}/invitation/${invitation.id}`;

  return (
    <Card
      withBorder
      radius="lg"
      padding={0}
      style={{ overflow: 'hidden', borderColor: 'var(--cl-color-line)' }}
    >
      <Stack gap={0}>
        {/* 카드 머리띠는 그 청첩장의 테마 색 */}
        <Box h={6} bg={invitation.theme?.colors?.primary ?? DEFAULT_THEME.colors.primary} />

        <Stack gap={4} px="lg" pt="lg">
          <Title order={3} size="h4" fw={600} c="var(--cl-color-ink)">
            {invitation.groomName} & {invitation.brideName}
          </Title>
          <Text c="dimmed" size="sm">
            {formatDate(invitation.weddingDate)} · {getDday(invitation.weddingDate)}
          </Text>
        </Stack>

        <Stack gap="lg" p="lg">
          <Stack gap={4}>
            <Text size="sm" c="dimmed">
              예식장
            </Text>
            <Text fw={600}>{invitation.venue}</Text>
          </Stack>

          <SimpleGrid component="dl" cols={2} spacing="md" m={0}>
            <Box>
              <Text component="dt" size="sm" c="dimmed">
                조회수
              </Text>
              <Text component="dd" m={0} fw={600} size="lg" c="var(--cl-color-ink)">
                {invitation.viewCount || 0}
              </Text>
            </Box>
            <Box>
              <Text component="dt" size="sm" c="dimmed">
                공유수
              </Text>
              <Text component="dd" m={0} fw={600} size="lg" c="var(--cl-color-ink)">
                {invitation.shareCount || 0}
              </Text>
            </Box>
          </SimpleGrid>

          {invitation.slug && (
            <Stack gap={4}>
              <Text size="sm" c="dimmed">
                청첩장 URL
              </Text>
              <Text ff="monospace" size="sm" lineClamp={1}>
                /invitation/{invitation.slug}
              </Text>
            </Stack>
          )}

          <Flex gap="sm">
            <Button
              component={Link}
              href={invitationUrl}
              target="_blank"
              variant="default"
              style={{ flex: 1 }}
            >
              미리보기
            </Button>
            <Button
              component={Link}
              href={editorUrl}
              target="_blank"
              style={{ flex: 1 }}
            >
              편집하기
            </Button>
          </Flex>
        </Stack>
      </Stack>
    </Card>
  );
};

const EmptyState = ({ adminUrl, adminJwt }: { adminUrl: string; adminJwt?: string | null }) => {
  const createUrl = adminJwt ? `${adminUrl}?jwt=${adminJwt}` : adminUrl;

  return (
    <Paper withBorder radius="lg" p="xl" style={{ borderColor: 'var(--cl-color-line)' }}>
      <Stack gap="md" align="flex-start" maw={480}>
        <Stack gap={6}>
          <Title order={2} size="h3" fw={600} c="var(--cl-color-ink)">
            첫 청첩장을 만들어보세요
          </Title>
          <Text c="dimmed">블록을 추가하고 순서를 정한 뒤, 링크를 카카오톡으로 보내세요.</Text>
        </Stack>
        <Button
          component={Link}
          href={createUrl}
          target="_blank"
          leftSection={<IconPlus size={18} stroke={1.8} />}
        >
          청첩장 만들기
        </Button>
      </Stack>
    </Paper>
  );
};

const DashboardPage = async () => {
  const session = await auth();

  if (!session?.user) {
    redirect('/auth/signin');
  }

  // 사용자 상태 확인
  const userStatus = await getUserStatus(session.user.id);

  if (userStatus?.status === 'PENDING') {
    return <PendingApprovalScreen />;
  }

  if (userStatus?.status === 'REJECTED') {
    return <RejectedScreen reason={userStatus.rejectionReason} />;
  }

  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:4001';
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:4000';

  const sessionToken = session?.sessionToken ?? null;

  const adminJwt = sessionToken && session?.user?.id
    ? await exchangeSessionForJwt(session.user.id, sessionToken)
    : null;

  const invitations = await getInvitations(adminJwt);

  return (
    <Flex direction="column" mih="100vh" bg="var(--cl-color-paper)">
      <Header variant="dashboard" session={session} />

      <Container size="xl" py={48} style={{ flex: 1, width: '100%' }}>
        <Stack gap="xl">
          <Flex
            justify="space-between"
            align={{ base: 'flex-start', sm: 'center' }}
            gap="md"
            wrap="wrap"
          >
            <Stack gap={6}>
              <Title order={1} size="1.75rem" fw={600} c="var(--cl-color-ink)">
                내 청첩장
              </Title>
              <Text c="dimmed">
                {invitations.length > 0
                  ? `총 ${invitations.length}개의 청첩장`
                  : '청첩장을 만들고 관리하세요'}
              </Text>
            </Stack>
            {invitations.length > 0 && (
              <Button
                component={Link}
                href={adminJwt ? `${adminUrl}?jwt=${adminJwt}` : adminUrl}
                target="_blank"
                leftSection={<IconPlus size={18} stroke={1.8} />}
              >
                새 청첩장
              </Button>
            )}
          </Flex>

          {invitations.length > 0 ? (
            <SimpleGrid cols={{ base: 1, md: 2, xl: 3 }} spacing="lg">
              {invitations.map((invitation) => (
                <InvitationCard
                  key={invitation.id}
                  invitation={invitation}
                  adminUrl={adminUrl}
                  baseUrl={baseUrl}
                  adminJwt={adminJwt}
                />
              ))}
            </SimpleGrid>
          ) : (
            <EmptyState adminUrl={adminUrl} adminJwt={adminJwt} />
          )}
        </Stack>
      </Container>
    </Flex>
  );
};

export default DashboardPage;
