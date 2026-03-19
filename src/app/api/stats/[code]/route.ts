import { NextRequest, NextResponse } from "next/server";
import { linkStore } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  { params }: { params: { code: string } }
) {
  const { code } = params;
  const entry = linkStore.get(code);

  if (!entry) {
    return NextResponse.json({ error: "Link not found." }, { status: 404 });
  }

  return NextResponse.json({
    code: entry.code,
    originalUrl: entry.originalUrl,
    shortUrl: entry.shortUrl,
    clicks: entry.clicks,
    createdAt: entry.createdAt,
  });
}
