import { vitec } from "@/lib/vitec";
import { VitecError } from "@/lib/vitec/transport";
import { imageResponse } from "@/lib/vitec/image-response";
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const id = q.get("imageId");
  if (!id || !/^[\w-]{1,150}$/.test(id))
    return new Response("Invalid image", { status: 400 });
  const options: Record<string, string> = {};
  for (const [key, max] of [
    ["w", 3840],
    ["h", 3840],
    ["quality", 100],
  ] as const) {
    const value = q.get(key);
    if (value) {
      if (!/^\d+$/.test(value) || +value < 1 || +value > max)
        return new Response("Invalid size", { status: 400 });
      options[key] = value;
    }
  }
  const mode = q.get("mode");
  if (mode) {
    if (!["max", "crop", "pad", "stretch"].includes(mode))
      return new Response("Invalid mode", { status: 400 });
    options.mode = mode;
  }
  try {
    const response = await vitec().image(id, options);
    const image = await imageResponse(response);
    if (image) return image;
    console.warn("Vitec image rejected: unsupported or empty image bytes", {
      imageId: id,
      upstreamStatus: response.status,
      contentType: response.headers.get("content-type"),
    });
    return new Response("Invalid image response", {
      status: 502,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (e) {
    console.warn("Vitec image request failed", {
      imageId: id,
      upstreamStatus: e instanceof VitecError ? e.status : null,
      reason: e instanceof VitecError ? "upstream request" : "image stream",
    });
    return new Response("Image unavailable", {
      status: e instanceof VitecError && e.status === 404 ? 404 : 502,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
