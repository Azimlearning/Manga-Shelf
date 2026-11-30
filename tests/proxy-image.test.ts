import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "../api/proxy-image";

async function call(url: string, upstreamType = "image/jpeg") {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response("bytes", { status: 200, headers: { "content-type": upstreamType } }),
  );
  vi.stubGlobal("fetch", fetchMock);

  const res = {
    statusCode: 200,
    setHeader: vi.fn(),
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    send: vi.fn(),
    end: vi.fn(),
  };
  await handler({ method: "GET", query: { url } } as never, res as never);
  return { status: res.statusCode, fetchMock };
}

describe("image proxy", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    "https://uploads.mangadex.org/covers/a/b.256.jpg",
    "https://cmdxd98sb0x3yprd.mangadex.network/data/hash/1.png",
    "https://meo.comick.pictures/key.jpg",
  ])("serves images from %s", async (url) => {
    const { status, fetchMock } = await call(url);
    expect(status).toBe(200);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it.each([
    "https://example.com/",
    "https://mangadex.org.example.com/a.jpg",
    "https://notmangadex.org/a.jpg",
    "https://mangadex.org@example.com/a.jpg",
    "http://uploads.mangadex.org/a.jpg",
    "http://169.254.169.254/latest/meta-data/",
    "not-a-url",
  ])("refuses %s without fetching it", async (url) => {
    const { status, fetchMock } = await call(url);
    expect(status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["text/html", "image/svg+xml"])("refuses a %s response", async (type) => {
    const { status } = await call("https://uploads.mangadex.org/x", type);
    expect(status).toBe(415);
  });
});
