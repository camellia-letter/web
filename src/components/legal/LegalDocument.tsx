import { Anchor, Box, Container, List, ListItem, Stack, Text, Title } from "@mantine/core";
import type { Session } from "next-auth";
import { Header, HEADER_HEIGHT } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "@/components/ui/Link";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

interface LegalDocumentProps {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
  session: Session | null;
}

/** 이용약관·개인정보처리방침처럼 조항을 차례로 보여 주는 문서 화면 */
export const LegalDocument = ({ title, effectiveDate, intro, sections, session }: LegalDocumentProps) => {
  return (
    <>
      <Header variant="landing" session={session} />
      <Box component="main" pt={HEADER_HEIGHT} bg="var(--cl-color-paper)">
        <Container size="sm" py={56}>
          <Stack gap="xl">
            <Stack gap="xs">
              <Title order={1} size="1.75rem" fw={600} c="var(--cl-color-ink)">
                {title}
              </Title>
              <Text size="sm" c="dimmed">
                시행일 {effectiveDate}
              </Text>
            </Stack>

            <Text c="var(--cl-color-ink)">{intro}</Text>

            {sections.map((section, index) => (
              <Stack key={section.title} gap="xs" component="section">
                <Title order={2} size="1.125rem" fw={600} c="var(--cl-color-ink)">
                  {index + 1}. {section.title}
                </Title>
                {section.paragraphs?.map((paragraph) => (
                  <Text key={paragraph} size="sm" c="var(--cl-color-ink)" lh={1.7}>
                    {paragraph}
                  </Text>
                ))}
                {section.items && (
                  <List size="sm" spacing={4} c="var(--cl-color-ink)">
                    {section.items.map((item) => (
                      <ListItem key={item}>{item}</ListItem>
                    ))}
                  </List>
                )}
              </Stack>
            ))}

            <Anchor component={Link} href="/" c="dimmed" size="sm">
              홈으로 돌아가기
            </Anchor>
          </Stack>
        </Container>
      </Box>
      <Footer />
    </>
  );
};
