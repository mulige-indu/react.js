import React from 'react'
import FetchProducts from './Product/FetchProducts'
import NavBar from './Product/NavBar'
import SideNavBar from './Product/SideNavBar'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <>
      <NavBar />
      <section className='flex'>
        <SideNavBar />
        <article className='w-full'>
          <Outlet />
        </article>

      </section>
    </>)
}

export default App

