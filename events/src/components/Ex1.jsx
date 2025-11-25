import React, { useState } from 'react'

const Ex1 = () => {
    let [on,seton]=useState()
    let handle=()=>{
        return<>
            <button style={{border:"2px",height:"200px" ,width:"200px" ,backgroundColor:"pink"}}>opened</button>
        </>
    }
    let hand=()=>{
        seton(true)
    }
  return <>
  <button onClick={{on?handle}}>on</button>
  </>
}

export default Ex1