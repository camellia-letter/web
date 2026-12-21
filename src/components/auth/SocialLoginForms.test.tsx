import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { SocialLoginForms } from "./SocialLoginForms";

const renderForms = () =>
  render(
    <MantineProvider>
      <SocialLoginForms actions={{ google: vi.fn(), kakao: vi.fn() }} />
    </MantineProvider>,
  );

const submit = (name: string) => {
  const form = screen.getByRole('button', { name }).closest('form') as HTMLFormElement;
  return fireEvent.submit(form);
};

const firePageShow = (persisted: boolean) => {
  const event = new Event('pageshow');
  Object.defineProperty(event, 'persisted', { value: persisted });
  fireEvent(window, event);
};

describe('SocialLoginForms', () => {
  it('누른 버튼은 이동 중으로 바뀌고 다른 버튼은 잠긴다', () => {
    renderForms();
    submit('카카오 로그인');

    expect(screen.getByRole('button', { name: '카카오로 이동하는 중' }).getAttribute('aria-busy')).toBe('true');
    expect(screen.getByRole('button', { name: 'Google 계정으로 로그인' })).toHaveProperty('disabled', true);
  });

  it('이동 중에 다시 보내면 막는다', () => {
    renderForms();
    submit('카카오 로그인');

    // fireEvent는 preventDefault가 불리면 false를 돌려준다
    expect(submit('카카오로 이동하는 중')).toBe(false);
  });

  it('뒤로 가기로 돌아오면 다시 누를 수 있다', () => {
    renderForms();
    submit('카카오 로그인');
    firePageShow(true);

    expect(screen.getByRole('button', { name: '카카오 로그인' })).toHaveProperty('disabled', false);
    expect(screen.getByRole('button', { name: 'Google 계정으로 로그인' })).toHaveProperty('disabled', false);
  });
});
