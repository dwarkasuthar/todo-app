// import { useState } from "react"
let hookStates=[]
let hookIndex=0;
function CallBack(callback,deps) {
    const oldHook=hookStates[hookIndex];
    if(oldHook){
        const [oldCallback,oldDeps]=oldHook;

        const sameDeps=deps.every(
            (dep,i)=>dep===oldDeps[i]
        );
        if(sameDeps){
            hookIndex++;
            return oldCallback;
        }
    }
    hookStates[hookIndex]=[callback,deps];
    hookIndex++;
    return callback;
//    return(

//     <>

//     </>
//    )
}

export default CallBack