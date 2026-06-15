import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const heroContent = await prisma.heroContent.findFirst();
    return NextResponse.json(heroContent || null);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch hero content" }, { status: 500 });
  }
}

