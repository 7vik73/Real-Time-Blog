"use server"

import { z } from "zod";
import { postSchema } from "./schemas/blog";
import { api } from "@/convex/_generated/api";
import { redirect } from "next/navigation";
import { fetchAuthMutation, isAuthenticated } from "@/lib/auth-server";
import { error } from "console";
import { revalidatePath } from "next/cache";

export async function createBlogPostAction(data: z.infer<typeof postSchema>) {
    const parsed = postSchema.safeParse(data)
    if (!parsed.success) {
        throw new Error("Invalid form data")
    }

    const isAuthed = await isAuthenticated();
    if (!isAuthed) {
        throw new Error("You must be logged in to create a post.");
    }
    try {
        const imageUrl = await fetchAuthMutation(api.posts.generateImageUploadUrl, {})
        const uploadResult = await fetch(imageUrl, {
            method: "POST",
            headers: {
                "Content-Type": parsed.data.image.type
            },
            body: parsed.data.image
        })
        if (!uploadResult) {
            return {
                error: "Failed to upload image"
            }
        }
        const { storageId } = await uploadResult.json()

        await fetchAuthMutation(api.posts.createPost, {
            title: data.title,
            content: data.content,
            imageStorageId: storageId
        });
        
    } catch {
        return {
            error: "Failed to create Post"
        }
    }
    revalidatePath("/blog")
    return redirect("/blog")
}