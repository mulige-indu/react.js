import React, { memo } from 'react'

const Count = (props) => {
        let {text,data}=props
        console.log(text,data);
        
  return <>
    <h1>{text}-{data}</h1>
  </>
}

export default memo(Count)