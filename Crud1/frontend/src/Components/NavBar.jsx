import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return <>
    <header className=' h-[60px] flex justify-between px-20 bg-pink-700 items-center'>
        <aside className='text-[25px] text-white'>Details</aside>
        <aside className='flex w-100  gap-20 justify-end'>
            <div className='bg-purple-400 h-10 w-20 text-[17px] text-white flex justify-center items-center rounded-[8px]'>
                <Link to="/login">Login</Link>
            </div>
            <div className='bg-purple-400 h-10 w-20 text-[17px] text-white flex justify-center items-center rounded-[8px]'>
                <Link to="/">Register</Link>
            </div>
        </aside>
    </header>
  </>
}

export default NavBar