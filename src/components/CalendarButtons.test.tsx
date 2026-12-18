import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import { CalendarButtons } from "./CalendarButtons";
import { ThemeProvider } from "@/contexts/ThemeContext";

describe('CalendarButtons', () => {
  const props = {
    groomName: '홍길동',
    brideName: '김영희',
    weddingDate: '2026-03-15T12:00:00',
    venue: '서울 웨딩홀',
    venueAddress: '서울특별시 강남구',
  };

  it('테마에서 고른 모서리 둥글기를 모든 버튼에 적용한다', () => {
    render(
      <MantineProvider>
        <ThemeProvider theme={{ ...DEFAULT_THEME, borderRadius: 'small' }}>
          <CalendarButtons {...props} />
        </ThemeProvider>
      </MantineProvider>,
    );

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(3);
    buttons.forEach((button) => {
      expect(button.style.getPropertyValue('--button-radius')).toBe('0.25rem');
    });
  });

  it('네이버 캘린더 버튼은 말풍선이 아닌 캘린더 아이콘을 쓴다', () => {
    render(
      <MantineProvider>
        <CalendarButtons {...props} />
      </MantineProvider>,
    );

    const naverButton = screen.getByRole('button', { name: '네이버 캘린더에 추가' });
    expect(naverButton.querySelector('.tabler-icon-calendar')).not.toBeNull();
    expect(naverButton.querySelector('.tabler-icon-message-circle')).toBeNull();
  });
});
