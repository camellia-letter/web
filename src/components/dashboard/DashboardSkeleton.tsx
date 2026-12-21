import { Card, Container, Flex, SimpleGrid, Skeleton, Stack, VisuallyHidden } from "@mantine/core";
import type { Session } from "next-auth";
import { Header, HEADER_HEIGHT } from "@/components/layout/Header";

const CARD_COUNT = 3;

export const DashboardSkeleton = ({ session }: { session: Session }) => {
  return (
    <Flex direction="column" mih="100vh" pt={HEADER_HEIGHT} bg="var(--cl-color-paper)">
      <Header variant="dashboard" session={session} />

      <Container size="xl" py={48} style={{ flex: 1, width: '100%' }}>
        <VisuallyHidden role="status">청첩장을 불러오는 중이에요</VisuallyHidden>
        <Stack gap="xl" aria-hidden>
          <Stack gap={10}>
            <Skeleton height={32} width={140} />
            <Skeleton height={18} width={180} />
          </Stack>
          <SimpleGrid cols={{ base: 1, md: 2, xl: 3 }} spacing="lg">
            {Array.from({ length: CARD_COUNT }, (_, index) => (
              <Card
                key={index}
                withBorder
                radius="lg"
                padding={0}
                style={{ borderColor: 'var(--cl-color-line)' }}
              >
                <Skeleton height={220} radius={0} />
                <Stack gap="md" p="lg">
                  <Skeleton height={22} width="55%" />
                  <Skeleton height={16} width="70%" />
                  <Skeleton height={36} mt="md" />
                </Stack>
              </Card>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Flex>
  );
};
