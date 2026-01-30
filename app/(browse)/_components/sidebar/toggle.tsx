"use client";
import { Hint } from "@/components/hint";
import { useSidebar } from "@/store/use-sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeftFromLine, ArrowRightFromLine } from "lucide-react";
import { Button } from "@/components/ui/button";
export const Toggle = () => {
    const{collapsed,onExpand,onCollapse}=useSidebar((state)=>state);
    const label=collapsed ? "Expand" : "Collapse";
  return (
<>
{collapsed && (
    <div className="hidden lg:flex w-full items-center justify-center pt-4 mb-4">
        <Hint label={label} side="right" asChild>
        <Button onClick={onExpand}  variant="ghost" className="h-auto p-2">
            <ArrowRightFromLine className="h-4 w-4"/>
        </Button>
        </Hint>
    </div>
)}
    {!collapsed && (
        <div className="p-3 pl-6 mb-2 flex items-center w-full">
            <p className="text-white font-semibold">
                For you
            </p>
            <Hint label={label} side="right" asChild>
            <Button onClick={onCollapse} className="h-auto p-2 ml-auto" variant="ghost">
                <ArrowLeftFromLine className=" h-4 w-4"/>
            </Button>
            </Hint>
        </div>
    )}
</>
  )
}

export const ToggleSkeleton = () =>{
    return(
        <div className='p-3 pl-6 pb-4 hidden lg:flex items-center  bg-[#272436] justify-between w-full'>
            <Skeleton className='h-6 w-[100px]' />
            <Skeleton className='h-6 w-[30px]' />
        </div>
    )
}