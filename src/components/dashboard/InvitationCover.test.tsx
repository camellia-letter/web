import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import type { Invitation, InvitationBlock } from "@camellia-letter/shared-types";
import { InvitationCover } from "./InvitationCover";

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

describe('InvitationCover', () => {
  it('사진이 있으면 화면 내용을 설명하는 alt로 대표 사진을 보여준다', () => {
    renderCover(makeInvitation({ mainImageUrl: 'https://cdn.example/main.jpg' }));

    const image = screen.getByRole('img', { name: '김민준 ♥ 이서연 청첩장 대표 사진' });
    expect(image).toHaveAttribute('src', 'https://cdn.example/main.jpg');
    expect(screen.queryByTestId('invitation-cover-fallback')).not.toBeInTheDocument();
  });

  it('화면 밖 카드의 사진은 가까워질 때 받고 비동기로 디코딩한다', () => {
    renderCover(makeInvitation({ mainImageUrl: 'https://cdn.example/main.jpg' }));

    const image = screen.getByRole('img', { name: '김민준 ♥ 이서연 청첩장 대표 사진' });
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(image).toHaveAttribute('decoding', 'async');
  });

  it('지연 로딩으로 아직 받지 않은 사진은 실패로 보지 않는다', () => {
    // 아직 요청 전인 img는 complete가 false이고 naturalWidth가 0이다
    const complete = vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(false);
    const naturalWidth = vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(0);

    try {
      renderCover(makeInvitation({ mainImageUrl: 'https://cdn.example/main.jpg' }));

      expect(screen.getByRole('img', { name: '김민준 ♥ 이서연 청첩장 대표 사진' })).toBeInTheDocument();
      expect(screen.queryByTestId('invitation-cover-fallback')).not.toBeInTheDocument();
    } finally {
      complete.mockRestore();
      naturalWidth.mockRestore();
    }
  });

  it('mainImageUrl이 없으면 HERO 블록 사진을 사이트 주소와 합쳐 보여준다', () => {
    renderCover(makeInvitation({ blocks: [heroBlock('/uploads/hero.jpg')] }));

    expect(screen.getByRole('img', { name: '김민준 ♥ 이서연 청첩장 대표 사진' })).toHaveAttribute(
      'src',
      `${BASE_URL}/uploads/hero.jpg`,
    );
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

  it('사진 주소가 깨져 로드에 실패하면 사진 없음 대체 화면으로 바꾼다', () => {
    renderCover(makeInvitation({ mainImageUrl: 'https://cdn.example/missing.jpg' }));

    fireEvent.error(screen.getByRole('img', { name: '김민준 ♥ 이서연 청첩장 대표 사진' }));

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    const fallback = screen.getByTestId('invitation-cover-fallback');
    expect(fallback.textContent).toContain('김민준');
    expect(fallback.textContent).toContain('2027년 5월 15일');
  });

  it('화면에 붙기 전에 이미 로드에 실패한 사진도 대체 화면으로 바꾼다', () => {
    // 서버 렌더링된 img가 하이드레이션 전에 실패하면 onError가 다시 오지 않는다
    const complete = vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    const naturalWidth = vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(0);

    try {
      renderCover(makeInvitation({ mainImageUrl: 'https://cdn.example/missing.jpg' }));

      expect(screen.queryByRole('img')).not.toBeInTheDocument();
      expect(screen.getByTestId('invitation-cover-fallback')).toBeInTheDocument();
    } finally {
      complete.mockRestore();
      naturalWidth.mockRestore();
    }
  });
});
