import { NextRequest, NextResponse } from "next/server";
import { linkStore } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  { params }: { params: { code: string } }
) {
  const { code } = params;

  // Skip Next.js internal routes
  if (code.startsWith("_next") || code === "favicon.ico") {
    return new NextResponse(null, { status: 404 });
  }

  const entry = linkStore.incrementClicks(code);

  if (!entry) {
    return new NextResponse(
      `<html><body style="background:#0a0a0f;color:#e8e8ef;display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif"><div style="text-align:center"><h1>404</h1><p>Link not found.</p><a href="/" style="color:#6c5ce7">Go home</a></div></body></html>`,
      {
        status: 404,
        headers: { "Content-Type": "text/html" },
      }
    );
  }

  return NextResponse.redirect(entry.originalUrl, 302);
}
