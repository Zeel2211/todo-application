import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { NEXT_AUTH } from "@/app/lib/nextAuth";
import { db } from "@/src/prisma/db";
import { updateTodoStatusSchema } from "@/app/lib/types";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {

    const session = await getServerSession(NEXT_AUTH)
    if (!session?.user?.id) {
        return NextResponse.json({
            message: 'Unauthorized'
        }, {
            status: 401
        })
    }
    const { id } = await params
    const todoId = Number(id)

    if (!Number.isInteger(todoId)) {
        return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
    }

    try {
        const todoDetails = await db.orm.public.Todo.where({
            id: todoId,
            userId: Number(session.user.id)
        }).first()

        if (!todoDetails) {
            return NextResponse.json({
                message: 'todo not found'
            }, {
                status: 500
            })
        }
        return NextResponse.json({
            todo: todoDetails
        })
    } catch (err) {
        console.log(err)
        return NextResponse.json({
            message: 'something went wrong'
        }, {
            status: 500
        })
    }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {

    const session = await getServerSession(NEXT_AUTH)
    if (!session?.user?.id) {
        return NextResponse.json({
            message: 'Unauthorized'
        }, {
            status: 401
        })
    }
    const { id } = await params
    const todoId = Number(id)

    if (!Number.isInteger(todoId)) {
        return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
    }

    try {

        const deletedTodo = await db.orm.public.Todo.where({
            id: todoId,
            userId: Number(session.user.id)
        }).delete()

        if (!deletedTodo) {
            return NextResponse.json({
                message: 'Todo not found'
            }, { status: 404 })
        }
        return NextResponse.json({
            message: 'todo removed successfully',
            deletedTodo
        })

    } catch (err) {
        console.log(err)
        return NextResponse.json({
            message: 'something went wrong'
        }, {
            status: 500
        })
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {

    const session = await getServerSession(NEXT_AUTH)
    if (!session?.user?.id) {
        return NextResponse.json({
            message: 'Unauthorized'
        }, {
            status: 401
        })
    }
    const { id } = await params
    const todoId = Number(id)
    
    if (!Number.isInteger(todoId)) {
        return NextResponse.json({ message: 'Invalid id' }, { status: 400 })
    }

    const createPayload = await req.json()
    const validatePayload = updateTodoStatusSchema.safeParse(createPayload)
    if (!validatePayload.success) {
        return NextResponse.json({
            message: "invalid input parameters"
        }, { status: 400 })
    }



    try {
        const updateTodo = await db.orm.public.Todo.where({
            id: todoId,
            userId: Number(session.user.id)
        }).update({
            todoStatus: validatePayload.data.todoStatus
        })

        if (!updateTodo) {
            return NextResponse.json({
                message: "todo not found"
            }, { status: 404 })
        }
        return NextResponse.json({
            message: 'status updated successfully',
            updateTodo
        })

    } catch (err) {
        console.log(err)
        return NextResponse.json({
            message: 'something went wrong'
        }, {
            status: 500
        })

    }

}