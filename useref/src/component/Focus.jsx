import React, { useEffect } from 'react'
import { useRef } from 'react'
const Focus = () => {
    let inputref=useRef()

    useEffect(()=>{
        console.log(inputref.current.value);
        inputref.current.focus()
    },[]
    )
  return (
    <>
        <form action="">
            <label htmlFor="">UserName</label>
            <input type="text" ref={inputref} name="" id="" />
            <input type="submit" name="" id="" />
        </form>
    </>
  )
}

export default Focus