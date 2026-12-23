import { signIn } from "@/auth";
import { SocialLoginForms } from "@/components/auth/SocialLoginForms";
import { Anchor, Divider, Flex, Paper, Stack, Text, Title } from "@mantine/core";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: '로그인 - CamelliaLetter',
  description: 'Google 또는 카카오 계정으로 CamelliaLetter에 로그인해요',
};
import { Link } from "@/components/ui/Link";

const signInWithGoogle = async () => {
  'use server';
  await signIn('google', { redirectTo: '/dashboard' });
};

const signInWithKakao = async () => {
  'use server';
  await signIn('kakao', { redirectTo: '/dashboard' });
};

const SignInPage = () => {
  return (
    <Flex
      px="md"
      py={48}
      mih="100vh"
      justify="center"
      align="center"
      bg="var(--cl-color-paper)"
    >
      <Paper
        withBorder
        radius="lg"
        p="xl"
        w="100%"
        maw={440}
        style={{ borderColor: 'var(--cl-color-line)' }}
      >
        <Stack gap="lg" align="stretch">
          <Stack gap="xs">
            <Text fw={700} c="var(--cl-color-ink)">
              CamelliaLetter
            </Text>
            <Title order={1} size="1.75rem" fw={600} c="var(--cl-color-ink)">
              로그인
            </Title>
            <Text c="dimmed">
              Google 또는 카카오 계정으로 로그인해요. 따로 가입할 필요는 없어요.
            </Text>
          </Stack>

          <SocialLoginForms actions={{ google: signInWithGoogle, kakao: signInWithKakao }} />

          <Text size="sm" c="dimmed">
            처음 로그인하면 관리자가 계정을 확인한 뒤에 청첩장을 만들 수 있어요.
          </Text>

          <Text size="xs" c="dimmed">
            로그인하면{' '}
            <Anchor component={Link} href="/terms" size="xs" c="inherit" underline="always">
              이용약관
            </Anchor>
            과{' '}
            <Anchor component={Link} href="/privacy" size="xs" c="inherit" underline="always">
              개인정보처리방침
            </Anchor>
            에 동의하는 것으로 봐요.
          </Text>

          <Divider color="var(--cl-color-line)" />

          <Anchor component={Link} href="/" c="dimmed" size="sm">
            홈으로 돌아가기
          </Anchor>
        </Stack>
      </Paper>
    </Flex>
  );
};

export default SignInPage;
