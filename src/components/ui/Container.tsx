import { cn } from "@/lib/utils";

type ContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  size?: "default" | "narrow" | "wide";
};

export function Container({
  className,
  size = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 lg:px-8",
        size === "default" && "max-w-[1200px]",
        size === "narrow" && "max-w-[720px]",
        size === "wide" && "max-w-[1320px]",
        className,
      )}
      {...props}
    />
  );
}
