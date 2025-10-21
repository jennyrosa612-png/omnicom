import React from 'react'
import AuthButton from "@/components/AuthButton";
import Link from 'next/link';

const NavBar = () => {
  return (
    <div>
         <nav className="w-full fixed shadow-xl flex justify-center border-b border-b-foreground/10 h-16 z-50">
          <div className="w-full  flex justify-between items-center p-3 md:px-12 text-sm">
      <Link href="/">
      <div className=' flex flex-row align-middle justify-center cursor-pointer items-center gap-1'>
         <img
  className="relative mr-2 inline-block h-12 w-12 rounded-lg object-cover object-center"
  alt="Image placeholder"
  src="/images/omnicom.png"
/>
<p className=" md:text-md text-sm font-bold text-black text-md font-serif">OMNICOM <br className='md:hidden' /> FINANCE LTD</p>
         </div>
  </Link>
         
            <AuthButton />
          </div>
        </nav> 
    </div>
  )
}

export default NavBar