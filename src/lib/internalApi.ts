import "server-only";

/**
 * web 서버만 부를 수 있는 api 엔드포인트(auth/oauth-signin, auth/status)에 붙이는 인증 헤더
 *
 * INTERNAL_API_SECRET은 api와 공유하는 서버 전용 값이다. NEXT_PUBLIC_ 접두사를 붙이면
 * 브라우저 번들에 들어가므로 붙이지 않는다. 서버 코드(NextAuth 콜백, 서버 컴포넌트)에서만 부른다.
 */
export const INTERNAL_SECRET_HEADER = 'X-Internal-Secret';

export const internalApiHeaders = (): Record<string, string> => {
  const secret = process.env.INTERNAL_API_SECRET;
  if (!secret) {
    throw new Error('INTERNAL_API_SECRET is not set');
  }
  return { [INTERNAL_SECRET_HEADER]: secret };
};
