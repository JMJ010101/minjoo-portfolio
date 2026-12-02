import Link from "next/link";
import { ClaimText } from "@/components/ClaimText";
import { ExternalLink } from "@/components/ExternalLink";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { profile, projects } from "@/data/portfolio";

const NAV = [
  { id: "intro", label: "소개" },
  { id: "projects", label: "프로젝트" },
  { id: "skills", label: "기술" },
  { id: "contact", label: "연락처" },
];

export default function Home() {
  return (
    <PageShell nav={NAV} navLabel="페이지 목차">
      <section id="intro" aria-labelledby="intro-title" className="pt-8 pb-24 sm:pt-16 lg:pt-[18vh] lg:pb-40">
        <Reveal>
          <h1
            id="intro-title"
            className="max-w-[17em] text-[1.875rem] leading-[1.32] font-semibold tracking-[-0.03em] sm:text-[2.5rem] lg:text-[3.25rem]"
          >
            {profile.headline}
          </h1>
        </Reveal>

        <ul className="mt-12 max-w-2xl space-y-4 text-[1.0625rem] sm:mt-16 sm:text-lg">
          {profile.proof.map((claim, i) => (
            <Reveal as="li" key={claim.text} delay={200 + i * 120}>
              <ClaimText claim={claim} animate delayMs={700 + i * 300} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <Reveal>
          <h2 id="projects-title" className="text-sm text-muted">
            대표 프로젝트 {projects.length}개
          </h2>
        </Reveal>

        <div className="mt-6">
          {projects.map((project) => (
            <Reveal
              as="article"
              key={project.slug}
              className="border-t border-line py-12 last:border-b sm:py-16"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="text-[2.75rem] leading-none font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                  <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-accent">
                    {project.name}
                  </Link>
                </h3>
                <p className="text-sm text-muted">{project.period}</p>
              </div>
              <p className="mt-3 text-lg text-muted">{project.subtitle}</p>

              <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-14">
                <div>
                  <p className="max-w-[36em]">{project.summary}</p>
                  <ul className="mt-6 space-y-2">
                    {project.highlights.map((claim) => (
                      <li key={claim.text}>
                        <ClaimText claim={claim} />
                      </li>
                    ))}
                  </ul>
                </div>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-muted">인원</dt>
                    <dd className="mt-0.5">{project.team}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">내 역할</dt>
                    <dd className="mt-0.5">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">기술</dt>
                    <dd className="mt-0.5">{project.stack.slice(0, 5).join(", ")} 외</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-semibold text-accent underline decoration-accent/40 underline-offset-[5px] transition-colors hover:decoration-accent"
                >
                  {project.name} 케이스 스터디 읽기
                </Link>
                <ExternalLink href={project.links.demo}>사이트 열기</ExternalLink>
                <ExternalLink href={project.links.repo}>코드 보기</ExternalLink>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-title" className="pt-24 lg:pt-36">
        <Reveal>
          <h2 id="skills-title" className="text-sm text-muted">
            기술
          </h2>
        </Reveal>
        <dl className="mt-6">
          {profile.skills.map((skill, i) => (
            <Reveal
              key={skill.group}
              delay={i * 70}
              className="grid gap-1 border-t border-line py-5 last:border-b sm:grid-cols-[11rem_1fr] sm:gap-8"
            >
              <dt className="font-semibold">{skill.group}</dt>
              <dd className="text-muted">{skill.items.join(", ")}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="pt-24 lg:pt-36">
        <Reveal>
          <h2 id="contact-title" className="text-sm text-muted">
            연락처
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block text-2xl font-semibold tracking-[-0.02em] break-all transition-colors hover:text-accent sm:text-4xl"
          >
            {profile.email}
          </a>
        </Reveal>
      </section>
    </PageShell>
  );
}
