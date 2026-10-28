import { buildClickLog, resolveGoSlug } from "@/lib/goLinks";

const noStore = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
};

type Context = { params: Promise<{ slug: string }> };

function redirectTo(destination: string) {
  return new Response(null, {
    status: 302,
    headers: { ...noStore, Location: destination },
  });
}

function notFound() {
  return new Response("Not Found", { status: 404, headers: noStore });
}

// Destinations come only from the allow-list in src/lib/goLinks.ts;
// unknown slugs are 404 (no open redirect).
export async function GET(request: Request, { params }: Context) {
  const { slug } = await params;
  const destination = resolveGoSlug(slug);
  if (!destination) return notFound();

  const entry = buildClickLog({
    slug,
    searchParams: new URL(request.url).searchParams,
    referer: request.headers.get("referer"),
    now: new Date(),
  });
  // One JSON line per click (no IP / user agent / cookies); read it from
  // Vercel runtime logs by filtering on "go_click".
  console.log(JSON.stringify(entry));

  return redirectTo(destination);
}

// HEAD (link checkers, previews) redirects the same way but is not counted.
export async function HEAD(_request: Request, { params }: Context) {
  const { slug } = await params;
  const destination = resolveGoSlug(slug);
  return destination ? redirectTo(destination) : notFound();
}
