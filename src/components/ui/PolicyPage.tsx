import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export type PolicySection = {
  title: string;
  paragraphs?: string[];
  rows?: { label: string; value: string }[];
};

/** 개인정보처리방침과 이용약관 공통 틀 */
export function PolicyPage({
  title,
  lead,
  effectiveAt,
  sections,
}: {
  title: string;
  lead: string;
  effectiveAt: string;
  sections: PolicySection[];
}) {
  return (
    <Section className="lg:pt-20">
      <Container size="narrow">
        <h1 className="type-h1 text-foreground">{title}</h1>
        <p className="mt-5 max-w-[40rem] type-body text-muted-foreground">{lead}</p>
        <p className="mt-3 type-small tabular-nums text-muted-foreground">시행일: {effectiveAt}</p>
        <div className="mt-10 max-w-[40rem] space-y-10">
          {sections.map((section, index) => (
            <section key={section.title}>
              <h2 className="type-h4 text-foreground">
                {index + 1}. {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-2 type-body text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.rows ? (
                <dl className="mt-4 divide-y divide-border border-y border-border">
                  {section.rows.map((row) => (
                    <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                      <dt className="type-small font-medium text-foreground">{row.label}</dt>
                      <dd className="type-small text-muted-foreground">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </section>
          ))}
        </div>
      </Container>
    </Section>
  );
}
