import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

const verificationCode =
  "pacpik-games-verification=6406d662c7e152361a3c62a9bb323dfea8c54a74ae8aeada";

export const metadata = createPageMetadata({
  title: "Pacpik Games 사이트 소유권 확인",
  description:
    "플로머스가 운영하는 Puzzle Universe의 Pacpik Games 사이트 소유권 확인 공지 페이지입니다.",
  path: "/notice/pacpik-games",
  noIndex: true,
});

export default function PacpikGamesNoticePage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container size="narrow">
        <Badge tone="muted">공지 · 소유권 확인</Badge>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Pacpik Games 사이트 소유권 확인
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          이 페이지는 Pacpik Games 등록 절차를 위해 플로머스({siteConfig.name})가
          게시한 공지입니다. 플로머스는 모바일 매치-3 퍼즐 게임{" "}
          <a
            href="https://puzzle-universe.plomus.com"
            className="text-accent underline underline-offset-4"
          >
            Puzzle Universe
          </a>
          를 개발·운영하며, 본 도메인(plomus.com)의 소유자입니다.
        </p>

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">확인 코드</h2>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-card p-4 text-sm text-foreground">
            <code>{verificationCode}</code>
          </pre>
          <p className="mt-3 text-sm text-muted-foreground">
            동일한 코드는{" "}
            <Link
              href="/.well-known/pacpik-games-verification.txt"
              className="text-accent underline underline-offset-4"
            >
              /.well-known/pacpik-games-verification.txt
            </Link>
            에서도 확인할 수 있습니다.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-foreground">문의</h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            소유권 확인과 관련한 문의는 {siteConfig.email} 로 보내주십시오.
          </p>
        </section>
      </Container>
    </Section>
  );
}
