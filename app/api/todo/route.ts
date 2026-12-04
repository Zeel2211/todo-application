import { NEXT_AUTH } from "@/app/lib/nextAuth";
import { todoSchema } from "@/app/lib/types";
import { db } from "@/src/prisma/db";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { todo } from "node:test";

export async function GET() {
    const session = await getServerSession(NEXT_AUTH)
    if (!session?.user?.id) {
        return NextResponse.json({
            message: 'Unauthorized'
        }, {
            status: 401
        })
    }
    const todos = await db.orm.public.Todo.where({
        userId: Number(session.user.id)
    }).all()

    return NextResponse.json({
        todos: todos
    })
}

export async function POST(req: NextRequest) {
    const session = await getServerSession(NEXT_AUTH)
    if (!session?.user?.id) {
        return NextResponse.json({
            message: 'Unauthorized'
        }, {
            status: 401
        })
    }
    const createPaylod = await req.json()
    const validatePayload = todoSchema.safeParse(createPaylod)

    if (!validatePayload.success) {
        return NextResponse.json({
            message: 'Invalid Parameter'
        }, {
            status: 400
        })
    }

    try {
        const todo = await db.orm.public.Todo.create({
            ...validatePayload.data,
            userId: Number(session.user.id)

        })
        return NextResponse.json({
            message: "todo added successfully",
        }, { status: 201 })
    } catch (err) {
        console.log(err)
        return NextResponse.json({
            message: 'failed to add todo',
            todo
        }, {
            status: 500
        })
    }
}   
