import { useState } from "react";

function Calculator() {
  const [number, setNumber] = useState("0");
  const [newInput, setNewInput] = useState(true);
  const [firstValue, setFirstValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [history, setHistory] = useState([]);

  const handleNumber = (num) => {
    if (newInput) {
      setNumber(num);
      setNewInput(false);
    } else setNumber(number === "0" ? num : number + num);
  };

  // Operetor Click
  const handleSymbol = (opr) => {
    setFirstValue(+number);
    setOperator(opr);
    setNewInput(true);
  };
  // equals

  const handleEquals = () => {
    if (firstValue === null || operator === null) return;

    const secondValue = Number(number);
    let result;
    // console.log(result)
    switch (operator) {
      case "+":
        result = firstValue + secondValue;
        break;
      case "-":
        result = firstValue - secondValue;
        break;
      case "*":
        result = firstValue * secondValue;
        break;
      case "÷":
        if (secondValue === 0) {
          result = "Error";
          setNewInput(true);
        } else result = firstValue / secondValue;
        break;
      case "%":
        result = firstValue % secondValue;
        break;
    }
    const entry = `${firstValue} ${operator} ${secondValue} = ${result}`;
    setHistory((history)=>[...history, entry]);

    setNumber(String(result));
    setFirstValue(null);
    setOperator(null);
    setNewInput(true);
  };

  // Clear Button
  const handleClear = () => {
    setNumber("0");
    setFirstValue(null);
    setOperator(null);
    setNewInput(true);
  };
  //  Decimal
  const handleDecimal = () => {
    if (newInput) {
      setNumber("0.");
      setNewInput(false);
    } else if (!number.includes(".")) {
      setNumber(number + ".");
    }
  };
  //
  // Delete
  const handleDelete = () => {
    if (number.length === 1) {
      setNumber("0");
      setNewInput(true);
    } else {
      setNumber(number.slice(0, -1));
    }
  };
  return (
  <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
            {/* History Book */}
<div className="w-64 h-99 rounded-3xl p-4 m-10
 bg-white/10 backdrop-blur-2xl
 border border-white/20
 shadow-[0_0_40px_rgba(255,0,255,0.25)]
 overflow-y-auto">

  <h2 className="text-center mb-3 text-xl font-bold
   text-transparent bg-clip-text
   bg-linear-to-r from-pink-400 to-cyan-400">
    📖 History
  </h2>

  {history.length === 0 ? (
    <p className="text-gray-400 text-sm text-center mt-10">
      No calculations yet
    </p>
  ) : (
    <ul className="space-y-2">
      {history.map((item, index) => (
        <li
          key={index}
          className="text-sm text-cyan-200
          border-b border-dashed border-white/30 pb-1"
        >
          {item}
        </li>
      ))}
    </ul>
  )}
</div> 
    <section className="relative w-90 rounded-3xl p-6 
      bg-white/10 backdrop-blur-2xl 
      border border-white/20
      shadow-[0_0_60px_rgba(0,255,255,0.35)]">

      {/* Neon Glow */}
      <div className="absolute inset-0 rounded-3xl blur-2xl bg-cyan-400/20 -z-10"></div>

      <h1 className="text-center mb-5 text-3xl font-extrabold tracking-widest 
        text-transparent bg-clip-text 
        bg-linear-to-r from-cyan-400 to-pink-500">
        CALCULATOR
      </h1>

      {/* Display */}
      <div className="mb-6">
        <input
          type="text"
          value={number}
          readOnly
          className="w-full text-right text-4xl px-4 py-5 rounded-2xl
            bg-black/70 text-cyan-300
            shadow-inner shadow-cyan-500/30
            outline-none"
        />
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-3">
        <button onClick={handleClear} className="btn-func">AC</button>
        <button onClick={handleDelete} className="btn-func">DEL</button>
        <button onClick={() => handleSymbol("%")} className="btn-func">%</button>
        <button onClick={() => handleSymbol("÷")} className="btn-func">÷</button>
      </div>

      <div className="grid grid-cols-4 gap-3 mt-3">
        {["7","8","9","*","4","5","6","-","1","2","3","+"].map((btn) => (
          <button
            key={btn}
            onClick={isNaN(btn)
                ? () => handleSymbol(btn)
                : () => handleNumber(btn)
            }
            className="btn-num"
          >
            {btn === "*" ? "×" : btn}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 mt-3">
        <button onClick={handleDecimal} className="btn-num">.</button>
        <button onClick={() => handleNumber("0")} className="btn-num">0</button>
        <button onClick={handleEquals} className="btn-equal">=</button>
      </div>
 
    </section>
  </div>
);
}
export default Calculator;
