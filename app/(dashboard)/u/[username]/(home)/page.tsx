import { StreamPlayer } from "@/components/stream-player";
import { getUserByUsername } from "@/utils/user-service";
import { currentUser } from "@clerk/nextjs/server";

interface CreatorPageProps {
  params:{
    username:string;
  };

}
const CreatorPage=async({params}:CreatorPageProps)=> {
  const externalUser=await currentUser()
  const user=await getUserByUsername(params.username)
  if(!user || user.externalUserId !== externalUser?.id || !user.stream){
    throw new Error('Unauthorized')
  }
  return (
    <div className="text-white h-full">
    <StreamPlayer
    user={user}
    stream={user.stream}
    isFollowing
    />
    </div>
  )
}

export default CreatorPage
