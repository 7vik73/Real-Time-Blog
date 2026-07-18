
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/convex/_generated/api"
import { fetchQuery } from "convex/nextjs"
import { useQuery } from "convex/react"
import Image from 'next/image'
import Link from "next/link"
import { Suspense } from "react"


import type { Metadata } from 'next'
import { cacheLife, cacheTag } from "next/cache"
import { connection } from "next/server"
 
export const metadata: Metadata = {
  title:"Blogs",
  description:"Get the latest blogs",
  category:"Web Development"
}
export default function BlogPage() {
    
    return (
        <div className="py-12">
            <div className="text-center pb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Our Blog</h1>
                <p className="pt-4 max-w-2xl mx-auto text-xl text-muted-foreground">Insights,thoughts</p>
            </div>
            {/* <Suspense fallback={<SkeletonLayout/>}> */}
                <LoadingBlogList/>
            {/* </Suspense> */}
        </div>
    )
}

export async function LoadingBlogList(){
    // "use cache"
    // cacheLife("hours")
    // cacheTag("blog")
    await connection()
    const data = await fetchQuery(api.posts.getPosts)
    return(
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data?.map((post) => (
                    <Card key={post._id} className="pt-0">
                        <div className="relative h-48 w-full overflow-hidden">
                            <Image
                                src={post.imageUrl ?? "https://images.unsplash.com/photo-1782046641926-adcdb9dd2900?q=80&w=2728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                                fill
                                alt="Picture of the author"
                                className="rounded-t-lg object-cover"
                            />
                        </div>
                        <CardContent>
                            <Link href={`/blog/${post._id}`}>
                                <h1 className="text-2xl font-bold hover:text-primary">{post.title}</h1>
                            </Link>
                            <p className="text-muted-foreground line-clamp-3">{post.content}</p>
                        </CardContent>
                        <CardFooter>
                            <Link  className={buttonVariants({
                                className:"w-full"
                            })} href={`/blog/${post._id}`}>Read More</Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
)}

export function SkeletonLayout(){
    return(
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {
                [...Array(3)].map((_,i)=>(
                    <div key={i} className="flex flex-col space-y-3">
                        <Skeleton className="h-48 w-full rounded-xl" />
                        <div className="space-y-2 flex flex-col">
                            <Skeleton className="h-6 w-3/4"/>
                            <Skeleton className="h-4 w-full"/>
                            <Skeleton className="h-4 w-full"/>
                        </div>
                    </div>))
            }
                </div>
    )
}