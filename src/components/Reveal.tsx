"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "fade";

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children: ReactNode;
  /** 화면에 들어온 뒤 움직임이 시작되기까지의 지연(ms). 여러 개를 차례로 보여 줄 때 씁니다. */
  delay?: number;
  variant?: Variant;
  as?: ElementType;
  className?: string;
};

/**
 * 스크롤해서 화면에 들어오면 한 번만 나타나는 래퍼입니다.
 * - IntersectionObserver로 화면 진입을 감지합니다 (scroll 이벤트보다 가볍습니다).
 * - 숨김 스타일은 html에 `js` 클래스가 있고 사용자가 움직임 줄이기를 켜지 않았을 때만 적용돼서,
 *   JS가 꺼져 있거나 움직임을 싫어하는 사용자에게는 처음부터 내용이 보입니다.
 */
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  as: Tag = "div",
  className = "",
  style,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.shown = "true";
          observer.disconnect();
        }
      },
      // 요소가 화면 아래쪽 10% 안으로 들어오면 시작
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      {...rest}
      ref={ref}
      data-reveal={variant}
      className={className}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
