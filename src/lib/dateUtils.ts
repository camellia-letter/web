/**
 * weddingDate 문자열을 안전하게 Date로 파싱합니다.
 * Invalid Date인 경우 null을 반환합니다.
 */
export const safeParseDate = (dateString: string): Date | null => {
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? null : date;
};

// 예식 일시는 접속 환경(서버는 UTC)과 관계없이 한국 시간으로 보여 준다. 한국은 서머타임이 없어 항상 +9시간이다.
const KST_TIME_ZONE = 'Asia/Seoul';
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** 한국 시간 기준 연·월·일·요일·시·분. month는 1~12, dayOfWeek는 0(일)~6(토) */
export const getKSTParts = (date: Date) => {
  const shifted = new Date(date.getTime() + KST_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    dayOfWeek: shifted.getUTCDay(),
    hours: shifted.getUTCHours(),
    minutes: shifted.getUTCMinutes(),
  };
};

/** 한국 시간 기준 날짜를 YYYY-MM-DD로 돌려준다 */
export const toKSTDateString = (date: Date): string =>
  new Date(date.getTime() + KST_OFFSET_MS).toISOString().slice(0, 10);

/** 한국 시간 날짜 기준 D-day 문구. Invalid Date면 빈 문자열을 반환합니다. */
export const formatDday = (dateString: string, now: Date = new Date()): string => {
  const date = safeParseDate(dateString);
  if (!date) return '';

  const toDayNumber = (value: Date) => Math.floor((value.getTime() + KST_OFFSET_MS) / DAY_MS);
  const diff = toDayNumber(date) - toDayNumber(now);

  if (diff === 0) return 'D-Day';
  return diff > 0 ? `D-${diff}` : `D+${Math.abs(diff)}`;
};

/**
 * 날짜를 한국어 형식으로 포맷합니다.
 * Invalid Date인 경우 fallback 문자열을 반환합니다.
 */
export const formatDateKR = (
  dateString: string,
  options?: Intl.DateTimeFormatOptions,
  fallback = '날짜 미정',
): string => {
  const date = safeParseDate(dateString);
  if (!date) return fallback;
  return date.toLocaleDateString('ko-KR', { timeZone: KST_TIME_ZONE, ...options });
};

/**
 * 날짜를 한국어 시간 형식으로 포맷합니다.
 * Invalid Date인 경우 fallback 문자열을 반환합니다.
 *
 * SSR hydration 일관성을 위해 수동으로 포맷팅합니다.
 */
export const formatTimeKR = (
  dateString: string,
  options?: Intl.DateTimeFormatOptions,
  fallback = '',
): string => {
  const date = safeParseDate(dateString);
  if (!date) return fallback;

  const hour12 = options?.hour12 ?? false;
  const { hours, minutes } = getKSTParts(date);

  if (hour12) {
    const period = hours < 12 ? '오전' : '오후';
    const displayHour = hours % 12 || 12;
    const hourStr = String(displayHour).padStart(2, '0');
    const minuteStr = String(minutes).padStart(2, '0');
    return `${period} ${hourStr}:${minuteStr}`;
  }

  const hourStr = String(hours).padStart(2, '0');
  const minuteStr = String(minutes).padStart(2, '0');
  return `${hourStr}:${minuteStr}`;
};
