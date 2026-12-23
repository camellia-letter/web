import { Anchor, Box, Container, Group, Text } from "@mantine/core";
import { Link } from "@/components/ui/Link";
import { SupportContact } from "./SupportContact";

export const Footer = () => {
  return (
    <Box
      component="footer"
      py={40}
      px="md"
      w="100%"
      bg="var(--cl-color-paper)"
      style={{ borderTop: '1px solid var(--cl-color-line)' }}
    >
      <Container size="lg">
        <Group justify="space-between" gap="xs">
          <Text size="sm" c="dimmed">
            &copy; 2026 CamelliaLetter
          </Text>
          <Group gap="md">
            <Anchor component={Link} href="/terms" size="sm" c="dimmed">
              이용약관
            </Anchor>
            <Anchor component={Link} href="/privacy" size="sm" c="dimmed" fw={600}>
              개인정보처리방침
            </Anchor>
            <SupportContact />
          </Group>
        </Group>
      </Container>
    </Box>
  );
};
