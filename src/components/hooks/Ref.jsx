import React, { createRef } from 'react'

function Ref() {
    const inputRef=createRef()
  return (
    <>
        <input  refs={inputRef}/>
    </>
  )
}

export default Ref