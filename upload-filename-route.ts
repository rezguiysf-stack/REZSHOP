import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;

  const store = getStore({ name: "product-images", consistency: "strong" });
  const blob = await store.getWithMetadata(filename, { type: "arrayBuffer" });

  if (!blob) {
    return new NextResponse("Not found", { status: 404 });
  }

  const contentType =
    (blob.metadata?.contentType as string) || "application/octet-stream";

  return new NextResponse(blob.data as ArrayBuffer, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
