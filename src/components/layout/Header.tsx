import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { primaryNav } from "@/data/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            className="text-lg font-bold tracking-[-0.02em] text-foreground"
            aria-label="플로머스 홈"
          >
            plomus
          </Link>
          <nav aria-label="주 메뉴" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden md:flex">
            <Button href="/contact" size="sm">
              문의하기
            </Button>
          </div>
          <details className="md:hidden">
            <summary
              className="list-none rounded-md p-2 text-foreground"
              aria-label="메뉴 열기"
            >
              메뉴
            </summary>
            <div className="absolute left-0 right-0 top-full border-b border-border bg-background px-6 py-4">
              <ul className="flex flex-col gap-2">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted/60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Button href="/contact" className="w-full" size="sm">
                    문의하기
                  </Button>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
