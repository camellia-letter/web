'use client';

import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import { Image } from "@mantine/core";

interface CoverPhotoProps {
  src: string;
  alt: string;
  // 사진을 불러오지 못했을 때 대신 보여줄 화면
  fallback: ReactNode;
}

export const CoverPhoto = ({ src, alt, fallback }: CoverPhotoProps) => {
  const [failed, setFailed] = useState(false);

  // 서버에서 그린 img가 하이드레이션 전에 이미 실패했으면 onError가 다시 오지 않으므로, 붙는 시점에 한 번 확인한다.
  // 지연 로딩으로 아직 요청하지 않은 사진은 complete가 false라 실패로 보지 않는다
  const checkAlreadyFailed = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  if (failed) return fallback;

  return (
    <Image
      ref={checkAlreadyFailed}
      src={src}
      alt={alt}
      fit="cover"
      radius={0}
      // 저장소가 원본만 두므로 화면 밖 카드의 사진은 가까워질 때 받고, 큰 원본 디코딩이 스크롤을 막지 않게 한다
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
};
