import { describe, it, expect } from "vitest";
import type { Invitation, InvitationBlock } from "@camellia-letter/shared-types";
import { getInvitationImagePath, getInvitationImageUrl } from "../invitationImage";

const BASE_URL = 'https://camellia.example';

const makeInvitation = (overrides: Partial<Invitation> = {}): Invitation => ({
  id: 'inv-1',
  slug: 'minjun-seoyeon',
  groomName: '김민준',
  brideName: '이서연',
  weddingDate: '2027-05-15T03:00:00.000Z',
  venue: '더채플앳청담',
  venueAddress: '서울 강남구',
  mainImageUrl: null,
  blocks: [],
  viewCount: 0,
  shareCount: 0,
  createdAt: new Date('2026-01-01'),
  updatedAt: new Date('2026-01-01'),
  ...overrides,
});

const heroBlock = (imageUrl: string, order = 1): InvitationBlock => ({
  id: `hero-${order}`,
  type: 'HERO',
  order,
  data: { imageUrl },
});

describe('getInvitationImageUrl', () => {
  it('mainImageUrl이 있으면 그 주소를 쓴다', () => {
    const invitation = makeInvitation({
      mainImageUrl: 'https://cdn.example/main.jpg',
      blocks: [heroBlock('https://cdn.example/hero.jpg')],
    });

    expect(getInvitationImageUrl(invitation, BASE_URL)).toBe('https://cdn.example/main.jpg');
  });

  it('mainImageUrl이 없으면 순서가 가장 앞선 HERO 블록 사진을 쓴다', () => {
    const invitation = makeInvitation({
      blocks: [heroBlock('https://cdn.example/second.jpg', 5), heroBlock('https://cdn.example/first.jpg', 2)],
    });

    expect(getInvitationImageUrl(invitation, BASE_URL)).toBe('https://cdn.example/first.jpg');
  });

  it('비어 있는 HERO 사진은 건너뛴다', () => {
    const invitation = makeInvitation({
      blocks: [heroBlock('', 1), heroBlock('https://cdn.example/hero.jpg', 2)],
    });

    expect(getInvitationImageUrl(invitation, BASE_URL)).toBe('https://cdn.example/hero.jpg');
  });

  it('상대 경로에는 baseUrl을 붙인다', () => {
    const invitation = makeInvitation({ mainImageUrl: '/uploads/main.jpg' });

    expect(getInvitationImageUrl(invitation, BASE_URL)).toBe(`${BASE_URL}/uploads/main.jpg`);
  });

  it('blocks가 배열이 아니어도 깨지지 않는다', () => {
    const invitation = makeInvitation({ blocks: {} as unknown as InvitationBlock[] });

    expect(getInvitationImageUrl(invitation, BASE_URL)).toBeNull();
  });

  it('사진이 하나도 없으면 null', () => {
    expect(getInvitationImageUrl(makeInvitation(), BASE_URL)).toBeNull();
  });
});

describe('getInvitationImagePath', () => {
  it('상대 경로를 그대로 돌려준다(절대 주소 변환은 쓰는 쪽이 한다)', () => {
    const invitation = makeInvitation({ blocks: [heroBlock('/uploads/hero.jpg')] });

    expect(getInvitationImagePath(invitation)).toBe('/uploads/hero.jpg');
  });
});
