import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  /** 페이지 분류. 짧은 한국어 */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** 홈에서만 display 크기를 쓴다 */
  display?: boolean;
  /** 다음 섹션에 배경색이 있으면 true */
  beforeBand?: boolean;
  size?: "default" | "narrow" | "wide";
  /** 제목 옆에 두는 상태 배지 */
  badge?: React.ReactNode;
  children?: React.ReactNode;
};

/** 모든 페이지의 첫 화면. STYLE_GUIDE §3.2-1 */
export function PageHero({
  eyebrow,
  title,
  lead,
  display = false,
  beforeBand = false,
  size = "default",
  badge,
  children,
}: PageHeroProps) {
  return (
    <Section
      className={cn(
        "pt-12 lg:pt-20",
        beforeBand ? "pb-12 lg:pb-16" : "pb-0 lg:pb-0",
      )}
    >
      <Container size={size}>
        {eyebrow || badge ? (
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {eyebrow ? (
              <p className="type-caption font-medium text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            {badge}
          </div>
        ) : null}
        <h1
          className={cn(
            "text-foreground",
            display ? "max-w-[820px] type-display" : "max-w-[720px] type-h1",
          )}
        >
          {title}
        </h1>
        {lead ? (
          <p className="mt-5 max-w-[640px] type-lead text-muted-foreground">
            {lead}
          </p>
        ) : null}
        {children}
      </Container>
    </Section>
  );
}
