import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import { TransportBlock } from "./TransportBlock";
import { ThemeProvider } from "@/contexts/ThemeContext";

const EMOJI = /\p{Extended_Pictographic}/u;

describe('TransportBlock', () => {
  it('이동수단과 주차 안내를 이모지 대신 테마 primary 색 아이콘으로 보여준다', () => {
    const { container } = render(
      <MantineProvider>
        <ThemeProvider theme={DEFAULT_THEME}>
          <TransportBlock
            data={{
              items: [
                { type: 'subway', title: '지하철', description: '2호선' },
                { type: 'bus', title: '버스', description: '' },
                { type: 'car', title: '자가용', description: '' },
                { type: 'shuttle', title: '셔틀', description: '' },
                { type: 'other', title: '기타', description: '' },
              ],
              parkingInfo: '지하 주차장',
            }}
          />
        </ThemeProvider>
      </MantineProvider>,
    );

    expect(container.textContent).not.toMatch(EMOJI);
    ['train', 'bus', 'car', 'bus-stop', 'map-pin', 'parking'].forEach((name) => {
      const icon = container.querySelector(`.tabler-icon-${name}`);
      expect(icon).not.toBeNull();
      expect(icon).toHaveAttribute('stroke', DEFAULT_THEME.colors.primary);
      expect(icon).toHaveAttribute('width', '20');
    });
  });
});
