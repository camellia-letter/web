import type { Profile } from 'next-auth';

/**
 * OAuth 제공자가 이메일 소유를 검증했다고 알려 줬는지 판단한다.
 *
 * api는 이 값이 true일 때만 같은 이메일의 기존 사용자에 새 OAuth 계정을 연결한다.
 * 신호가 없거나 false이면, 또는 신호를 주지 않는 제공자(네이버 등)이면 false다.
 *
 * - Google: OpenID Connect ID 토큰의 `email_verified`
 * - Kakao: 사용자 정보 `kakao_account.is_email_valid`(다른 계정에 쓰여 만료되지 않음)와
 *   `kakao_account.is_email_verified`(인증 완료)가 모두 true
 */
const isTrue = (value: unknown): boolean => value === true || value === 'true';

interface KakaoAccountEmail {
  is_email_valid?: unknown;
  is_email_verified?: unknown;
}

export const isOAuthEmailVerified = (
  provider: string | undefined,
  profile: Profile | undefined,
): boolean => {
  if (!profile) return false;

  switch (provider) {
    case 'google':
      return isTrue(profile.email_verified);
    case 'kakao': {
      const kakaoAccount = profile.kakao_account as KakaoAccountEmail | undefined;
      return isTrue(kakaoAccount?.is_email_valid) && isTrue(kakaoAccount?.is_email_verified);
    }
    default:
      return false;
  }
};
