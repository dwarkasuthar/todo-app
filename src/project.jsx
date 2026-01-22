import { useState } from "react";
import "tailwindcss";
function Counter() {
  const [count, setCount] = useState(0);
  const handleClickIncre = () => {
    setCount((prev) => prev + 1);
 
  };
  const handleClickDecre = () => {
    setCount((prev) => prev - 1);
  };
  const handleClickReset = () => {
    setCount(0);
  };
  return (
    <>
    <div className="flex flex-row-3 gap-5 bg-white dark:bg-gray-800 rounded-lg px-6 py-8 ring shadow-xl ring-gray-900/5">
      
      <div className="bg-white rounded-xl w-70 shadow-[0_8px_25px_rgba(0,0,0,0.6)] p-6 transform hover:scale-105 transition-all duration-300 ease-in-out">
        <h1 className="font-bold mb-6 text-5xl text-black transform hover:scale-105 transition-all duration-300 ease-in-out">{count}</h1>
        <button
          className="bg-[#010101] cursor-pointer text-white hover:border-[#646cff] transition-colors duration-300 border-transparent p-2 border-2 rounded-lg m-1 active:bg-[#1a1a1a]"
          onClick={handleClickIncre}
          >
          Increment
        </button>
        <button
          className="bg-[#010101] cursor-pointer text-white hover:border-[#646cff] transition-colors duration-300 border-transparent p-2 border-3 rounded-lg m-2  active:bg-[#1a1a1a]"
          onClick={handleClickDecre}
          >
          Decrement
        </button>
        <button
          className="bg-[#010101] text-shadow-lg text-white cursor-pointer hover:border-[#646cff] transition-colors duration-300 border-transparent p-2 pl-6 pr-6 border-3 rounded-lg m-2  active:bg-[#1a1a1a]"
          onClick={handleClickReset}
          >
          Reset
        </button>
          </div>
            </div>
    </>
  );
}

export default Counter;
