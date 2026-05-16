import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { footerNav } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-muted/30">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <p className="text-lg font-bold tracking-[-0.02em] text-foreground">
              plomus
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
              {siteConfig.oneLiner}
            </p>
            <dl className="mt-6 space-y-2 text-xs text-muted-foreground">
              <div className="flex gap-2">
                <dt className="w-16 shrink-0">상호</dt>
                <dd>
                  {siteConfig.name} ({siteConfig.englishName})
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-16 shrink-0">대표자</dt>
                <dd>{siteConfig.representativeName}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-16 shrink-0">사업자등록번호</dt>
                <dd>{siteConfig.businessRegistrationNumber}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-16 shrink-0">주소</dt>
                <dd>{siteConfig.address}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-16 shrink-0">이메일</dt>
                <dd>
                  <a
                    className="hover:text-accent"
                    href={`mailto:${siteConfig.email}`}
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold text-foreground">
                  {group.title}
                </p>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
