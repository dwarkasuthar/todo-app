import { useEffect, useMemo, useState } from "react";

function Square() {
  const [number, setNumber] = useState("");
  const [counter, setCounter] = useState(0);
  const [theme,setTheme]=useState(true);

  const squaredNum = useMemo(() => squareNum(number), [number]);
  
  useEffect(()=>{
    document.body.style.backgroundColor=theme?"#000":"#fff";
    document.body.style.backgroundColor=theme?"#fff":"#333";
    document.body.style.color=theme?"#000":"#fof8ff";
    document.body.style.color=!theme?"#fff":"#000";
  },[theme])

  const onChangeHandler = (e) => {
    setNumber(e.target.value);
  };
  const counterHandler = () => {
    setCounter(counter + 1);
    // document.body.style.color = "pink";
  };
  return (
    <>
    <button onClick={()=>setTheme(!theme)} className="font-bold p-2 border rounded flex justify-center align-left m-4">
        {theme?"☀":"🌙 "}
    </button>
      <h1>Welcome to our web page</h1>
      <input min="0" text-black
        type="number"
        placeholder="Enter a number"
        value={number}
        onChange={onChangeHandler}
        className="border text-center rounded-2xl font-bold m-4"
      />
      <h3 className="font-medium">Output : {squaredNum}</h3>
      <div className="font-bold mt-6 ">Counter : {counter}</div>
      <button
        id="btn"
        onClick={counterHandler}
        className="font-bold border p-2 rounded m-4 shadow-xl hover:bg-gray-400 hover:text-white"
      >
        counter
      </button>
    </>
  );
}
function squareNum(number) {
  console.log("Squaring will be done!");
  return Math.pow(number, 2);
}

export default Square;
