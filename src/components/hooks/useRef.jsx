import { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom/client";

export const Refs = () => {
  const renderCount = useRef(0);
  const inputRef = useRef(0);
  const [inputValue, setInputValue] = useState("");

  const textInputFocusHandler = () => {
          if(inputRef.current){
              inputRef.current.focus();
    }
  };
  useEffect(() => {
    renderCount.current+=1;
});
console.log(renderCount.current)
  return (
    <>
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter something"
      />
      <button onClick={textInputFocusHandler}>Click me to focus input</button>
      <h1>Render Count : {renderCount.current}</h1>
    </>
  );
};
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(<Refs />);
