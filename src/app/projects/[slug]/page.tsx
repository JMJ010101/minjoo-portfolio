import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ClaimText } from "@/components/ClaimText";
import { ExternalLink } from "@/components/ExternalLink";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import type { NavItem } from "@/components/SectionNav";
import { getProject, profile, projects, type Project } from "@/data/portfolio";

// 프로젝트 페이지는 빌드할 때 미리 만들어 둡니다(정적 생성).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name}: ${project.subtitle} | ${profile.name}`,
    description: project.summary,
  };
}

/** 프로젝트에 실제로 있는 섹션만 목차에 넣습니다. */
function buildNav(project: Project): NavItem[] {
  return [
    { id: "overview", label: "개요" },
    project.contribution && { id: "contribution", label: "팀 성과와 내 기여" },
    project.stackReasons && { id: "stack", label: "기술 선택 이유" },
    { id: "work", label: "내가 한 일" },
    { id: "ai", label: "AI 사용 범위" },
    { id: "problems", label: "문제와 해결" },
    { id: "results", label: "결과" },
    { id: "retro", label: "회고" },
  ].filter((item): item is NavItem => Boolean(item));
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Reveal
      as="section"
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid gap-5 border-t border-line pt-10 xl:grid-cols-[12rem_1fr] xl:gap-12"
    >
      <h2 id={`${id}-title`} className="text-lg font-semibold tracking-[-0.01em] xl:text-base">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <PageShell
      nav={buildNav(project)}
      navLabel={`${project.name} 목차`}
      aside={
        <Link href="/#projects" className="mb-8 block text-sm text-muted transition-colors hover:text-ink">
          전체 프로젝트
        </Link>
      }
    >
      {/* 읽기 진행 막대: 스크롤한 만큼 늘어납니다 */}
      <div aria-hidden="true" className="read-progress fixed inset-x-0 top-0 z-10 h-0.5 bg-accent motion-reduce:hidden" />

      <article className="max-w-4xl">
        <Link href="/#projects" className="text-sm text-muted transition-colors hover:text-ink lg:hidden">
          전체 프로젝트
        </Link>

        <Reveal as="header" id="overview" className="pt-8 pb-16 sm:pt-12 lg:pt-[12vh]">
          <p className="text-muted">{project.subtitle}</p>
          <h1 className="mt-2 text-[3.25rem] leading-none font-semibold tracking-[-0.045em] sm:text-7xl lg:text-8xl">
            {project.name}
          </h1>
          <p className="mt-10 max-w-[34em] text-lg sm:text-xl">{project.summary}</p>

          <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-line pt-8 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">기간</dt>
              <dd className="mt-0.5">{project.period}</dd>
            </div>
            <div>
              <dt className="text-muted">인원</dt>
              <dd className="mt-0.5">{project.team}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">내 역할</dt>
              <dd className="mt-0.5">{project.role}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">기술</dt>
              <dd className="mt-0.5">{project.stack.join(", ")}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">링크</dt>
              <dd className="mt-0.5 flex flex-wrap gap-x-6 gap-y-1">
                <ExternalLink href={project.links.demo}>사이트 열기</ExternalLink>
                <ExternalLink href={project.links.repo}>코드 보기</ExternalLink>
                {project.links.log && (
                  <ExternalLink href={project.links.log.href}>{project.links.log.label}</ExternalLink>
                )}
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="space-y-16">
          {project.contribution && (
            <Section id="contribution" title="팀 성과와 내 기여">
              <dl className="space-y-6">
                <div>
                  <dt className="text-sm text-muted">팀이 만든 것</dt>
                  <dd className="mt-1">{project.contribution.team}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">내가 맡은 것</dt>
                  <dd className="mt-1 text-lg font-semibold tracking-[-0.01em]">{project.contribution.mine}</dd>
                </div>
              </dl>
            </Section>
          )}

          {project.stackReasons && (
            <Section id="stack" title="기술 선택 이유">
              <ul className="space-y-3">
                {project.stackReasons.map((c) => (
                  <li key={c.text}>
                    <ClaimText claim={c} />
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section id="work" title="내가 한 일">
            <ul className="divide-y divide-line">
              {project.work.map((c, i) => (
                <Reveal as="li" key={c.text} variant="fade" delay={i * 60} className="py-3 first:pt-0">
                  <ClaimText claim={c} />
                </Reveal>
              ))}
            </ul>
          </Section>

          <Section id="ai" title="AI 사용 범위">
            <p className="text-muted">단계마다 AI가 한 일과 제가 판단한 일을 나눠 적었습니다.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink">
                    <th scope="col" className="w-20 py-3 pr-4 font-semibold">단계</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">AI가 한 일</th>
                    <th scope="col" className="py-3 font-semibold">내가 한 일</th>
                  </tr>
                </thead>
                <tbody>
                  {project.ai.map((row) => (
                    <tr key={row.stage} className="border-b border-line align-top">
                      <th scope="row" className="py-4 pr-4 font-semibold">{row.stage}</th>
                      <td className="py-4 pr-4 text-muted">{row.ai}</td>
                      <td className="py-4">{row.me}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {project.aiNote && <p className="mt-4 text-sm text-muted">{project.aiNote}</p>}
          </Section>

          <Section id="problems" title="문제와 해결">
            <div className="space-y-14">
              {project.problems.map((p) => (
                <Reveal key={p.title}>
                  <h3 className="text-xl leading-snug font-semibold tracking-[-0.015em]">{p.title}</h3>
                  <dl className="mt-5 space-y-5 border-l border-line pl-5">
                    <div>
                      <dt className="text-sm text-muted">문제</dt>
                      <dd className="mt-1">{p.problem}</dd>
                    </div>
                    {p.judgment && (
                      <div>
                        <dt className="text-sm text-muted">AI 제안을 그대로 쓰지 않은 이유</dt>
                        <dd className="mt-1">{p.judgment}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-sm text-accent">해결</dt>
                      <dd className="mt-1">{p.solution}</dd>
                    </div>
                  </dl>
                  {p.evidence && (
                    <p className="mt-4 pl-5 text-[0.8125rem] text-muted">
                      <ExternalLink href={p.evidence.href}>{p.evidence.label}</ExternalLink>
                    </p>
                  )}
                </Reveal>
              ))}
            </div>
          </Section>

          <Section id="results" title="결과">
            <ul className="space-y-3">
              {project.results.map((c) => (
                <li key={c.text}>
                  <ClaimText claim={c} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="retro" title="회고">
            <dl className="space-y-6">
              <div>
                <dt className="text-sm text-muted">잘된 점</dt>
                <dd className="mt-1">{project.retro.good}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">아쉬운 점</dt>
                <dd className="mt-1">{project.retro.regret}</dd>
              </div>
              {project.retro.next && (
                <div>
                  <dt className="text-sm text-muted">다음에는</dt>
                  <dd className="mt-1">{project.retro.next}</dd>
                </div>
              )}
            </dl>
          </Section>
        </div>

        {others.length > 0 && (
          <nav aria-label="다른 프로젝트" className="mt-24 border-t border-ink pt-8">
            {others.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
                <span className="text-sm text-muted">다음 프로젝트</span>
                <span className="mt-2 block text-4xl font-semibold tracking-[-0.035em] transition-colors group-hover:text-accent sm:text-5xl">
                  {p.name}
                </span>
                <span className="mt-1 block text-muted">{p.subtitle}</span>
              </Link>
            ))}
          </nav>
        )}
      </article>
    </PageShell>
  );
}
