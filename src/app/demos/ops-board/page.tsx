import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DemoLanding } from "@/components/marketing/DemoLanding";
import { ModooMvpDemo } from "@/components/marketing/ModooMvpDemo";
import { getDemo } from "@/data/demos";

const demo = getDemo("ops-board")!;

export const metadata: Metadata = {
  title: demo.title,
  description: demo.description,
  robots: { index: false, follow: false },
};

export default function OpsBoardDemoPage() {
  return (
    <>
      <DemoLanding demo={demo} />
      <Section className="pb-20" aria-label="운영 보드 인터랙티브 데모">
        <Container>
          <ModooMvpDemo />
        </Container>
      </Section>
    </>
  );
}
