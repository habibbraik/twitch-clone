import { Following, FollowingSkeleton } from "./following"
import { getRecommended } from "@/utils/recommended-service"
import { Recommended, RecommendedSkeleton } from "./recomonded"
import { Wrapper } from "./wrapper"
import {Toggle, ToggleSkeleton} from './toggle'
import { getFollowedUsers } from "@/utils/follow-service"

async function sidebar() {
    const recommended=await getRecommended()
    const following=await getFollowedUsers()
    return (
        <Wrapper>
            <Toggle/>
      <div className="space-y-4 pt-4 lg:pt-0">
      <Following data={following} />
        <Recommended data={recommended} />
      </div>
      </Wrapper>
    )
  }
export const SidebarSkeleton=()=>{
  return(
    <aside className="fixed left-0 flex flex-col w-[70px]  lg:w-60  bg-background border-r border-[#2D2E35] h-screen z-50">
      <ToggleSkeleton/>
      <FollowingSkeleton/>
      <RecommendedSkeleton/>

    </aside>
  )
}
  export default sidebar
