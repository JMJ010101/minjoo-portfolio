import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** 새 탭으로 여는 바깥 링크. 스크린 리더에는 새 탭으로 열린다고 알려 줍니다. */
export function ExternalLink({ href, children, className = "" }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline decoration-line decoration-1 underline-offset-[5px] transition-colors hover:text-accent hover:decoration-accent ${className}`}
    >
      {children}
      <span className="sr-only"> (새 탭에서 열림)</span>
    </a>
  );
}
