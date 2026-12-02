"use client";

import { useEffect, useState } from "react";

export type NavItem = { id: string; label: string };

/**
 * 왼쪽 목차. 지금 화면에서 읽고 있는 섹션을 표시합니다(스크롤 스파이).
 * 섹션이 화면 위쪽 40% 구간을 지날 때 활성 항목이 바뀝니다.
 */
export function SectionNav({ items, label }: { items: NavItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          // 화면에 걸친 섹션 중 가장 위에 있는 것을 활성으로
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`group flex items-center gap-3 py-1 text-sm transition-colors ${
                  isActive ? "text-ink" : "text-faint hover:text-muted"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-500 ${
                    isActive ? "w-8 bg-ink" : "w-4 bg-faint group-hover:w-6"
                  }`}
                />
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
