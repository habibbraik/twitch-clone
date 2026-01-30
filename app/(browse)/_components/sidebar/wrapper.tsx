"use client"
import { useState,useEffect } from "react";
import { useIsClient } from "usehooks-ts";
import { useSidebar } from "@/store/use-sidebar";
import { cn } from "@/lib/utils";
import { ToggleSkeleton } from "./toggle";
import { RecommendedSkeleton } from "./recomonded";
import { FollowingSkeleton } from "./following";
interface WrapperProps{
    children:React.ReactNode;
}
export const Wrapper=({children}:WrapperProps)=>{
    const isClient=useIsClient()
    const {collapsed}=useSidebar((state)=>state)
    if(!isClient)return(
        <aside className={cn("fixed left-0 flex flex-col  bg-[#272436] w-[70px] lg:w-60 z-50  h-full",collapsed&&"w-[70px]  bg-[#272436]  h-full")}>

<ToggleSkeleton/>
            <FollowingSkeleton/>
            <RecommendedSkeleton/>

        </aside>
    )
return(
    <aside className={cn("fixed left-0 flex flex-col h-full w-60 z-50 bg-background border-r-[#272E35]",collapsed&&"w-[70px] bg-background border-r-[#272E35]")}>
        {children}
    </aside>
)
}