import { useState } from "react";

function Calculator1() {
  navigator.vibrate?.(200);
  const [number, setNumber] = useState("0");
  const [firstNumber, setFirstNumber] = useState("");
  // const [secondNumber, setSecondNumber] = useState("");
  const [newNumber, setNewNumber] = useState(false);
  const [operator, setOperator] = useState(null);

  const secondNumber = Number(number);
  const handleNumber = (num) => {
    if (newNumber) {
      setNumber(num);
      setNewNumber(false);
    } else {
      setNumber(number === "0" ? num : number + num);
    }
  };
  const handleSymbol = (opr) => {
    setFirstNumber(+number);
    setOperator(opr);
    setNewNumber(true);
  };

  const handleEquals = () => {
    let result = 0;
    switch (operator) {
      case "+":
        result = firstNumber + secondNumber;
        break;
      case "-":
        result = firstNumber - secondNumber;
        break;
      case "*":
        result = firstNumber * secondNumber;
        break;
      case "%":
        if (secondNumber === 0) {
          result = "Cannot divide by 0";
        } else result = firstNumber % secondNumber;
        break;
      case "÷":
        if (secondNumber === 0) {
          result = "Cannot divide by 0";
        } else result = firstNumber / secondNumber;
        break;
    }
    setNumber(String(result));
    setFirstNumber("");
    setOperator("");
    setNewNumber(true);
  };

  const handleClear = () => {
    setNumber("0");
    setFirstNumber("");
    setOperator("");
    setNewNumber(true);
  };
  const handleDelete = () => {
    if (number.length === 1) {
      setNumber("0");
      setNewNumber(true);
    } else {
      setNumber(number.slice(0, -1));
    }
  };
  const handleDecimal = () => {
    if (newNumber) {
      setNumber("0.");
      setNewNumber(false);
    } else if (!number.includes(".")) {
      setNumber(number + ".");
    }
  };
  return (
    <>
      <section
        className="max-w-md mx-auto
        bg-linear-to-br from-neutral-900
        to-neutral-800
        border border-neutral-700
        shadow-xl
        p-6 rounded-2xl "
      >
        <h1
          className="text-center mb-6 text-4xl font-extrabold text-transparent bg-clip-text
          bg-linear-to-r from-cyan-400 via-pink-500 to-purple-500
          drop-shadow-[0_0_20px_rgba(34,11,23,0.8)]
          hover:scale-110 transition-all duration-300
          cursor-pointer uppercase;"
        >
          Calculator
        </h1>
        <div>
          <h1 className="w-full p-4 mb-6 text-right text-3xl rounded-lg bg-white/10 text-white drop-shadow-[0_0_20px_rgba(34,11,23,0.8)]">
            {firstNumber}
            {operator}
            {secondNumber}
          </h1>
        </div>
        <div>
          {/* <div> */}

          {/* <button
            onClick={handleClear}
            className="bg-green-500 text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out hover:bg-yellow-500 hover:text-white"
          >
            AC
            </button>
            <button
            onClick={handleDelete}
            className="bg-pink-500/20 text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out hover:bg-pink-500/40 ">
            DEL
          </button>
          <button
            onClick={() => handleSymbol("%")}
            className="bg-pink-500/20 text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out hover:bg-pink-500/40 hover:text-white"
            >
            %
          </button>
          <button
          onClick={() => handleSymbol("÷")}
          className="bg-pink-500/20 hover:bg-pink-500/40 hover:text-white text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          ÷
          </button>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-3 ">
          <button
          onClick={() => handleNumber("7")}
          className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
            7
          </button>
          <button
            onClick={() => handleNumber("8")}
            className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          8
          </button>
          <button
          onClick={() => handleNumber("9")}
          className="bg-white/10  shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"          >
          9
          </button>
          <button
          onClick={() => handleSymbol("*")}
          className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          ×
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2 mb-3">
        <button
            onClick={() => handleNumber("4")}
            className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
            >
            4
            </button>
            <button
            onClick={() => handleNumber("5")}
            className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
            >
            5
          </button>
          <button
          onClick={() => handleNumber("6")}
          className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          6
          </button>
          <button
            onClick={() => handleSymbol("-")}
            className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
            >
            -
            </button>
            </div>
            <div className="grid grid-cols-4 gap-2 mb-3">
          <button
          onClick={() => handleNumber("1")}
          className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          1
          </button>
          <button
            onClick={() => handleNumber("2")}
            className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          2
          </button>
          <button
          onClick={() => handleNumber("3")}
          className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          3
          </button>
          <button
          onClick={() => handleSymbol("+")}
            className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          +
          </button>
          </div>
        <div className="grid grid-cols-3 gap-2">
        <button
            onClick={() => handleDecimal(".")}
            className="bg-white/10 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30 text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
            >
            .
            </button>
            <button
            onClick={() => handleNumber("0")}
            className="bg-white/30 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400/30  text-white p-4 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          0
          </button>
          <button
          onClick={handleEquals}
          className="shadow-cyan-500/20 p-4 rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 text-black font-bold px-4 py-3 text-sm shadow-lg hover:scale-110 transition-all duration-300 ease-in-out"
          >
          =
          </button> */}
          {/* </div> */}

          <div className="grid grid-cols-4 gap-4 mt-3">
            <button
              onClick={handleClear}
              className="bg-green-500 text-white 
              p-4 rounded-lg hover:scale-110 
              transition-all duration-300 ease-in-out
              hover:bg-yellow-500
              hover:text-white"
            >
              AC
            </button>
            <button
              onClick={handleDelete}
              className="bg-pink-500/20 hover:bg-pink-500/40
            hover:text-white text-white
              p-4 rounded-lg
              hover:scale-110 
              transition-all 
              duration-300 ease-in-out;"
            >
              DEL
            </button>
            <button
              onClick={() => handleSymbol("%")}
              className="bg-pink-500/20 hover:bg-pink-500/40
            hover:text-white text-white
              p-4 rounded-lg
              hover:scale-110 
              transition-all 
              duration-300 ease-in-out;"
            >
              %
            </button>
            <button
              onClick={() => handleSymbol("÷")}
                className="bg-pink-500/20 hover:bg-pink-500/40
              hover:text-white text-white
                p-4 rounded-lg
                hover:scale-110 
                transition-all 
                duration-300 ease-in-out;"
              >
              ÷
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 mt-4">
            {["7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+"].map(
              (btn) => (
                <button
                  key={btn}
                  onClick={
                    isNaN(btn)
                      ? () => handleSymbol(btn)
                      : () => handleNumber(btn)
                  }
                  className="bg-white/10 shadow-lg 
              shadow-cyan-500/20 hover:bg-cyan-400/30
                text-white p-4 rounded-lg hover:scale-110 
                transition-all duration-300 ease-in-out"
                >
                  {btn === "*" ? "×" : btn}
                </button>
              ),
            )}
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <button
              onClick={handleDecimal}
              className="bg-white/10 shadow-lg 
            shadow-cyan-500/20 hover:bg-cyan-400/30
              text-white p-4 rounded-lg hover:scale-110 
              transition-all duration-300 ease-in-out"
            >
              .
            </button>
            <button
              onClick={() => handleNumber("0")}
              className=" bg-white/30 shadow-lg 
              shadow-cyan-500/20 hover:bg-cyan-400/30
                text-white p-4 rounded-lg
                hover:scale-110
                  transition-all
                  duration-300 ease-in-out;"
            >
              0
            </button>
            <button
              onClick={handleEquals}
              className="shadow-cyan-500/20 p-4 rounded-lg bg-linear-to-br 
              from-indigo-500 to-purple-600
              text-black font-bold
              px-4 py-3 text-sm 
              shadow-lg hover:scale-110
              transition-all duration-300 ease-in-out"
            >
              =
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Calculator1;
