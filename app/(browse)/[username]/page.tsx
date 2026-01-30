import { isFollowingUser } from "@/utils/follow-service"
import { getUserByUsername } from "@/utils/user-service"
import { notFound } from "next/navigation"
import { isBlockedByUser } from "@/utils/block-service"
import { StreamPlayer } from "@/components/stream-player"

interface UserPageProps {
    params:{
        username:string
    }
}
async function userPage({params}:UserPageProps) {
  const user=await getUserByUsername(params.username)
  if(!user || !user.stream){
    notFound();
  }
  const isFollowing=await isFollowingUser(user.id)
  const isBlocked=await isBlockedByUser(user.id)
  if(isBlocked){
    notFound();
  }

  return (
      <StreamPlayer
      user={user}
      stream={user.stream}
      isFollowing={isFollowing}
      />
  )
}

export default userPage
