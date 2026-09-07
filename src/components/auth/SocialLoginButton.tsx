import { Button } from "@mantine/core";
import type { CSSProperties, ReactNode } from "react";

type SocialProvider = 'google' | 'kakao' | 'naver';

type SocialBrand = {
  label: string;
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

const KAKAO_MARK = (
  <svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" focusable="false">
    <path
      fill="#000000"
      d="M9 1.5C4.582 1.5 1 4.287 1 7.723c0 2.212 1.484 4.153 3.715 5.25-.124.442-.794 2.85-.821 3.039 0 0-.016.136.072.188.088.051.192.011.192.011.264-.037 3.068-1.999 3.553-2.338.338.047.685.072 1.039.072 4.418 0 8-2.787 8-6.222C17 4.287 13.418 1.5 9 1.5z"
    />
  </svg>
);

const NAVER_MARK = (
  <svg width={16} height={16} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path
      fill="#FFFFFF"
      d="M13.5615 10.7014L6.16571 0H0V20H6.43848V9.29804L13.8343 20H20V0H13.5615V10.7014Z"
    />
  </svg>
);

const SOCIAL_BRANDS: Record<SocialProvider, SocialBrand> = {
  google: {
    label: 'Google 계정으로 로그인',
    mark: GOOGLE_MARK,
    background: '#ffffff',
    hover: '#f7f8f8',
    color: '#1f1f1f',
    border: '1px solid #747775',
  },
  kakao: {
    label: '카카오 로그인',
    mark: KAKAO_MARK,
    background: '#fee500',
    hover: '#f2da00',
    color: 'rgba(0, 0, 0, 0.85)',
    border: '1px solid transparent',
  },
  naver: {
    label: '네이버 로그인',
    mark: NAVER_MARK,
    background: '#03c75a',
    hover: '#02b351',
    color: '#ffffff',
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
  disabled?: boolean;
};

export const SocialLoginButton = ({ provider, disabled = false }: SocialLoginButtonProps) => {
  const brand = SOCIAL_BRANDS[provider];

  return (
    <Button
      type="submit"
      fullWidth
      disabled={disabled}
      justify="space-between"
      h={48}
      px={16}
      radius={6}
      leftSection={<span style={MARK_BOX}>{brand.mark}</span>}
      rightSection={<span style={MARK_BOX} />}
      styles={{
        root: {
          '--button-bg': brand.background,
          '--button-hover': brand.hover,
          '--button-color': brand.color,
          '--button-bd': brand.border,
          maxWidth: 320,
          margin: '0 auto',
        } as CSSProperties,
        label: {
          fontFamily: 'var(--font-noto-sans)',
          fontSize: 15,
          fontWeight: 600,
        },
      }}
    >
      {brand.label}
    </Button>
  );
};
