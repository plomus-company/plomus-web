import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type TextLinkProps = {
  href: string;
  /** 새 창으로 여는 외부 링크 */
  external?: boolean;
  /** 목록으로 돌아가는 링크 */
  back?: boolean;
  /** Next.js가 만들지 않는 정적 페이지 (예: /novels) */
  native?: boolean;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

/** 카드와 문단 안의 이동 링크. 누르는 높이 44px */
export function TextLink({
  href,
  external = false,
  back = false,
  native = false,
  className,
  children,
  ...rest
}: TextLinkProps) {
  const classes = cn(
    "inline-flex min-h-11 w-fit items-center gap-1.5 type-small font-medium text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline",
    className,
  );
  const Icon = external ? ArrowUpRight : ArrowRight;
  const body = (
    <>
      {back ? <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} /> : null}
      {children}
      {back ? null : <Icon aria-hidden="true" size={16} strokeWidth={1.5} className="shrink-0" />}
      {external ? <span className="sr-only">(새 창)</span> : null}
    </>
  );

  if (external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {body}
      </a>
    );
  }
  if (native) {
    return (
      <a className={classes} href={href} {...rest}>
        {body}
      </a>
    );
  }
  return (
    <Link className={classes} href={href} {...rest}>
      {body}
    </Link>
  );
}
