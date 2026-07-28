import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();

    const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    // Netlify Blobs: persistent storage that survives across deploys/functions,
    // unlike the local filesystem which is read-only/ephemeral in production.
    const store = getStore({ name: "product-images", consistency: "strong" });
    await store.set(filename, bytes, {
      metadata: { contentType: file.type || "application/octet-stream" },
    });

    // Served back out through our own read route below.
    const url = `/api/upload/${filename}`;

    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
