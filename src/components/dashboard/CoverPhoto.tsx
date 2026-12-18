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

  // 서버에서 그린 img가 하이드레이션 전에 이미 실패했으면 onError가 다시 오지 않으므로, 붙는 시점에 한 번 확인한다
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
      onError={() => setFailed(true)}
    />
  );
};
