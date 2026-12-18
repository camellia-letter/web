import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import { HeaderBlock } from "./HeaderBlock";
import { ThemeProvider } from "@/contexts/ThemeContext";

describe('HeaderBlock', () => {
  it('신랑·신부 이름 제목에 사용자가 고른 폰트를 쓴다', () => {
    render(
      <MantineProvider>
        <ThemeProvider theme={{ ...DEFAULT_THEME, fontFamily: 'gowun-batang' }}>
          <HeaderBlock data={{}} groomName="홍길동" brideName="김영희" />
        </ThemeProvider>
      </MantineProvider>,
    );

    const title = screen.getByRole('heading', { name: '홍길동 & 김영희' });
    expect(title.style.fontFamily).toContain('Gowun Batang');
    expect(title.style.fontFamily).not.toContain('noto-serif');
  });
});
