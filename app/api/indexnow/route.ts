import { NextRequest, NextResponse } from "next/server";

const HOST = "www.lucasriera.com";
const BASE = `https://${HOST}`;
const INDEXNOW_KEY = "e28517afb88ee85980294db3a1eae754";

/**
 * Bing (and the other search engines that speak the IndexNow protocol) want to
 * be told when a URL changes instead of having to re-crawl the whole sitemap on
 * their own schedule. This route re-submits every URL in our own sitemap.xml —
 * triggered by the Vercel cron in vercel.json, or by hand while testing.
 */
function isAuthorized(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true; // no secret configured yet: allow, so local/manual testing isn't blocked
  const header = req.headers.get("authorization");
  if (header === `Bearer ${secret}`) return true;
  return req.nextUrl.searchParams.get("secret") === secret;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sitemapRes = await fetch(`${BASE}/sitemap.xml`, { cache: "no-store" });
  if (!sitemapRes.ok) {
    return NextResponse.json(
      { error: `Could not fetch sitemap (${sitemapRes.status})` },
      { status: 502 }
    );
  }
  const xml = await sitemapRes.text();
  const urlList = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);

  if (urlList.length === 0) {
    return NextResponse.json({ error: "Sitemap returned no URLs" }, { status: 502 });
  }

  const indexNowRes = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `${BASE}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  });

  return NextResponse.json({
    submitted: urlList.length,
    indexNowStatus: indexNowRes.status,
  });
}
