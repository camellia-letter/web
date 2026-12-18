import {
  Anchor,
  Box,
  Button,
  Container,
  Flex,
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
import Image from "next/image";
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

// 운영에 공개된 샘플 청첩장
const sampleInvitations = [
  { href: '/invitation/sample', label: '샘플 1 보기' },
  { href: '/invitation/azalea', label: '샘플 2 보기' },
];

const Home = async () => {
  const session = await auth();

  return (
    <>
      <Header variant="landing" session={session} />

      <Box component="main" pt="4rem">
        <Box component="section" bg="var(--cl-color-paper)">
          <Container size="lg" py={{ base: '4rem', md: '6rem' }}>
            <Flex
              direction={{ base: 'column', md: 'row' }}
              align={{ base: 'flex-start', md: 'center' }}
              justify="space-between"
              gap={{ base: '3rem', md: '4rem' }}
            >
              <Stack gap="lg" maw="34rem" align="flex-start">
                <Title
                  order={1}
                  size="clamp(2rem, 5vw, 3rem)"
                  ff="var(--font-maru-buri)"
                  fw={600}
                  lh={1.25}
                  c="var(--cl-color-ink)"
                  style={{ letterSpacing: '-0.02em', textWrap: 'balance', wordBreak: 'keep-all' }}
                >
                  필요한 섹션만 골라 만드는 모바일 청첩장
                </Title>
                <Text size="lg" c="var(--cl-color-ink-muted)">
                  갤러리, 지도, 계좌, 방명록, 참석 여부를 블록으로 넣고 카카오톡 링크로 보내요.
                </Text>
                <Button component={Link} href="/auth/signin" size="lg" mt="sm">
                  청첩장 만들기
                </Button>
                <Group gap="md">
                  {sampleInvitations.map((sample) => (
                    <Anchor key={sample.href} component={Link} href={sample.href} fw={500}>
                      {sample.label}
                    </Anchor>
                  ))}
                </Group>
              </Stack>

              <Box component="figure" m={0} w={{ base: '100%', xs: 300 }} maw={300}>
                <Text component="figcaption" size="sm" fw={500} c="var(--cl-color-ink-muted)" mb="xs">
                  샘플
                </Text>
                <Anchor component={Link} href={sampleInvitations[0].href} display="block">
                  <Image
                    src="/landing/sample-invitation.webp"
                    width={775}
                    height={1568}
                    sizes="300px"
                    priority
                    alt="샘플 청첩장 첫 화면. 강건우 & 정유리 이름 아래 노을 진 바닷가의 신랑 신부 사진, 2027년 1월 9일 토 오후 1시 더링크서울 5층 가든홀 안내와 인사말이 보인다."
                    style={{
                      width: '100%',
                      height: 'auto',
                      border: '1px solid var(--cl-color-line)',
                      borderRadius: 'var(--mantine-radius-lg)',
                    }}
                  />
                </Anchor>
              </Box>
            </Flex>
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
