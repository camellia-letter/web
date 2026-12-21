import { describe, it, expect, vi, beforeEach } from "vitest";
import type { Invitation, InvitationBlock } from "@camellia-letter/shared-types";
import { getInvitationByIdOrSlug } from "@/lib/api";
import { generateMetadata } from "./page";

vi.mock("@/lib/api", () => ({
  getInvitationByIdOrSlug: vi.fn(),
}));

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:4000';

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

const metadataFor = async (invitation: Invitation) => {
  vi.mocked(getInvitationByIdOrSlug).mockResolvedValue(invitation);
  return generateMetadata({ params: Promise.resolve({ id: invitation.slug ?? invitation.id }) });
};

const ogImageUrl = (metadata: Awaited<ReturnType<typeof generateMetadata>>) => {
  const images = metadata.openGraph?.images;
  const first = Array.isArray(images) ? images[0] : images;
  return typeof first === 'object' && first !== null && 'url' in first ? String(first.url) : first;
};

describe('청첩장 페이지 메타데이터 대표 사진', () => {
  beforeEach(() => {
    vi.mocked(getInvitationByIdOrSlug).mockReset();
  });

  it('mainImageUrl이 비어 있으면 첫 HERO 블록 사진으로 OG·트위터 이미지를 채운다', async () => {
    const metadata = await metadataFor(
      makeInvitation({ blocks: [heroBlock('https://cdn.example/hero.jpg')] }),
    );

    expect(ogImageUrl(metadata)).toBe('https://cdn.example/hero.jpg');
    expect(metadata.twitter?.images).toEqual(['https://cdn.example/hero.jpg']);
  });

  it('HERO 사진이 상대 경로면 사이트 주소를 붙인다', async () => {
    const metadata = await metadataFor(makeInvitation({ blocks: [heroBlock('/uploads/hero.jpg')] }));

    expect(ogImageUrl(metadata)).toBe(`${BASE_URL}/uploads/hero.jpg`);
  });

  it('mainImageUrl이 있으면 HERO 사진보다 먼저 쓴다', async () => {
    const metadata = await metadataFor(
      makeInvitation({
        mainImageUrl: 'https://cdn.example/main.jpg',
        blocks: [heroBlock('https://cdn.example/hero.jpg')],
      }),
    );

    expect(ogImageUrl(metadata)).toBe('https://cdn.example/main.jpg');
  });

  it('사진이 하나도 없으면 OG 이미지를 넣지 않는다', async () => {
    const metadata = await metadataFor(makeInvitation());

    expect(metadata.openGraph?.images).toBeUndefined();
    expect(metadata.twitter?.images).toBeUndefined();
  });
});
