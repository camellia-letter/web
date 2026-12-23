import { Button, Container, Paper, Stack, Title, Text, ThemeIcon } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import { signOut } from "@/auth";
import { SupportContact } from "@/components/layout/SupportContact";

interface RejectedScreenProps {
  reason?: string;
}

export const RejectedScreen = ({ reason }: RejectedScreenProps) => {
  return (
    <Container size="sm" py={80}>
      <Paper withBorder radius="xl" p="xl" shadow="md">
        <Stack gap="lg" align="center">
          <ThemeIcon size={80} radius="xl" variant="light" color="red">
            <IconX size={40} />
          </ThemeIcon>

          <Stack gap="xs" align="center">
            <Title order={2} ta="center">
              계정 승인이 거부되었습니다
            </Title>
            {reason && (
              <Text c="dimmed" ta="center">
                사유: {reason}
              </Text>
            )}
          </Stack>

          <SupportContact prefix="다시 확인이 필요하면" />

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
