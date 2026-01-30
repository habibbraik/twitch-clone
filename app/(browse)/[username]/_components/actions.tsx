"use client"
import { toast } from "sonner"
import { onFollow } from "@/actions/follow"
import { Button } from "@/components/ui/button"
import { useTransition } from "react"
import { onBlock } from "@/actions/block"
import { onUnblock } from "@/actions/block"
import { onUnfollow } from "@/actions/follow"

interface ActionsProps {
    isFollowing:boolean;
    userId:string;
    isBlocked:boolean;
}

export const Actions=({isFollowing,userId,isBlocked}:ActionsProps)=>{
    const [isPending,startTransition] =useTransition();
    const handleFollow=()=>{
        startTransition(()=>{
            onFollow(userId)
            .then((data)=>toast.success(`You are now following ${data.following.username}`))
            .catch(()=>toast.error("Something went wrong"))
        })
    }
    const handleUnfollow=()=>{
        startTransition(()=>{
            onUnfollow(userId)
            .then((data)=>toast.success(`You have unfollowed ${data.following.username}`))
            .catch(()=>toast.error("Something went wrong"))
        })
    }
    const onClick = () => {
        if(isFollowing){
            return handleUnfollow()
        }
        handleFollow()
    }
    const handleBlock = () => {
        startTransition(()=>{
            onBlock(userId)
            .then((data) => toast.success(`Blocked the user ${data.blocked.username}`))
            .catch(()=> toast.error("Something went wrong"))
        })
    }
    const handleUnblock = () => {
        startTransition(()=>{
            onUnblock(userId)
            .then((data) => toast.success(`Unblocked the user ${data.blocked.username}`))
            .catch(()=> toast.error("Something went wrong"))
        })
    }



    return(
        // <Button disabled={isFollowing || isPending} onClick={onClick} className="primary"></Button>
            <>
            <Button disabled={isPending} onClick={onClick} className="primary">
            {isFollowing?"Unfollow":"Follow"}
        </Button>
        <Button onClick={handleUnblock} disabled={isPending}>
            {isBlocked?"Unblock":"Block"}
        </Button>
        </>
    )
}