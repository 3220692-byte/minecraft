// Map tiles are loaded by the browser, so they use a separate key that you
// restrict to your Netlify domain and to the Map/Traffic tile APIs only.
export default async () => {
  const tileKey = Netlify.env.get("TOMTOM_TILE_KEY") || "";
  return new Response(JSON.stringify({ tileKey }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
};
export const config = { path: "/api/cfg" };
