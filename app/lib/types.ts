import { email, z } from 'zod'

export const userSchema = z.object({
    username: z.string(),
    email: z.email().toLowerCase(),
    password: z.string()
})

export const todoSchema = z.object({
    todoIcon: z.string(),
    todoName: z.string().min(1),
    todoDescription: z.string().min(1).max(50)
})

export const updateTodoStatusSchema = z.object({
    todoStatus: z.boolean()
})

export type Todo = z.infer<typeof todoSchema>
export type User = z.infer<typeof userSchema>
