import "server-only";
import type { UserStatusInfo } from "@/types/auth.types";
import { API_URL, fetchWithTimeout, logError } from "@/lib/api";
import { internalApiHeaders } from "@/lib/internalApi";

/**
 * INTERNAL_API_SECRET 헤더가 필요한 api 호출만 모은 서버 전용 모듈
 *
 * "server-only"를 import하므로 클라이언트 컴포넌트에서 이 모듈을 가져오면 next build가 실패한다.
 * 서버와 클라이언트가 함께 쓰는 호출은 @/lib/api에 둔다.
 */
export const getUserStatus = async (userId: string): Promise<UserStatusInfo | null> => {
  try {
    const res = await fetchWithTimeout(`${API_URL}/api/auth/status?userId=${encodeURIComponent(userId)}`, {
      cache: 'no-store',
      headers: internalApiHeaders(),
    });

    if (!res.ok) {
      return null;
    }

    const contentType = res.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      logError('Failed to fetch user status:', new Error(`Expected JSON but got ${contentType}`));
      return null;
    }

    return res.json();
  } catch (error) {
    logError('Failed to fetch user status:', error);
    return null;
  }
};
