import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { footerNav, type NavItem } from "@/data/navigation";

const linkClass =
  "inline-flex min-h-11 items-center type-small text-muted-foreground transition-colors hover:text-foreground md:min-h-9";

function FooterLink({ item }: { item: NavItem }) {
  return item.native ? (
    <a href={item.href} className={linkClass}>
      {item.label}
    </a>
  ) : (
    <Link href={item.href} className={linkClass}>
      {item.label}
    </Link>
  );
}

export function Footer() {
  const facts: { label: string; value: React.ReactNode }[] = [
    { label: "상호", value: `${siteConfig.name} (${siteConfig.englishName})` },
    { label: "대표자", value: siteConfig.representativeName },
    { label: "사업자등록번호", value: siteConfig.businessRegistrationNumber },
    { label: "주소", value: siteConfig.address },
    {
      label: "이메일",
      value: (
        <a
          className="underline-offset-4 hover:text-foreground hover:underline"
          href={`mailto:${siteConfig.email}`}
        >
          {siteConfig.email}
        </a>
      ),
    },
  ];

  return (
    <footer className="border-t border-border/70 bg-muted/30">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <p className="text-xl font-bold text-foreground">plomus</p>
            <p className="mt-3 max-w-sm type-small text-muted-foreground">
              {siteConfig.oneLiner}
            </p>
            <dl className="mt-6 space-y-2 type-caption text-muted-foreground">
              {facts.map((fact) => (
                <div key={fact.label} className="flex gap-3">
                  <dt className="w-24 shrink-0">{fact.label}</dt>
                  <dd className="min-w-0 text-foreground/90">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <nav
            aria-label="바닥글 메뉴"
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3"
          >
            {footerNav.map((group) => (
              <div key={group.title}>
                <p className="type-small font-semibold text-foreground">
                  {group.title}
                </p>
                <ul className="mt-1">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <FooterLink item={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-10 type-caption text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p className="mt-2 type-caption text-muted-foreground">
          {"AI tools provided by "}
          <a
            href="https://free.ai/"
            rel="sponsored"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            Free.ai
          </a>
        </p>
      </Container>
    </footer>
  );
}
