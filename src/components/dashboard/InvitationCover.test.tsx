import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import type { Invitation, InvitationBlock } from "@camellia-letter/shared-types";
import { InvitationCover, getCoverImageUrl } from "./InvitationCover";

const EMOJI = /\p{Extended_Pictographic}/u;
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

const renderCover = (invitation: Invitation) =>
  render(
    <MantineProvider>
      <InvitationCover invitation={invitation} baseUrl={BASE_URL} />
    </MantineProvider>,
  );

describe('getCoverImageUrl', () => {
  it('mainImageUrl이 있으면 그 주소를 쓴다', () => {
    const invitation = makeInvitation({
      mainImageUrl: 'https://cdn.example/main.jpg',
      blocks: [heroBlock('https://cdn.example/hero.jpg')],
    });

    expect(getCoverImageUrl(invitation, BASE_URL)).toBe('https://cdn.example/main.jpg');
  });

  it('mainImageUrl이 없으면 순서가 가장 앞선 HERO 블록 사진을 쓴다', () => {
    const invitation = makeInvitation({
      blocks: [heroBlock('https://cdn.example/second.jpg', 5), heroBlock('https://cdn.example/first.jpg', 2)],
    });

    expect(getCoverImageUrl(invitation, BASE_URL)).toBe('https://cdn.example/first.jpg');
  });

  it('비어 있는 HERO 사진은 건너뛴다', () => {
    const invitation = makeInvitation({
      blocks: [heroBlock('', 1), heroBlock('https://cdn.example/hero.jpg', 2)],
    });

    expect(getCoverImageUrl(invitation, BASE_URL)).toBe('https://cdn.example/hero.jpg');
  });

  it('상대 경로에는 baseUrl을 붙인다', () => {
    const invitation = makeInvitation({ mainImageUrl: '/uploads/main.jpg' });

    expect(getCoverImageUrl(invitation, BASE_URL)).toBe(`${BASE_URL}/uploads/main.jpg`);
  });

  it('blocks가 배열이 아니어도 깨지지 않는다', () => {
    const invitation = makeInvitation({ blocks: {} as unknown as InvitationBlock[] });

    expect(getCoverImageUrl(invitation, BASE_URL)).toBeNull();
  });

  it('사진이 하나도 없으면 null', () => {
    expect(getCoverImageUrl(makeInvitation(), BASE_URL)).toBeNull();
  });
});

describe('InvitationCover', () => {
  it('사진이 있으면 화면 내용을 설명하는 alt로 대표 사진을 보여준다', () => {
    renderCover(makeInvitation({ mainImageUrl: 'https://cdn.example/main.jpg' }));

    const image = screen.getByRole('img', { name: '김민준 ♥ 이서연 청첩장 대표 사진' });
    expect(image).toHaveAttribute('src', 'https://cdn.example/main.jpg');
    expect(screen.queryByTestId('invitation-cover-fallback')).not.toBeInTheDocument();
  });

  it('사진이 없으면 종이색 면에 이름과 예식 날짜만 둔다', () => {
    const { container } = renderCover(makeInvitation());

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    const fallback = screen.getByTestId('invitation-cover-fallback');
    expect(fallback).toHaveAttribute('aria-hidden', 'true');
    expect(fallback.textContent).toContain('김민준');
    expect(fallback.textContent).toContain('이서연');
    expect(fallback.textContent).toContain('2027년 5월 15일');
    expect(fallback.style.background).not.toContain('gradient');
    expect(container.querySelector('svg')).toBeNull();
    expect(container.textContent).not.toMatch(EMOJI);
  });
});
