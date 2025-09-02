import { HomeIcon, File, UsersRound,LogOut  } from 'lucide-react'
import Link from 'next/link'
import { NavButton } from '@/components/NavButton'
import {ModeToggle} from '@/components/ModeToggle'

import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs/components'
import { Button } from './ui/button'
import { NavButtonMenu } from './NavButtonMenu'
export function Header() {
  return (
    <header className={`
      animate-slide
      bg-background h-12 p-2
      border-b sticky top-0 
    `}>
      <div className='flex items-center justify-between w-full h-8 t'>
        <div className='flex items-center gap-2'>
          <NavButton href='/home' label="home" icon={HomeIcon}/>
          <Link href='/home' className='flex items-center justify-center gap-2 ml-0'
            title='Home'>
            <h1 className='hidden m-0 mt-1 text-xl font-bold sm:block'>Computer Repair Shop</h1>
          </Link>
        </div>

        <div className='flex items-center '>
          <NavButton href='/tickets' label="Tickets" icon={File}/>

          <NavButtonMenu
            icon={UsersRound}
            label="Customers Menu"
            choices={[
              {title:"Search Customers" , href:"/customers"},
              {title:"New Customer" , href:"/customers/form"}
            ]} />
              <ModeToggle />
          <Button 
           variant="ghost"
           size="icon"
           aria-label="LogOut"
           title="LogOut"
           className="rounded-full"
           asChild>
             <LogoutLink>
                <LogOut />
             </LogoutLink>
          </Button>
        </div>
      </div>
    </header>
  )
}