import { DemoHeader } from "@/components/marketing/DemoLanding";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { demos, getDemo } from "@/data/demos";
import { createPageMetadata } from "@/lib/metadata";

const hub = getDemo("startup-hub")!;

export const metadata = createPageMetadata({
  title: hub.title,
  description: hub.description,
  path: "/demos/startup-hub",
  noIndex: true,
});

const linked = ["ai-mvp", "commerce-admin", "ops-board"] as const;

export default function StartupHubPage() {
  const items = linked
    .map((slug) => demos.find((d) => d.slug === slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <Section className="lg:pt-20">
      <Container>
        <DemoHeader demo={hub} />
        <ul aria-label="포함 데모" className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map((demo) => (
            <Card key={demo.slug} as="li">
              <p className="type-caption text-muted-foreground">{demo.eyebrow}</p>
              <h2 className="mt-2 type-h4 text-foreground">{demo.title}</h2>
              <p className="mt-2 mb-4 type-small text-muted-foreground">
                {demo.description}
              </p>
              <TextLink
                href={demo.href}
                className="mt-auto"
                aria-label={`${demo.title} 화면 보기`}
              >
                데모 화면 보기
              </TextLink>
            </Card>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
