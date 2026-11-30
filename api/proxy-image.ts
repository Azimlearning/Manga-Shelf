import type { VercelRequest, VercelResponse } from "@vercel/node";

// Only these hosts (and their subdomains) may be fetched. A new source whose
// images live elsewhere must add its host here, otherwise the proxy returns 403.
const ALLOWED_HOSTS = ["mangadex.org", "mangadex.network", "comick.pictures", "bato.to"];

// SVG is left out on purpose: it can run script when opened directly.
const IMAGE_TYPE = /^image\/(jpeg|png|webp|gif|avif)\b/i;

function parseAllowedUrl(raw: string): URL | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  const allowed = ALLOWED_HOSTS.some(
    (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
  );
  return allowed ? url : null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const imageUrl = req.query.url;
  if (!imageUrl || typeof imageUrl !== "string") {
    return res.status(400).send("Missing or invalid ?url= parameter");
  }

  const target = parseAllowedUrl(imageUrl);
  if (!target) {
    return res.status(403).send("Host not allowed");
  }

  try {
    const upstream = await fetch(target, {
      // A redirect could point outside the allowlist, so treat it as a failure.
      redirect: "error",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        Referer: target.hostname.includes("comick") ? "https://comick.app" : "https://mangadex.org",
      },
    });

    if (!upstream.ok) {
      return res.status(upstream.status).send(`Upstream fetch failed: ${upstream.status}`);
    }

    const contentType = upstream.headers.get("content-type") ?? "";
    if (!IMAGE_TYPE.test(contentType)) {
      return res.status(415).send("Upstream response is not an image");
    }

    res.setHeader("Content-Type", contentType);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=86400, immutable");

    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.send(buffer);
  } catch {
    res.status(502).send("Bad Gateway");
  }
}
