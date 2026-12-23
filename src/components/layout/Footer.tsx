import { Box, Container, Group, Text } from "@mantine/core";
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
          <SupportContact />
        </Group>
      </Container>
    </Box>
  );
};
