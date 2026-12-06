import { vitec } from "@/lib/vitec";
import { VitecError } from "@/lib/vitec/transport";
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const id = q.get("documentId");
  if (!id || !/^[\w-]{1,150}$/.test(id))
    return new Response("Invalid document", { status: 400 });
  const name = ((q.get("name") || "Dokument") + (q.get("extension") || ""))
    .replace(/[\r\n"\\/]/g, "")
    .slice(0, 200);
  try {
    const response = await vitec().document(id);
    const upstreamType = response.headers.get("content-type");
    const genericType = !upstreamType ||
      ["application/octet-stream", "binary/octet-stream", "application/binary"]
        .includes(upstreamType.split(";")[0].trim().toLowerCase());
    // Vitec may serve PDFs as generic binary data, which browsers download
    // even with Content-Disposition: inline.
    const contentType = genericType && /\.pdf$/i.test(name)
      ? "application/pdf"
      : upstreamType || "application/octet-stream";
    return new Response(response.body, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(name)}`,
        "Cache-Control": "public, max-age=120, s-maxage=120",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (e) {
    return new Response("Document unavailable", {
      status: e instanceof VitecError && e.status === 404 ? 404 : 502,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
