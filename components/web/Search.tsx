import { Loader2, Search } from "lucide-react";
import { Input } from "../ui/input";
import React, { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";

export function SearchInput(){
    const [searchQuery, setSearchQuery] = useState("")
    const [open,setOpen] = useState(false)
    const results = useQuery(api.posts.searchPosts,searchQuery.length>=2 ? {query:searchQuery,limit:5} : "skip")
    async function handleChange(e:React.ChangeEvent<HTMLInputElement>){
        setSearchQuery(e.target.value)
        setOpen(true)
    }
    return(
        <div className="relative w-full max-w-sm z-10">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                <Input type="search" 
                placeholder="Search Posts" 
                className="w-full pl-8 bg-background"
                value={searchQuery}
                onChange={handleChange}
                 />
            </div>
            {open && searchQuery.length >=2 && (
                <div className="absolute top-full mt-2 rounded-md border bg-popover text-popover-foreground outline-none shadow-md  animate-in fade-in-0 zoom-in-95">
                    {results === undefined ? (
                        <div className="flex items-center justify-center p-4 text-sm text-muted-foreground ">
                            <Loader2 className="mr-2 size-4 animate-spin"/>
                            Searching ...
                        </div>
                    ): results.length === 0 ? (
                        <p className="p-4 text-sm text-muted-foreground text-center">No Results Found</p>
                    ):(
                        <div className="py-1">
                            {
                               results.map((result) =>(
                                <Link key={result._id} href={`/blog/${result._id}`} className="flex flex-col px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer "
                                onClick={()=>{
                                    setSearchQuery("")
                                    setOpen(false)
                                }}>
                                    <p className="font-medium truncate">{result.title}</p>
                                    <p className="text-sx text-mute-foreground pt-1"> {result.content.substring(0,60)}</p>
                                </Link>
                               )) 
                            }
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}