import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth.server";
import { storage } from "@/lib/storage";
import { z } from "zod";

const adjustBalanceSchema = z.object({
  amount: z.number(),
});

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!(session.user as any).isAdmin) {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = adjustBalanceSchema.parse(body);

    const updatedUser = await storage.updateUserBalance(params.id, validated.amount);

    return NextResponse.json(updatedUser);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Validation error", field: error.errors[0].path[0] },
        { status: 400 }
      );
    }

    console.error("Error adjusting balance:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
