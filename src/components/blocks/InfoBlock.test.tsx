import { afterEach, describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { MantineProvider } from "@mantine/core";
import { DEFAULT_THEME } from "@camellia-letter/shared-types";
import { InfoBlock } from "./InfoBlock";
import { ThemeProvider } from "@/contexts/ThemeContext";

const renderIn = (timeZone: string, weddingDate: string) => {
  process.env.TZ = timeZone;
  return renderToString(
    <MantineProvider>
      <ThemeProvider theme={DEFAULT_THEME}>
        <InfoBlock groomName="홍길동" brideName="김영희" weddingDate={weddingDate} />
      </ThemeProvider>
    </MantineProvider>,
  );
};

describe('InfoBlock', () => {
  const originalTimeZone = process.env.TZ;

  afterEach(() => {
    if (originalTimeZone === undefined) delete process.env.TZ;
    else process.env.TZ = originalTimeZone;
  });

  // 2026-09-01 08:30(한국)은 UTC로 8월 31일이라 달력의 달까지 달라질 수 있다
  it.each(['2026-08-08T04:00:00.000Z', '2026-08-31T23:30:00.000Z'])(
    '서버(UTC)와 브라우저(한국·미국)가 같은 화면을 그린다: %s',
    (weddingDate) => {
      const server = renderIn('UTC', weddingDate);
      expect(renderIn('Asia/Seoul', weddingDate)).toBe(server);
      expect(renderIn('America/Los_Angeles', weddingDate)).toBe(server);
    },
  );

  it('예식 시각을 한국 시간으로 그린다', () => {
    expect(renderIn('UTC', '2026-08-08T04:00:00.000Z')).toContain('오후 01:00');
  });
});
