import type { Claim } from "@/data/portfolio";
import { ExternalLink } from "./ExternalLink";

type Props = {
  claim: Claim;
  /** 첫 화면에서만 형광펜이 그려지는 움직임을 켭니다. */
  animate?: boolean;
  delayMs?: number;
};

/**
 * 근거가 있는 문장은 형광펜으로 표시하고 출처 링크를 붙입니다.
 * 근거가 없는 문장은 일반 글자로 둡니다.
 */
export function ClaimText({ claim, animate = false, delayMs = 0 }: Props) {
  if (!claim.evidence) return <span>{claim.text}</span>;

  return (
    <span>
      <span
        className={animate ? "mark mark-in" : "mark"}
        style={animate ? { animationDelay: `${delayMs}ms` } : undefined}
      >
        {claim.text}
      </span>{" "}
      <ExternalLink href={claim.evidence.href} className="text-[0.8125rem] whitespace-nowrap text-muted">
        {claim.evidence.label}
      </ExternalLink>
    </span>
  );
}
