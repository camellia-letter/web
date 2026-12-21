'use client';

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Stack } from "@mantine/core";
import { SocialLoginButton } from "./SocialLoginButton";
import type { SocialProvider } from "./SocialLoginButton";

const PROVIDERS: SocialProvider[] = ['google', 'kakao'];

interface SocialLoginFormsProps {
  actions: Record<SocialProvider, () => Promise<void>>;
}

export const SocialLoginForms = ({ actions }: SocialLoginFormsProps) => {
  const [pending, setPending] = useState<SocialProvider | null>(null);

  // 뒤로 가기로 돌아오면 브라우저가 떠날 때의 화면을 그대로 되살리므로 진행 중 표시를 푼다
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setPending(null);
    };
    window.addEventListener('pageshow', handlePageShow);
    return () => window.removeEventListener('pageshow', handlePageShow);
  }, []);

  // 두 로그인이 겹치면 인증 쿠키가 덮여 로그인이 실패하므로 하나만 보낸다
  const handleSubmit = (event: FormEvent, provider: SocialProvider) => {
    if (pending) {
      event.preventDefault();
      return;
    }
    setPending(provider);
  };

  return (
    <Stack gap="sm">
      {PROVIDERS.map((provider) => (
        <form
          key={provider}
          action={actions[provider]}
          onSubmit={(event) => handleSubmit(event, provider)}
        >
          <SocialLoginButton
            provider={provider}
            pending={pending === provider}
            disabled={pending !== null && pending !== provider}
          />
        </form>
      ))}
    </Stack>
  );
};
