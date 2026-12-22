'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "@mantine/hooks";

const subscribeNothing = () => () => {};
const hasIntersectionObserver = () => typeof IntersectionObserver !== 'undefined';
// 서버에서는 지원한다고 보고 숨긴 채 그려, 지원하는 브라우저에서 hydration 결과가 같게 한다
const assumeIntersectionObserver = () => true;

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
  // IntersectionObserver를 지원하지 않는 환경에서는 숨긴 채로 남지 않도록 바로 보여준다
  const canObserve = useSyncExternalStore(
    subscribeNothing,
    hasIntersectionObserver,
    assumeIntersectionObserver,
  );
  const isShown = isVisible || !canObserve;

  useEffect(() => {
    if (!canObserve) return;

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
  }, [canObserve]);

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

    if (!isShown) {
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
