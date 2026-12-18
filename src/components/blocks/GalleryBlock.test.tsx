import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { GalleryBlock } from "./GalleryBlock";

const R2 = 'https://images.camellia.example';
const ORIGINAL = `${R2}/gallery/abc.jpg`;
const THUMBNAIL = `${R2}/gallery/abc.thumb.webp`;
const GIF = `${R2}/gallery/moving.gif`;

const renderGallery = () =>
  render(
    <MantineProvider>
      <ThemeProvider theme={DEFAULT_THEME}>
        <GalleryBlock data={{ images: [{ url: ORIGINAL }, { url: GIF }] }} />
      </ThemeProvider>
    </MantineProvider>,
  );

const getCell = (index: number) =>
  within(screen.getByRole('button', { name: `갤러리 이미지 ${index} 확대` })).getByRole('img');

describe('GalleryBlock', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_R2_PUBLIC_URL', R2);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('격자 셀은 목록용 썸네일을 먼저 보여주고, gif는 원본을 쓴다', () => {
    renderGallery();

    expect(getCell(1)).toHaveAttribute('src', THUMBNAIL);
    expect(getCell(2)).toHaveAttribute('src', GIF);
  });

  it('썸네일을 불러오지 못한 셀은 원본으로 다시 시도한다', () => {
    renderGallery();

    fireEvent.error(getCell(1));

    expect(getCell(1)).toHaveAttribute('src', ORIGINAL);
  });

  it('라이트박스는 원본을 보여준다', async () => {
    renderGallery();

    fireEvent.click(screen.getByRole('button', { name: '갤러리 이미지 1 확대' }));

    const dialog = await screen.findByRole('dialog');
    const slides = within(dialog).getAllByRole('img');
    expect(slides.map((slide) => slide.getAttribute('src'))).toEqual([ORIGINAL, GIF]);
  });
});
