"use client";
import usePresence from "@convex-dev/presence/react";
import FacePile from "@convex-dev/presence/facepile";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { fetchQuery } from "convex/nextjs";

interface presenceProps {
    roomId: Id<"posts">,
    userId: string
}
export function PostPresence({ roomId, userId }: presenceProps) {

    const presenceState = usePresence(api.presence, roomId, userId);
    if (!presenceState) {
        return null
    }
    return (
        <div className="flex items-center gap-2">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Viewing Now</p>
            <div className="text-black">
                <FacePile presenceState={presenceState ?? []} />
            </div>
        </div>

    )
}