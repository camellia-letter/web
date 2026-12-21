import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { formatDateKR, formatDday, formatTimeKR, getKSTParts, toKSTDateString } from '../dateUtils';

const FULL_DATE = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' } as const;

describe.each(['UTC', 'America/Los_Angeles', 'Asia/Seoul'])('실행 환경 시간대가 %s일 때', (timeZone) => {
  const originalTimeZone = process.env.TZ;

  beforeEach(() => {
    process.env.TZ = timeZone;
  });

  afterEach(() => {
    if (originalTimeZone === undefined) delete process.env.TZ;
    else process.env.TZ = originalTimeZone;
  });

  it('예식 날짜와 시각을 한국 시간으로 보여 준다', () => {
    const wedding = '2026-08-08T04:00:00.000Z';
    expect(formatDateKR(wedding, FULL_DATE)).toBe('2026년 8월 8일 토요일');
    expect(formatTimeKR(wedding, { hour12: true })).toBe('오후 01:00');
    expect(getKSTParts(new Date(wedding))).toEqual({
      year: 2026,
      month: 8,
      day: 8,
      dayOfWeek: 6,
      hours: 13,
      minutes: 0,
    });
  });

  it('UTC로는 전날인 이른 오전 예식도 한국 날짜로 보여 준다', () => {
    const wedding = '2026-12-31T23:30:00.000Z';
    expect(formatDateKR(wedding, FULL_DATE)).toBe('2027년 1월 1일 금요일');
    expect(formatTimeKR(wedding)).toBe('08:30');
    expect(toKSTDateString(new Date(wedding))).toBe('2027-01-01');
  });

  it('D-day는 한국 날짜가 바뀌는 자정에 바뀐다', () => {
    const wedding = '2026-08-08T04:00:00.000Z';
    expect(formatDday(wedding, new Date('2026-08-07T14:59:59Z'))).toBe('D-1');
    expect(formatDday(wedding, new Date('2026-08-07T15:00:00Z'))).toBe('D-Day');
    expect(formatDday(wedding, new Date('2026-08-08T14:59:59Z'))).toBe('D-Day');
    expect(formatDday(wedding, new Date('2026-08-08T15:00:00Z'))).toBe('D+1');
  });
});

describe('잘못된 날짜', () => {
  it('대체 문구를 돌려준다', () => {
    expect(formatDateKR('not-a-date')).toBe('날짜 미정');
    expect(formatTimeKR('not-a-date')).toBe('');
    expect(formatDday('not-a-date')).toBe('');
  });
});
