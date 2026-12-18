import {
  Anchor,
  Box,
  Button,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  IconCalendarEvent,
  IconHeartHandshake,
  IconMessageShare,
  IconPhoto,
} from "@tabler/icons-react";
import Link from "next/link";
import { auth } from "@/auth";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const blockGroups = [
  {
    title: '하객 안내',
    icon: IconCalendarEvent,
    items: [
      { name: '예식일시', description: '달력과 남은 날짜를 함께 보여줘요.' },
      { name: '예식장소', description: '네이버지도, 카카오맵 길찾기와 약도 이미지를 넣어요.' },
      { name: '오시는 길', description: '지하철, 버스, 자가용처럼 이동수단별로 안내해요.' },
    ],
  },
  {
    title: '마음 전하기',
    icon: IconHeartHandshake,
    items: [
      { name: '계좌번호', description: '신랑측과 신부측 계좌를 나눠 보여주고 복사 버튼을 달아요.' },
      { name: '방명록', description: '하객이 남긴 메시지를 관리 페이지에서 확인해요.' },
      { name: '참석 여부', description: '하객이 보낸 응답을 목록으로 모아 봐요.' },
    ],
  },
  {
    title: '사진',
    icon: IconPhoto,
    items: [
      { name: '갤러리', description: '올린 사진을 원하는 순서로 배치하고 설명을 달 수 있어요.' },
      { name: '모청스냅', description: '청첩장을 받은 하객이 예식 사진을 올릴 수 있어요.' },
    ],
  },
  {
    title: '공유',
    icon: IconMessageShare,
    items: [
      { name: '카카오톡', description: '공유할 때 보이는 썸네일, 제목, 설명을 정해요.' },
      { name: 'URL', description: '청첩장 주소를 원하는 이름으로 정해요.' },
    ],
  },
];

// 공개해도 되는 실제 청첩장이 정해지면 환경 변수로 지정한다. 없으면 샘플 링크를 보여주지 않는다
const sampleInvitationId = process.env.SAMPLE_INVITATION_ID;

const Home = async () => {
  const session = await auth();

  return (
    <>
      <Header variant="landing" session={session} />

      <Box component="main" pt="4rem">
        <Box component="section" bg="var(--cl-color-paper)">
          <Container size="lg" py={{ base: '4rem', md: '7rem' }}>
            <Stack gap="lg" maw="34rem" align="flex-start">
              <Title
                order={1}
                size="clamp(2rem, 5vw, 3rem)"
                ff="var(--font-maru-buri)"
                fw={600}
                lh={1.25}
                c="var(--cl-color-ink)"
                style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}
              >
                필요한 섹션만 골라 만드는 모바일 청첩장
              </Title>
              <Text size="lg" c="var(--cl-color-ink-muted)">
                갤러리, 지도, 계좌, 방명록, 참석 여부를 블록으로 넣고 카카오톡 링크로 보내요.
              </Text>
              <Group gap="lg" mt="sm">
                <Button component={Link} href="/auth/signin" size="lg">
                  청첩장 만들기
                </Button>
                {sampleInvitationId && (
                  <Anchor component={Link} href={`/invitation/${sampleInvitationId}`} fw={500}>
                    샘플 청첩장 보기
                  </Anchor>
                )}
              </Group>
            </Stack>
          </Container>
        </Box>

        <Container component="section" id="features" size="lg" py={{ base: '4rem', md: '6rem' }}>
          <Stack gap="2.5rem">
            <Title
              order={2}
              size="1.75rem"
              ff="var(--font-maru-buri)"
              fw={600}
              c="var(--cl-color-ink)"
            >
              청첩장에 넣을 수 있는 블록
            </Title>
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="2.5rem" verticalSpacing="2.5rem">
              {blockGroups.map((group) => (
                <Stack
                  key={group.title}
                  gap="md"
                  pt="lg"
                  style={{ borderTop: '1px solid var(--cl-color-line)' }}
                >
                  <Group gap="xs">
                    <group.icon
                      size={20}
                      stroke={1.8}
                      color="var(--mantine-color-camellia-6)"
                      aria-hidden
                    />
                    <Title order={3} size="h4" fw={600} c="var(--cl-color-ink)">
                      {group.title}
                    </Title>
                  </Group>
                  <Stack component="dl" gap="sm" m={0}>
                    {group.items.map((item) => (
                      <Box key={item.name}>
                        <Text component="dt" fw={600} c="var(--cl-color-ink)">
                          {item.name}
                        </Text>
                        <Text component="dd" m={0} c="var(--cl-color-ink-muted)">
                          {item.description}
                        </Text>
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              ))}
            </SimpleGrid>
          </Stack>
        </Container>

        <Box component="section" bg="var(--cl-color-paper)">
          <Container size="lg" py="4rem">
            <Group justify="space-between" align="center" gap="lg">
              <Text size="lg" fw={500} c="var(--cl-color-ink)">
                Google이나 카카오 계정으로 바로 만들 수 있어요
              </Text>
              <Button component={Link} href="/auth/signin" size="lg">
                청첩장 만들기
              </Button>
            </Group>
          </Container>
        </Box>
      </Box>

      <Footer />
    </>
  );
};

export default Home;
