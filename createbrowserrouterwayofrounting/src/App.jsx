import React from 'react'
import NavBar from './Components/NavBar'
import { Outlet } from 'react-router-dom'

const App = () => {
  return <>
    <NavBar/>
    <Outlet/> {/* It is responsible to render the children element */}

    </>
}

export default App