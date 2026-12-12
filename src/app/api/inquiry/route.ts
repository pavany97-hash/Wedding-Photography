import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

interface InquiryPayload {
  referenceCode?: string;
  name?: string;
  email?: string;
  phone?: string;
  eventDate?: string;
  packageTier?: string;
  location?: string;
  guestScale?: string;
  story?: string;
}

interface StoredInquiry {
  referenceCode: string;
  receivedAt: string;
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  packageTier: string;
  location: string;
  guestScale: string;
  story: string;
}

async function persistInquiry(entry: StoredInquiry): Promise<void> {
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await mkdir(dataDir, { recursive: true });

    let existing: StoredInquiry[] = [];
    try {
      const raw = await readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed as StoredInquiry[];
    } catch {
      existing = [];
    }

    existing.unshift(entry);
    await writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
  } catch {
    // Ignore filesystem errors in read-only deployment environments.
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const eventDate = body.eventDate?.trim() ?? "";
    const packageTier = body.packageTier?.trim() ?? "";
    const location = body.location?.trim() ?? "";
    const guestScale = body.guestScale?.trim() ?? "";
    const story = body.story?.trim() ?? "";

    if (!name || !email || !phone || !eventDate || !packageTier) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please complete all required fields before submitting.",
        },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const referenceCode =
      body.referenceCode?.trim() ||
      `PYK-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
        1000 + Math.random() * 9000
      )}`;
    const receivedAt = new Date().toISOString();

    const record: StoredInquiry = {
      referenceCode,
      receivedAt,
      name,
      email,
      phone,
      eventDate,
      packageTier,
      location: location || "To be finalized",
      guestScale: guestScale || "Not specified",
      story,
    };

    await persistInquiry(record);

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        receivedAt,
        summary: {
          name: record.name,
          email: record.email,
          eventDate: record.eventDate,
          packageTier: record.packageTier,
          location: record.location,
          storyPreview: story.slice(0, 140),
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your inquiry right now. Please try again.",
      },
      { status: 400 }
    );
  }
}
