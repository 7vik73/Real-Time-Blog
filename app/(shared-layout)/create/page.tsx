"use client"


import { createBlogPostAction } from "@/app/actions";
import { postSchema } from "@/app/schemas/blog";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { zodResolver } from "@hookform/resolvers/zod";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { Controller } from 'react-hook-form'

import { z } from "zod";

export default function CreateRoute() {
    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const form = useForm<z.infer<typeof postSchema>>({
        resolver: zodResolver(postSchema),
        defaultValues: {
            title: "",
            content: "",
            image: undefined
        }
    })
    function onSubmit(data: z.infer<typeof postSchema>) {
        startTransition(async () => {
            console.log("hello from client")
            await createBlogPostAction(data)
        })

    }
    return (
        <div className="py-12">
            <div className="text-center mb-12 space-y-4">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Create Post</h1>
                <p className="text-4xl text-muted-foreground pt-4">Create and share your thoughts with the world</p>
            </div>

            <Card className="w-full max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle>Create Blog Article</CardTitle>
                    <CardDescription>Write and share your thoughts with the world</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup className="gap-y-4">
                            <Controller name="title" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Title</FieldLabel>
                                    <Textarea aria-invalid={fieldState.invalid} placeholder="Great India" {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )} />
                            <Controller name="content" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Content</FieldLabel>
                                    <Textarea aria-invalid={fieldState.invalid} placeholder="It's great to be an Indian..." {...field} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )} />
                            <Controller name="image" control={form.control} render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>Image</FieldLabel>
                                    <Input type="file" accept="image/*" aria-invalid={fieldState.invalid} placeholder="It's great to be an Indian..." onChange={(event) => {
                                        const file = event.target.files?.[0]
                                        field.onChange(file)
                                    }} />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )} />
                            <Button type="submit" className="w-full" disabled={isPending}>{isPending ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />
                                    <span>Loading...</span>
                                </>
                            ) : (<span>Create Post</span>
                            )}</Button>
                        </FieldGroup>
                    </form>
                </CardContent>

            </Card>
        </div>
    )
}