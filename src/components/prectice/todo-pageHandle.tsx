import { useEffect, useState } from "react";
import Loader from "./Loading";
import TodoApp from "./TodoApp";

type Props = {}

function TodopageHandle({}: Props) {
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const timer=setTimeout(()=>{
            setLoading(false);
        },2000)
        return(()=>{
            clearTimeout(timer);
        })
    },[])
  return (
    <>
        {loading ? <Loader/> : <TodoApp/>}
    </>
  )
}

export default TodopageHandle