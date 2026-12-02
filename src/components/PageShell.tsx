import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "@/data/portfolio";
import { SectionNav, type NavItem } from "./SectionNav";

type Props = {
  nav: NavItem[];
  navLabel: string;
  /** 목차 위에 붙는 보조 링크 (예: 상세 페이지의 "전체 프로젝트") */
  aside?: ReactNode;
  children: ReactNode;
};

/**
 * 모든 페이지의 뼈대.
 * - 1024px 이상: 왼쪽에 이름·목차·연락처를 고정하고 오른쪽만 스크롤합니다.
 * - 그보다 좁으면: 위쪽에 이름과 연락처만 두고 본문을 한 칼럼으로 보여 줍니다.
 */
export function PageShell({ nav, navLabel, aside, children }: Props) {
  return (
    <div className="mx-auto w-full max-w-[84rem] px-6 sm:px-10 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-16 xl:gap-24">
      <aside className="flex items-center justify-between py-6 lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:items-start lg:justify-between lg:py-12">
        <div>
          <Link href="/" className="block leading-tight">
            <span className="block font-semibold">{profile.name}</span>
            <span className="hidden text-sm text-muted lg:block">{profile.role}</span>
          </Link>
          <div className="mt-14 hidden lg:block">
            {aside}
            <SectionNav items={nav} label={navLabel} />
          </div>
        </div>

        <div className="flex gap-5 text-sm lg:flex-col lg:gap-1">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-ink"
          >
            GitHub<span className="sr-only"> (새 탭에서 열림)</span>
          </a>
          <a href={`mailto:${profile.email}`} className="text-muted transition-colors hover:text-ink">
            <span className="lg:hidden">이메일</span>
            <span className="hidden lg:inline">{profile.email}</span>
          </a>
        </div>
      </aside>

      <main className="min-w-0 pb-24 lg:py-12">{children}</main>
    </div>
  );
}
