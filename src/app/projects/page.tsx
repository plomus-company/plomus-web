import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { TextLink } from "@/components/ui/TextLink";
import { publicProjects } from "@/data/publicProjects";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { ProjectExplorer } from "./ProjectExplorer";

export const metadata = createPageMetadata({
  title: "공개 프로젝트",
  description: "전국 596개 길의 사진과 17개 지역의 가상 산책, 플로머스의 3D 게임을 브라우저에서 만나 보세요.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd id="projects-breadcrumbs" data={breadcrumbJsonLd([
        { name: "홈", href: "/" }, { name: "공개 프로젝트", href: "/projects" },
      ])} />
      <PageHero eyebrow="공개 프로젝트" title="가상 산책과 3D 게임"
        lead="전국의 길을 사진으로 걷거나, 바다와 하늘을 무대로 한 게임을 시작해 보세요.">
        <p className="mt-4 type-small text-muted-foreground">
          프로젝트 {publicProjects.length}개가 새 창에서 열립니다. 가상 산책은 실제 보행 경로와 다를 수 있습니다.
        </p>
      </PageHero>
      <Container className="mt-8 pb-16">
        <ProjectExplorer />
        <div className="mt-10 flex flex-wrap gap-x-8 border-t border-border pt-4">
          <TextLink href="/portfolio">운영 포트폴리오 보기</TextLink>
          <TextLink href="/games">브라우저 게임 더 보기</TextLink>
        </div>
      </Container>
    </>
  );
}
