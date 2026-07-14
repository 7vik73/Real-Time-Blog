import z from "zod"

export const signupSchema = z.object({
    name:z.string().min(3,"Name must be at least 3 characters").max(30,"Name cannot exceed 30 characters"),
    email:z.string().email("Invalid email"),
    password:z.string().min(8,"Password must be at least 8 characters").max(30,"Password cannot exceed 30 characters")
})
export const loginSchema = z.object({
    email:z.string().email("Invalid email"),
    password:z.string().min(8,"Password must be at least 8 characters").max(30,"Password cannot exceed 30 characters")
})