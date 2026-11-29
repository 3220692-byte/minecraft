// Server-side proxy: your TomTom key never reaches the browser.
const ALLOW = [/^search\/2\//, /^routing\/1\//, /^traffic\/services\/5\//];

export default async (req) => {
  const u = new URL(req.url);
  const key = Netlify.env.get("TOMTOM_KEY");
  if (!key) return new Response("TOMTOM_KEY is not set in Netlify", { status: 500 });
  const p = u.searchParams.get("p") || "";
  const t = new URL("https://api.tomtom.com/" + p);
  if (t.host !== "api.tomtom.com" || !ALLOW.some((r) => r.test(t.pathname.slice(1)))) {
    return new Response("Blocked", { status: 403 });
  }
  u.searchParams.delete("p");
  u.searchParams.forEach((v, k) => t.searchParams.set(k, v));
  t.searchParams.set("key", key);
  const r = await fetch(t);
  return new Response(r.body, {
    status: r.status,
    headers: { "content-type": r.headers.get("content-type") || "application/json", "cache-control": "no-store" },
  });
};
export const config = { path: "/api/tt" };
