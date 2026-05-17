import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DemoLanding } from "@/components/marketing/DemoLanding";
import { AiMvpDemo } from "@/components/marketing/AiMvpDemo";
import { getDemo } from "@/data/demos";

const demo = getDemo("ai-mvp")!;

export const metadata: Metadata = {
  title: demo.title,
  description: demo.description,
  robots: { index: false, follow: false },
};

export default function AiMvpDemoPage() {
  return (
    <>
      <DemoLanding demo={demo} />
      <Section className="pb-20" aria-label="AI MVP 인터랙티브 데모">
        <Container>
          <AiMvpDemo />
        </Container>
      </Section>
    </>
  );
}
