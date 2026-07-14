"use client"

import { signupSchema } from "@/app/schemas/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { authClient } from "@/lib/auth-client";
import z from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useTransition } from "react";
import { Loader2 } from "lucide-react";

export default function SignUp() {
    const [isPending, startTransition] = useTransition()
    const router = useRouter()
    const form = useForm({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            name: "",
            email: "",
            password: ""
        }
    })
    function onSubmit(data: z.infer<typeof signupSchema>) {
        startTransition(async ()=>{
            await authClient.signUp.email({
            name: data.name,
            email: data.email,
            password: data.password,
            fetchOptions:{
                onSuccess:()=>{
                    toast.success("Account created successfully")
                    router.push("/")
                },
                onError:(ctx)=>{
                    toast.error(ctx.error?.message)
                }
            }
        })
        })
        
    }
    return (
        <Card>
            <CardHeader>
                <CardTitle>SignUp</CardTitle>
                <CardDescription>Create an account to get started</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-y-4">
                        <Controller name="name" control={form.control} render={({ field, fieldState }) => (
                            <Field>
                                <FieldLabel>Full Name</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="John Doe" {...field} />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />
                        <Controller name="email" control={form.control} render={({ field, fieldState }) => (
                            <Field>
                                <FieldLabel>Email</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="johndoe@gmail.com" {...field} />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />
                        <Controller name="password" control={form.control} render={({ field, fieldState }) => (
                            <Field>
                                <FieldLabel>Password</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="***" type="password" {...field} />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )} />
                        <Button type="submit" disabled={isPending}>{isPending ? (
                            <>
                            <Loader2 className="size-4 animate-spin"/>
                            <span>Loading wait...</span>
                            </>
                        ):(
                            <span>SignUp</span>
                        )}</Button>
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    )
}