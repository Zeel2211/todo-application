import { userSchema } from "@/app/lib/types";
import { db } from "@/src/prisma/db";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from 'bcrypt'

export async function POST(req: NextRequest) {
    const createPayload = await req.json()
    const validatePayload = userSchema.safeParse(createPayload)
    if (!validatePayload.success) {
        return NextResponse.json({
            message: 'invalid input'
        }, {
            status: 400
        })
    }
    const hashedPassword = await bcrypt.hash(validatePayload.data.password, 10)
    const resposne = await db.orm.public.User.create({
        ...validatePayload.data,
        password: hashedPassword
    })
    if (!resposne) {
        return NextResponse.json({
            message: 'failed to create user'
        })
    } else {
        return NextResponse.json({
            message: 'user created successfully'
        })
    }
}