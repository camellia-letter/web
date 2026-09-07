import { signIn } from "@/auth";
import { SignInHelpDialog } from "@/components/SignInHelpDialog";
import { SocialLoginButton } from "@/components/auth/SocialLoginButton";
import { Anchor, Divider, Flex, Paper, Stack, Text, Title } from "@mantine/core";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: '로그인 - Camellia Letter',
  description: '소셜 계정으로 간편하게 로그인하세요',
};
import Link from "next/link";

const SignInPage = () => {
  const isNaverEnabled = Boolean(process.env.NAVER_CLIENT_ID && process.env.NAVER_CLIENT_SECRET);

  return (
    <Flex
      px="md"
      py={48}
      mih="100vh"
      justify="center"
      align="center"
      style={{
        background: 'linear-gradient(135deg, #fff1f2 0%, #ffffff 55%, #f5f5f4 100%)',
      }}
    >
      <Paper
        withBorder
        radius="xl"
        shadow="xl"
        p="xl"
        style={{
          width: '100%',
          maxWidth: 480,
          backgroundColor: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)',
          borderColor: 'rgba(255,255,255,0.7)',
        }}
      >
        <Stack gap="lg" align="stretch">
          <Stack gap="sm" align="center">
            <Title order={1} ta="center">
              로그인
            </Title>
            <Text c="dimmed" size="md" ta="center">
              소셜 계정으로 간편하게 시작하세요
            </Text>
          </Stack>

          <Stack gap="sm">
            <form
              action={async () => {
                'use server';
                await signIn('google', { redirectTo: '/dashboard' });
              }}
            >
              <SocialLoginButton provider="google" />
            </form>

            <form
              action={async () => {
                'use server';
                await signIn('kakao', { redirectTo: '/dashboard' });
              }}
            >
              <SocialLoginButton provider="kakao" />
            </form>

            {isNaverEnabled ? (
              <form
                action={async () => {
                  'use server';
                  await signIn('naver', { redirectTo: '/dashboard' });
                }}
              >
                <SocialLoginButton provider="naver" />
              </form>
            ) : (
              <SocialLoginButton provider="naver" disabled />
            )}
          </Stack>

          <Divider />

          <Stack gap="sm" align="center">
            <SignInHelpDialog />
            <Anchor component={Link} href="/" c="dimmed" size="sm">
              홈으로 돌아가기
            </Anchor>
          </Stack>
        </Stack>
      </Paper>
    </Flex>
  );
};

export default SignInPage;
