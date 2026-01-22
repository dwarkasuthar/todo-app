import { useEffect, useState } from "react";

function useOnlineStatus(){
    const [isOnline,setIsOnline]=useState(navigator.onLine);

    useEffect(()=>{
        const goOnline=()=>setIsOnline(true);
        const goOffline=()=>setIsOnline(false)

        window.addEventListener("online",goOnline);
        window.addEventListener("offline",goOffline)

        return()=>{
            window.removeEventListener("online",goOnline);
            window.removeEventListener("offline",goOffline)
        };
    },[])
    return isOnline;
}
export default function App(){
    const isOnline=useOnlineStatus();
    return (
        <>
        <h1>Status : {isOnline ? "Online":"Disconnected"}</h1>
        <button disabled={!isOnline}>
            {isOnline ? "Save Progress":"Reconnection..."}
        </button>
        </>
    )
}