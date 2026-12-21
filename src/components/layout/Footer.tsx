import { Box, Container, Text } from "@mantine/core";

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
        <Text size="sm" c="dimmed">
          &copy; 2026 CamelliaLetter
        </Text>
      </Container>
    </Box>
  );
};
