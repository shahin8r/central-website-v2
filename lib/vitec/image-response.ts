/** Identify raster images without trusting Vitec's sometimes generic MIME type. */
export function imageContentType(bytes: Uint8Array): string | null {
  const starts = (...signature: number[]) =>
    signature.every((value, i) => bytes[i] === value);
  const ascii = (start: number, end: number) =>
    String.fromCharCode(...bytes.subarray(start, end));
  if (starts(0xff, 0xd8, 0xff)) return "image/jpeg";
  if (starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a))
    return "image/png";
  if (["GIF87a", "GIF89a"].includes(ascii(0, 6))) return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(4, 8) === "ftyp") {
    for (const offset of [8, 16, 20, 24, 28]) {
      if (["avif", "avis"].includes(ascii(offset, offset + 4)))
        return "image/avif";
    }
  }
  return null;
}

/** Inspect only the prefix, then stream the original bytes without buffering the image. */
export async function imageResponse(
  upstream: Response,
): Promise<Response | null> {
  if (!upstream.body) return null;
  const reader = upstream.body.getReader();
  const chunks: Uint8Array[] = [];
  const prefix = new Uint8Array(32);
  let length = 0;
  try {
    while (length < prefix.length) {
      const { value, done } = await reader.read();
      if (done) break;
      chunks.push(value);
      const count = Math.min(value.length, prefix.length - length);
      prefix.set(value.subarray(0, count), length);
      length += count;
    }
    const type = imageContentType(prefix.subarray(0, length));
    if (!type) {
      await reader.cancel();
      return null;
    }
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(chunk);
      },
      async pull(controller) {
        try {
          const { done, value } = await reader.read();
          if (done) controller.close();
          else controller.enqueue(value);
        } catch (error) {
          controller.error(error);
        }
      },
      cancel(reason) {
        return reader.cancel(reason);
      },
    });
    return new Response(body, {
      headers: {
        "Content-Type": type,
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  }
}
