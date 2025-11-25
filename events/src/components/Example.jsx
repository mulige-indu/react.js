import React, { useState } from 'react'

const Example = () => {
    let [count,setcount]=useState(0)
    let handle=()=>{
        if(count>=5){
            setcount(count+1);
        }
    }
    let style=()=>{
        switch (count) {
            case 1: return<>
                clippath: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
            </>;
             case 2: return<>
             clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
             </>;
             case 3: return<>
             
             </>;
             case 4: return<>
             
             </>;
             case 5: return
                ;
        }
    }
  return (
    <>
    <img src="https://cdn.pixabay.com/photo/2017/06/12/17/54/anemone-2396299_1280.jpg" alt="" style={{height:"750px",width:"800px", padding:"240px",...style()}} onClick={()=>{handle(count)}}/>
    </>
  )
}

export default Example