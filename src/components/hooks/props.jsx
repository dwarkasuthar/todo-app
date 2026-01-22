// import { useEffect, useState } from "react";

import { useRef } from "react"

// const useMousePosition=()=> {
//   const [position,setPosition]=useState({x: 0,y:0});

//   useEffect(()=>{
//     const handleMouseMove=(event)=>{
//       setPosition({x:event.clientX, y:event.clientY});
//     };
//     window.addEventListener("mousemove",handleMouseMove);
//     return()=>{
//       window.removeEventListener("mousemove",handleMouseMove)
//     };
//   },[]);
//   return position;
// }

// export default function Props(){
//   const {x,y}=useMousePosition()
//   return (
//     <div style={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center"}}>
//       <h1>Mouse Position : {x}, {y}</h1>
//     </div>
//   )
// }

export const Props=()=>{
  let demoRef=useRef(null)
  function change(){
    console.log(demoRef.current);
    demoRef.current.style.backgroundColor="pink";
  }
  return (
    <>
    <h1 ref={demoRef}> change color</h1>
    <button onClick={change}>Change</button>
    </>
  )
}