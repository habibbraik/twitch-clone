import  Sidebar, { SidebarSkeleton }  from './_components/sidebar'
import Navbar  from './_components/Navbar'
import { Suspense } from 'react'
import { Container } from './_components/sidebar/container'
const BraLayout = ({children}:{children:React.ReactNode}) => {
  return (
    <>
    <Navbar />
    <div className="flex h-full pt-20  ">
    <Suspense fallback={<SidebarSkeleton/>}>
    <Sidebar/>
    </Suspense>
<Container>
        {children}
</Container>

    </div>
    </>
  )
}

export default BraLayout
