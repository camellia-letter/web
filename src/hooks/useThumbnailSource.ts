import { useCallback, useMemo, useState } from "react";
import { getThumbnailUrl } from "@/lib/imageThumbnail";

/**
 * 목록용 썸네일을 먼저 쓰고, 썸네일을 불러오지 못하면 원본으로 한 번 다시 시도한다.
 * 썸네일이 없는 주소(외부·상대 경로·gif·svg)는 원본 한 번만 시도한다.
 * 실패한 주소를 기억하므로 같은 주소의 실패가 두 번 와도 한 단계만 넘어간다.
 *
 * - source: 지금 보여줄 주소. 모두 실패하면 마지막 시도(원본)
 * - exhausted: 원본까지 실패했는지
 * - handleError(failedSource): 실패한 주소를 알린다
 */
export const useThumbnailSource = (src: string) => {
  const candidates = useMemo(() => {
    const thumbnailUrl = getThumbnailUrl(src);
    return thumbnailUrl === src ? [src] : [thumbnailUrl, src];
  }, [src]);
  const [failedSources, setFailedSources] = useState<string[]>([]);

  const handleError = useCallback((failedSource: string) => {
    setFailedSources((current) =>
      current.includes(failedSource) ? current : [...current, failedSource],
    );
  }, []);

  const nextSource = candidates.find((candidate) => !failedSources.includes(candidate));

  return {
    source: nextSource ?? src,
    exhausted: nextSource === undefined,
    handleError,
  };
};
