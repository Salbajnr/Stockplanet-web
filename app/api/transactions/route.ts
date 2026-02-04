import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth.server";
import { storage } from "@/lib/storage";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const transactions = await storage.getUserTransactions(session.user.id);
    return NextResponse.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { amount, description } = body;

    if (!amount || typeof amount !== "number") {
      return NextResponse.json(
        { message: "Invalid amount" },
        { status: 400 }
      );
    }

    if (!description || typeof description !== "string") {
      return NextResponse.json(
        { message: "Invalid description" },
        { status: 400 }
      );
    }

    const transaction = await storage.createTransaction({
      userId: session.user.id,
      amount,
      description,
    });

    // Update user balance
    await storage.updateUserBalance(session.user.id, amount);

    return NextResponse.json(transaction, { status: 201 });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
