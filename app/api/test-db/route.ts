import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Attempt to query the database.
    // This will verify that Prisma can connect to the MongoDB instance.
    const result = await prisma.heroContent.findFirst();
    return NextResponse.json({
      status: "success",
      message: "Successfully connected to MongoDB via Prisma!",
      data: result,
    });
  } catch (error: any) {
    console.error("Database connection error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to connect to the database.",
        error: error.message || String(error),
      },
      { status: 500 }
    );
  }
}

