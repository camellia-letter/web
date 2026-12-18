import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import { RsvpBlock } from "./RsvpBlock";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { createRsvp } from "@/lib/api";

vi.mock('@/lib/api', () => ({
  createRsvp: vi.fn(),
}));

const EMOJI = /\p{Extended_Pictographic}/u;

const renderRsvp = () => {
  return render(
    <MantineProvider>
      <ThemeProvider theme={DEFAULT_THEME}>
        <RsvpBlock invitationId="inv-1" data={{ showGuestCount: true }} />
      </ThemeProvider>
    </MantineProvider>,
  );
};

describe('RsvpBlock 참석 여부 선택', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('이모지 없는 텍스트 선택지를 이름 있는 radiogroup으로 보여준다', () => {
    const { container } = renderRsvp();

    const group = screen.getByRole('radiogroup', { name: /참석 여부/ });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole('radio').map((radio) => radio.textContent)).toEqual([
      '참석',
      '불참',
      '미정',
    ]);
    expect(container.textContent).not.toMatch(EMOJI);
  });

  it('선택된 항목만 Tab 순서에 들어간다', () => {
    renderRsvp();

    expect(screen.getByRole('radio', { name: '참석' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: '참석' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('radio', { name: '불참' })).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('radio', { name: '미정' })).toHaveAttribute('tabindex', '-1');
  });

  it('화살표 키로 선택을 옮길 수 있다', () => {
    renderRsvp();

    const attending = screen.getByRole('radio', { name: '참석' });
    attending.focus();
    fireEvent.keyDown(attending, { key: 'ArrowRight', code: 'ArrowRight' });

    const notAttending = screen.getByRole('radio', { name: '불참' });
    expect(notAttending).toHaveAttribute('aria-checked', 'true');
    expect(notAttending).toHaveFocus();
    expect(attending).toHaveAttribute('aria-checked', 'false');
    // 불참이면 참석 인원을 묻지 않는다
    expect(screen.queryByLabelText('참석 인원 (본인 포함)')).not.toBeInTheDocument();
  });

  it('클릭으로 선택할 수 있다', () => {
    renderRsvp();

    fireEvent.click(screen.getByRole('radio', { name: '미정' }));

    expect(screen.getByRole('radio', { name: '미정' })).toHaveAttribute('aria-checked', 'true');
  });

  it('제출하면 이모지 없이 완료 안내를 보여준다', async () => {
    vi.mocked(createRsvp).mockResolvedValue({ id: 'rsvp-1' } as Awaited<ReturnType<typeof createRsvp>>);
    const { container } = renderRsvp();

    fireEvent.change(screen.getByLabelText(/이름/), { target: { value: '홍길동' } });
    fireEvent.click(screen.getByRole('button', { name: '참석 여부 제출' }));

    await waitFor(() => {
      expect(screen.getByText('참석 여부를 전했어요. 감사합니다.')).toBeInTheDocument();
    });
    expect(container.textContent).not.toMatch(EMOJI);
  });
});
