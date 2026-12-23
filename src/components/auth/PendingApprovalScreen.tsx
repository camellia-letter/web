import { Button, Container, Paper, Stack, Title, Text, ThemeIcon } from "@mantine/core";
import { IconClock } from "@tabler/icons-react";
import { signOut } from "@/auth";
import { SupportContact } from "@/components/layout/SupportContact";

export const PendingApprovalScreen = () => {
  return (
    <Container size="sm" py={80}>
      <Paper withBorder radius="xl" p="xl" shadow="md">
        <Stack gap="lg" align="center">
          <ThemeIcon size={80} radius="xl" variant="light" color="orange">
            <IconClock size={40} />
          </ThemeIcon>

          <Stack gap="xs" align="center">
            <Title order={2} ta="center">
              계정 승인 대기 중
            </Title>
            <Text c="dimmed" ta="center" size="sm">
              관리자의 승인을 기다리고 있습니다
            </Text>
          </Stack>

          <Text size="sm" c="dimmed" ta="center">
            관리자가 확인하면 이 페이지에서 바로 시작할 수 있어요.
          </Text>

          <SupportContact prefix="궁금한 점은" />

          <form
            action={async () => {
              'use server';
              await signOut({ redirectTo: '/' });
            }}
          >
            <Button type="submit" variant="subtle" color="gray">
              로그아웃
            </Button>
          </form>
        </Stack>
      </Paper>
    </Container>
  );
};
