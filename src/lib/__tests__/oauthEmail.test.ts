import type { Profile } from 'next-auth';
import { describe, expect, it } from 'vitest';
import { isOAuthEmailVerified } from '../oauthEmail';

// 제공자 원본 응답은 Profile 타입 선언과 다른 모양(문자열 'true' 등)으로 올 수 있다
const raw = (value: Record<string, unknown>) => value as Profile;

describe('isOAuthEmailVerified', () => {
  it('Google은 email_verified가 true일 때만 검증된 것으로 본다', () => {
    expect(isOAuthEmailVerified('google', { email: 'a@b.com', email_verified: true })).toBe(true);
    expect(isOAuthEmailVerified('google', { email: 'a@b.com', email_verified: false })).toBe(false);
    expect(isOAuthEmailVerified('google', { email: 'a@b.com' })).toBe(false);
    // Google 문서 예시처럼 문자열로 온 경우도 같은 뜻으로 읽는다
    expect(isOAuthEmailVerified('google', raw({ email: 'a@b.com', email_verified: 'true' }))).toBe(true);
    expect(isOAuthEmailVerified('google', raw({ email: 'a@b.com', email_verified: 'false' }))).toBe(false);
  });

  it('Kakao는 is_email_valid와 is_email_verified가 모두 true여야 한다', () => {
    const kakao = (account: Record<string, unknown>) => ({
      id: '1',
      kakao_account: { email: 'a@b.com', ...account },
    });

    expect(
      isOAuthEmailVerified('kakao', kakao({ is_email_valid: true, is_email_verified: true })),
    ).toBe(true);
    expect(
      isOAuthEmailVerified('kakao', kakao({ is_email_valid: true, is_email_verified: false })),
    ).toBe(false);
    expect(
      isOAuthEmailVerified('kakao', kakao({ is_email_valid: false, is_email_verified: true })),
    ).toBe(false);
    expect(isOAuthEmailVerified('kakao', kakao({}))).toBe(false);
    expect(isOAuthEmailVerified('kakao', { id: '1' })).toBe(false);
  });

  it('Kakao 응답에 email_verified가 있어도 kakao_account 신호만 본다', () => {
    expect(isOAuthEmailVerified('kakao', { id: '1', email_verified: true })).toBe(false);
  });

  it('검증 신호를 주지 않는 제공자와 프로필이 없는 경우는 미검증이다', () => {
    expect(isOAuthEmailVerified('naver', { email: 'a@b.com', email_verified: true })).toBe(false);
    expect(isOAuthEmailVerified('google', undefined)).toBe(false);
    expect(isOAuthEmailVerified(undefined, { email_verified: true })).toBe(false);
  });
});
