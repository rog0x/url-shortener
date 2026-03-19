import { NextRequest, NextResponse } from "next/server";
import { linkStore } from "@/lib/store";

// GET — return recent links
export async function GET() {
  const links = linkStore.getRecent(10);
  return NextResponse.json({ links });
}

// POST — create a shortened link
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, slug } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { error: "A valid URL is required." },
        { status: 400 }
      );
    }

    // Basic URL validation
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      return NextResponse.json(
        { error: "Please enter a valid HTTP or HTTPS URL." },
        { status: 400 }
      );
    }

    // Validate custom slug if provided
    if (slug) {
      if (typeof slug !== "string" || !/^[a-zA-Z0-9_-]{3,20}$/.test(slug)) {
        return NextResponse.json(
          {
            error:
              "Slug must be 3-20 characters and contain only letters, numbers, hyphens, or underscores.",
          },
          { status: 400 }
        );
      }
    }

    const link = linkStore.create(parsedUrl.href, slug || undefined);

    return NextResponse.json({ link }, { status: 201 });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to create link.";
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
