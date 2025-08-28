import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='bg-blue-400 p-5 text-white flex justify-around'>
         <Link href="/">home page</Link>
         <Link href="/About">About</Link>
            <Link href="/contact">Contact</Link>
    </div>
  )
}

export default Navbar