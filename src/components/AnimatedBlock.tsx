'use client';

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@mantine/hooks";

interface AnimatedBlockProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right';
  className?: string;
}

export const AnimatedBlock = ({
  children,
  animation = 'fade-up',
  className = '',
}: AnimatedBlockProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // IntersectionObserver를 지원하지 않는 환경에서는 숨긴 채로 남지 않도록 바로 보여준다
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const getAnimationStyle = (): React.CSSProperties => {
    // 감소 모션 설정에서는 전환 없이 결과를 바로 보여준다
    if (reduceMotion) {
      return {};
    }

    const baseStyle: React.CSSProperties = {
      transitionProperty: 'opacity, transform',
      transitionDuration: '400ms',
      transitionTimingFunction: 'ease-out',
    };

    if (!isVisible) {
      switch (animation) {
        case 'fade-up':
          return { ...baseStyle, opacity: 0, transform: 'translateY(0.75rem)' };
        case 'fade-in':
          return { ...baseStyle, opacity: 0 };
        case 'slide-left':
          return { ...baseStyle, opacity: 0, transform: 'translateX(-0.75rem)' };
        case 'slide-right':
          return { ...baseStyle, opacity: 0, transform: 'translateX(0.75rem)' };
        default:
          return { ...baseStyle, opacity: 0 };
      }
    }

    return { ...baseStyle, opacity: 1, transform: 'translate(0, 0)' };
  };

  return (
    <div ref={ref} className={className} style={getAnimationStyle()} data-animated-block="">
      {children}
    </div>
  );
};
