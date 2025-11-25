import React, { useRef, useState } from 'react'
import koy from '../videos/koy.mp4'
const KoyKoy = () => {
    let [play,setplay]=useState(false)
    let videoRef=useRef()
    let handlePlay=()=>{
        setplay(!play)
        if(play){
            videoRef.current.pause()
        }else{
            videoRef.current.play()
        }
    }
  return (
    <>
        <video src={koy} ref={videoRef} height={300} width={400}></video>
        <button onClick={handlePlay}>{play?"pause":"play"}</button>
    </>
  )
}

export default KoyKoy