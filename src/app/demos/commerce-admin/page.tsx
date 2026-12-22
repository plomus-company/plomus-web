import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DemoLanding } from "@/components/marketing/DemoLanding";
import { CommerceMvpDemo } from "@/components/marketing/CommerceMvpDemo";
import { getDemo } from "@/data/demos";
import { createPageMetadata } from "@/lib/metadata";

const demo = getDemo("commerce-admin")!;

export const metadata = createPageMetadata({
  title: demo.title,
  description: demo.description,
  path: "/demos/commerce-admin",
  noIndex: true,
});

export default function CommerceAdminDemoPage() {
  return (
    <>
      <DemoLanding demo={demo} />
      <Section flush aria-label="커머스 관리자 데모 화면">
        <Container>
          <CommerceMvpDemo />
        </Container>
      </Section>
    </>
  );
}
