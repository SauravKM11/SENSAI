import React from 'react'
import { SignedIn, SignInButton, SignedOut, UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from './ui/button'
import { ChevronDown, FileText, GraduationCap, LayoutDashboard, StarsIcon, PenBox } from 'lucide-react'
import { DropdownMenu, DropdownMenuItem, DropdownMenuContent, DropdownMenuTrigger } from './ui/dropdown-menu'

const Header = () => {
  return (
    <header className='fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60'>
        <nav className=' container mx-auto px-4 h-14 flex items-center justify-between'>
            <Link href="/">
                <Image src="/logo.png" alt="Sensai Logo" width={180} height={50}
                className="h-12 py-1 w-auto object-contain" />
            </Link>

            <div className=' flex items-center space-x-2 md:space-x-4'>
                <SignedIn>
                    <Link href="/dashboard">
                    <Button variant="outline">
                        <LayoutDashboard className='h-3 w-3' />
                        <span className='hidden md:block'>Industry Insights</span>
                    </Button>
                    </Link>


                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button>
                            <StarsIcon className='h-3 w-3' />
                            <span className='hidden md:block'>Growth Tools</span>
                            <ChevronDown className='h-3 w-3' />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>            
                      <DropdownMenuItem>
                        <Link href="/resume" className='flex items-center gap-2'>
                            <FileText className='h-3 w-3' />
                            Build Resume
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link href="/ai-cover-letter" className='flex items-center gap-2'>
                            <PenBox className='h-3 w-3' />
                            Cover Letter
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Link href="/interview" className='flex items-center gap-2'>
                            <GraduationCap className='h-3 w-3' />
                            Interview Prep
                        </Link>
                      </DropdownMenuItem>                    
                    </DropdownMenuContent>
                </DropdownMenu>
                </SignedIn>

                <SignedOut>
                    <SignInButton>
                        <Button variant="outline">Sign In</Button>
                    </SignInButton>
                </SignedOut>
                <SignedIn>
                    <UserButton 
                    appearance={{
                        elements: {
                            avatarBox: "w-10 h-10",
                            userButtonPopoverCard: "shadow-xl",
                            userPreviewMainIdentifier: "font-semibold"
                        },
                    }}
                    afterSignOutUrl="/"
                    />
                </SignedIn>
            </div>
        </nav>


    </header>
  )
}

export default Header
