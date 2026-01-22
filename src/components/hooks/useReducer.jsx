import { useReducer } from "react";

const intialState={count:0};
function reducer(state,action){
    switch(action.type){
        case "increment":return{count:state.count+1};
        case "decrement":return{count:state.count-1}
        default : return state;
    }
}
function Reducer(){
    const [state,dispatch]=useReducer(reducer,intialState);


    return (
        <>
        <h1>{state.count}</h1>
        <button onClick={()=>dispatch({type:"increment"})}>+</button>
        <button onClick={()=>dispatch({type:"decrement"})}>-</button>
        
        </>
    )

}

export default Reducer;