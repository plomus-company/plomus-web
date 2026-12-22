"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { primaryNav, type NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

function NavLink({
  item,
  pathname,
  className,
}: {
  item: NavItem;
  pathname: string;
  className?: string;
}) {
  const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
  const classes = cn(
    "flex items-center rounded-md type-small font-medium transition-colors hover:bg-muted/60 hover:text-foreground",
    current ? "text-foreground" : "text-muted-foreground",
    className,
  );
  const ariaCurrent = current ? (pathname === item.href ? "page" : "true") : undefined;
  const label = (
    <span className={cn(current && "underline decoration-accent decoration-2 underline-offset-8")}>
      {item.label}
    </span>
  );

  return item.native ? (
    <a href={item.href} className={classes} aria-current={ariaCurrent}>
      {label}
    </a>
  ) : (
    <Link href={item.href} className={classes} aria-current={ariaCurrent}>
      {label}
    </Link>
  );
}

export function Header() {
  const pathname = (usePathname() ?? "/").replace(/(.)\/$/, "$1");
  const menuRef = useRef<HTMLDetailsElement>(null);

  // 이동하면 메뉴를 닫는다
  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, [pathname]);

  // Esc와 바깥 누름으로 닫는다
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const menu = menuRef.current;
      if (event.key !== "Escape" || !menu?.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      const menu = menuRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="-ml-1 flex min-h-11 items-center px-1 text-xl font-bold text-foreground"
            aria-label="플로머스 홈"
          >
            plomus
          </Link>
          <nav aria-label="주 메뉴" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <NavLink item={item} pathname={pathname} className="h-11 px-3" />
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden md:flex">
            <Button href="/contact" size="sm" className="h-10 px-4">
              문의하기
            </Button>
          </div>
          <details ref={menuRef} className="group md:hidden">
            <summary
              className="-mr-2 flex size-11 cursor-pointer list-none items-center justify-center rounded-md text-foreground hover:bg-muted/60 [&::-webkit-details-marker]:hidden"
              aria-label="메뉴"
            >
              <Menu aria-hidden="true" size={24} strokeWidth={1.5} className="group-open:hidden" />
              <X aria-hidden="true" size={24} strokeWidth={1.5} className="hidden group-open:block" />
            </summary>
            <nav
              aria-label="모바일 메뉴"
              className="absolute left-0 right-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background px-6 pb-6 pt-2 shadow-lg"
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a") && menuRef.current) {
                  menuRef.current.open = false;
                }
              }}
            >
              <ul>
                {primaryNav.map((item) => (
                  <li key={item.href} className="border-b border-border/70">
                    <NavLink item={item} pathname={pathname} className="min-h-12 px-1 text-foreground" />
                  </li>
                ))}
              </ul>
              <Button href="/contact" size="lg" className="mt-5 w-full">
                문의하기
              </Button>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
