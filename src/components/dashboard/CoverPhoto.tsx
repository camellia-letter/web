'use client';

import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import { Image } from "@mantine/core";
import { useThumbnailSource } from "@/hooks/useThumbnailSource";

interface CoverPhotoProps {
  src: string;
  alt: string;
  // 사진을 불러오지 못했을 때 대신 보여줄 화면
  fallback: ReactNode;
}

export const CoverPhoto = ({ src, alt, fallback }: CoverPhotoProps) => {
  // 목록용 썸네일 → 원본 순서로 시도하고, 둘 다 실패하면 대체 화면을 보여준다
  const { source, exhausted, handleError } = useThumbnailSource(src);
  const [mountedSource] = useState(source);

  // 서버에서 그린 img가 하이드레이션 전에 이미 실패했으면 onError가 다시 오지 않으므로, 붙는 시점에 한 번 확인한다.
  // 그때 img가 가리키는 것은 첫 시도(썸네일이 있으면 썸네일)라 그 단계를 실패로 넘긴다.
  // 지연 로딩으로 아직 요청하지 않은 사진은 complete가 false라 실패로 보지 않는다
  const checkAlreadyFailed = useCallback(
    (image: HTMLImageElement | null) => {
      if (image?.complete && image.naturalWidth === 0) {
        handleError(mountedSource);
      }
    },
    [handleError, mountedSource],
  );

  if (exhausted) return fallback;

  return (
    <Image
      ref={checkAlreadyFailed}
      src={source}
      alt={alt}
      fit="cover"
      radius={0}
      // 화면 밖 카드의 사진은 가까워질 때 받고, 디코딩이 스크롤을 막지 않게 한다
      loading="lazy"
      decoding="async"
      onError={() => handleError(source)}
    />
  );
};
