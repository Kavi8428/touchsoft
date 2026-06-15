import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const aboutContent = await prisma.aboutContent.findFirst();
    return NextResponse.json(aboutContent || null);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch about content" }, { status: 500 });
  }
}

