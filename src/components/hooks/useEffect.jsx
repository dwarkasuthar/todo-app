import { useEffect, useState } from "react"

function Effect(){
const ids=[
   {
      "id": 1,
      "name": "Liam"
   },
   {
      "id": 2,
      "name": "Olivia"
   },
   {
      "id": 3,
      "name": "Noah"
   },
   {
      "id": 4,
      "name": "Emma"
   },
   {
      "id": 5,
      "name": "Oliver"
   },
   {
      "id": 6,
      "name": "Charlotte"
   },
   {
      "id": 7,
      "name": "Elijah"
   },
   {
      "id": 8,
      "name": "Amelia"
   },
   {
      "id": 9,
      "name": "James"
   },
   {
      "id": 10,
      "name": "Ava"
   },
   {
      "id": 11,
      "name": "William"
   },
   {
      "id": 12,
      "name": "Sophia"
   },
   {
      "id": 13,
      "name": "Benjamin"
   },
   {
      "id": 14,
      "name": "Isabella"
   },
   {
      "id": 15,
      "name": "Lucas"
   },
   {
      "id": 16,
      "name": "Mia"
   },
   {
      "id": 17,
      "name": "Henry"
   },
   {
      "id": 18,
      "name": "Evelyn"
   },
   {
      "id": 19,
      "name": "Theodore"
   },
   {
      "id": 20,
      "name": "Harper"
   }
]
    // const [count,setCount]=useState(0);
    const [data,setData]=useState([])
    const [isLoading,setLoading]=useState(true)

    useEffect(()=>{
       const timer= setTimeout(()=>{
                setLoading(false)
                setData(ids)
        },2000)
        return ()=>clearTimeout(timer)
    },[])
    return (
        <>
        {isLoading && <span>loading...</span>}
        {!isLoading && <span>Popular Names : </span>}
        {!isLoading && data.map((items)=>
        <span key={items.id}> {items.id} { items.name } <br /> </span>)}
        </>
    )
}
export default Effect;