import React, { useState, useEffect } from "react"; 
import { VscNoNewline } from "react-icons/vsc";


const Counter = () => { 
  const [counter, setCounter] = useState(0); 

  const qoshib_bor = () => {
    setCounter(counter + 1); 
  };
  const ayirib_bor = () => {
    setCounter(counter - 1); 
  };
   const reset_qilish = () => {
    setCounter(0); 
  };
  return (
    <div>
      <h2>counter: {counter}</h2>
      <button onClick={qoshib_bor}>qoshib bor</button>
      <button onClick={ayirib_bor}>ayirish</button>
      <button onClick={reset_qilish}>reset</button>
    </div>
  );
};

export default Counter;

