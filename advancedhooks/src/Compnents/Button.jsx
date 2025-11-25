import React, { memo } from 'react'

const Button = (props) => {
    console.log(props.children,"button");
    
  return <>
    <button onClick={props.handleclick}>{props.children}</button>
  </>
}

export default memo(Button)