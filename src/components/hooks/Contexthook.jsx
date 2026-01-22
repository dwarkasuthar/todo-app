import { createContext, useContext, useState } from "react"

const AuthContext=createContext();
function Contexthook({children}) {
    const [isLoggedIn,setIsLoggedIn]=useState(false)
  return (
    <>
<AuthContext.Provider value={{isLoggedIn,setIsLoggedIn}}>
    {children}
</AuthContext.Provider>
    </>
  )
}
function LoginButton(){
    const {isLoggedIn,setIsLoggedIn}=useContext(AuthContext);
    return (
        <button onClick={()=>setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? "Logout" : "Login"}
        </button>
    )
}
export default function App(){
    return (
        <Contexthook>
            <LoginButton/>
        </Contexthook>
    )
}