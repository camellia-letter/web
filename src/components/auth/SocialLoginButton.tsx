import { Button, Loader } from "@mantine/core";
import type { CSSProperties, ReactNode } from "react";

export type SocialProvider = 'google' | 'kakao';

type SocialBrand = {
  label: string;
  pendingLabel: string;
  mark: ReactNode;
  background: string;
  hover: string;
  color: string;
  border: string;
};

/** 각 마크는 공급사 가이드 상 원본 비율/색상을 그대로 사용한다 */
const GOOGLE_MARK = (
  <svg width={18} height={18} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

export const KAKAO_MARK = (
  <svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" focusable="false">
    <path
      fill="#000000"
      d="M9 1.5C4.582 1.5 1 4.287 1 7.723c0 2.212 1.484 4.153 3.715 5.25-.124.442-.794 2.85-.821 3.039 0 0-.016.136.072.188.088.051.192.011.192.011.264-.037 3.068-1.999 3.553-2.338.338.047.685.072 1.039.072 4.418 0 8-2.787 8-6.222C17 4.287 13.418 1.5 9 1.5z"
    />
  </svg>
);

const SOCIAL_BRANDS: Record<SocialProvider, SocialBrand> = {
  google: {
    label: 'Google 계정으로 로그인',
    pendingLabel: 'Google로 이동하는 중',
    mark: GOOGLE_MARK,
    background: '#ffffff',
    hover: '#f7f8f8',
    color: '#1f1f1f',
    border: '1px solid #747775',
  },
  kakao: {
    label: '카카오 로그인',
    pendingLabel: '카카오로 이동하는 중',
    mark: KAKAO_MARK,
    background: '#fee500',
    hover: '#f2da00',
    color: 'rgba(0, 0, 0, 0.85)',
    border: '1px solid transparent',
  },
};

/** 마크 폭이 달라도 라벨이 같은 위치에 오도록 고정 폭 박스에 담는다 */
const MARK_BOX: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 20,
};

type SocialLoginButtonProps = {
  provider: SocialProvider;
  /** 이 버튼으로 로그인하러 가는 중 */
  pending?: boolean;
  /** 다른 버튼으로 로그인하러 가는 중 */
  disabled?: boolean;
};

export const SocialLoginButton = ({ provider, pending = false, disabled = false }: SocialLoginButtonProps) => {
  const brand = SOCIAL_BRANDS[provider];

  return (
    <Button
      type="submit"
      disabled={disabled}
      aria-busy={pending}
      fullWidth
      justify="space-between"
      h={48}
      px={16}
      radius={6}
      leftSection={
        <span style={MARK_BOX}>
          {pending ? <Loader size={18} color={brand.color} aria-hidden /> : brand.mark}
        </span>
      }
      rightSection={<span style={MARK_BOX} />}
      styles={{
        root: {
          // Mantine varsResolver가 --button-color를 항상 덮어쓰므로 색상은 직접 지정한다
          color: brand.color,
          '--button-bg': brand.background,
          '--button-hover': brand.hover,
          '--button-bd': brand.border,
          maxWidth: 320,
          opacity: disabled ? 0.5 : undefined,
          margin: '0 auto',
        } as CSSProperties,
        label: {
          fontSize: 15,
          fontWeight: 600,
        },
      }}
    >
      {pending ? brand.pendingLabel : brand.label}
    </Button>
  );
};
