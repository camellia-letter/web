import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { CoverPhoto } from "./CoverPhoto";

const R2 = 'https://images.camellia.example';
const ORIGINAL = `${R2}/hero/abc.jpg`;
const THUMBNAIL = `${R2}/hero/abc.thumb.webp`;
const ALT = '대표 사진';

const renderPhoto = (src: string) =>
  render(
    <MantineProvider>
      <CoverPhoto src={src} alt={ALT} fallback={<div data-testid="cover-fallback" />} />
    </MantineProvider>,
  );

const getPhoto = () => screen.getByRole('img', { name: ALT });

describe('CoverPhoto', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_R2_PUBLIC_URL', R2);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('R2에 올린 사진은 목록용 썸네일을 먼저 보여준다', () => {
    renderPhoto(ORIGINAL);

    expect(getPhoto()).toHaveAttribute('src', THUMBNAIL);
  });

  it('썸네일을 불러오지 못하면 원본으로 한 번 다시 시도한다', () => {
    renderPhoto(ORIGINAL);

    fireEvent.error(getPhoto());

    expect(getPhoto()).toHaveAttribute('src', ORIGINAL);
    expect(screen.queryByTestId('cover-fallback')).not.toBeInTheDocument();
  });

  it('원본까지 실패하면 대체 화면을 보여준다', () => {
    renderPhoto(ORIGINAL);

    fireEvent.error(getPhoto());
    fireEvent.error(getPhoto());

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByTestId('cover-fallback')).toBeInTheDocument();
  });

  it('하이드레이션 전에 썸네일이 이미 실패했으면 대체 화면 대신 원본을 시도한다', () => {
    // 서버 렌더링된 img가 붙기 전에 실패하면 complete가 true이고 naturalWidth가 0이며 onError는 다시 오지 않는다
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(0);

    renderPhoto(ORIGINAL);

    expect(getPhoto()).toHaveAttribute('src', ORIGINAL);
    expect(screen.queryByTestId('cover-fallback')).not.toBeInTheDocument();
  });

  it('하이드레이션 전에 이미 실패한 사진이 썸네일 없는 주소면 바로 대체 화면을 보여준다', () => {
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(0);

    renderPhoto('https://cdn.example/missing.jpg');

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByTestId('cover-fallback')).toBeInTheDocument();
  });

  it.each([
    ['gif', `${R2}/hero/abc.gif`],
    ['외부 주소', 'https://cdn.example/hero.jpg'],
    ['상대 경로', '/uploads/hero.jpg'],
  ])('%s는 원본을 그대로 쓰고 실패하면 바로 대체 화면을 보여준다', (_label, src) => {
    renderPhoto(src);

    expect(getPhoto()).toHaveAttribute('src', src);
    fireEvent.error(getPhoto());
    expect(screen.getByTestId('cover-fallback')).toBeInTheDocument();
  });

  it('R2 공개 주소가 설정되지 않으면 원본을 그대로 쓴다', () => {
    vi.stubEnv('NEXT_PUBLIC_R2_PUBLIC_URL', '');

    renderPhoto(ORIGINAL);

    expect(getPhoto()).toHaveAttribute('src', ORIGINAL);
  });
});
