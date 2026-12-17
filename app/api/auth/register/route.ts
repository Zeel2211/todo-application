import { userSchema } from "@/app/lib/types";
import { db } from "@/src/prisma/db";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(req: NextRequest) {
  try {
    const createPayload = await req.json();
    const validatePayload = userSchema.safeParse(createPayload);
    if (!validatePayload.success) {
      return NextResponse.json(
        { message: "invalid input", errors: validatePayload.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(validatePayload.data.password, 10);

    const response = await db.orm.public.User.create({
      ...validatePayload.data,
      password: hashedPassword,
    });

    return NextResponse.json(
      { message: "user created successfully", user: { id: response.id, email: response.email, username: response.username } },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Register error:", error);

    // Handle Prisma unique constraint violation - check various error shapes
    const isUniqueConstraint = 
      (error && typeof error === "object" && "code" in error && error.code === "P2002") ||
      (error && typeof error === "object" && "message" in error && typeof error.message === "string" && error.message.includes("duplicate key value violates unique constraint")) ||
      (error && typeof error === "object" && "meta" in error && typeof error.meta === "object" && error.meta !== null && "target" in error.meta);

    if (isUniqueConstraint) {
      let target: string[] | undefined;
      if (error && typeof error === "object" && "meta" in error && typeof error.meta === "object" && error.meta !== null) {
        target = (error.meta as { target?: string[] }).target;
      } else if (error && typeof error === "object" && "message" in error && typeof error.message === "string") {
        // Extract from message if meta not available
        const msg = error.message;
        if (msg.includes("User_email_key") || msg.includes("email")) target = ["email"];
        if (msg.includes("User_username_key") || msg.includes("username")) target = ["username"];
      }

      if (target?.includes("email")) {
        return NextResponse.json({ message: "Email already registered" }, { status: 409 });
      }
      if (target?.includes("username")) {
        return NextResponse.json({ message: "Username already taken" }, { status: 409 });
      }
      // Fallback if we can't determine which field
      return NextResponse.json({ message: "Email or username already exists" }, { status: 409 });
    }

    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}