import type { Metadata } from "next";
import { profile } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role} 포트폴리오`,
  description: profile.headline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // js 클래스는 아래 스크립트가 붙이므로 서버 HTML과 달라도 경고하지 않게 합니다.
    <html lang="ko" className="antialiased" suppressHydrationWarning>
      <head>
        {/* JS가 켜진 경우에만 스크롤 모션용 숨김 스타일이 적용되도록 표시 */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
