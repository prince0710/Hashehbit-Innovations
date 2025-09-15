import React, { useState } from "react";
import './Calc.css'

function Calculator() {

    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState(null);

        const add = () => setResult(Number(num1) + Number(num2));
        const subtract = () => setResult(Number(num1) - Number(num2));
        const multiply = () => setResult(Number(num1) * Number(num2));
        const division = () => Number(num2) === 0 ? setResult("Error") : setResult(Number(num1) / Number(num2));

        const handleClear = () => {
            setNum1("");
            setNum2("");
            setResult("");
        }


  return (
    <div className="calculator">
      <h2>Calculator</h2>


        <div className="input">
      <input  className="first" type="text"
  inputMode="numeric"
  pattern="[0-9]*" placeholder="Num1" value={num1} onChange={(e) => setNum1(e.target.value)}/>

      
      <input className="first" type="text"
  inputMode="numeric"
  pattern="[0-9]*" placeholder="Num2" 
        value={num2} onChange={(e) => setNum2(e.target.value)}
      />


<input className="first"
  inputMode="none"
 placeholder="Result" readOnly
        value={result} onChange={(e) => setResult(e.target.value)}
      />
        </div>

    <div className="Button">
        <button className="btn" onClick={add}>+</button>
        <button className="btn" onClick={subtract}>-</button>
        <button className="btn" onClick={multiply}>*</button>
        <button className="btn" onClick={division}>/</button>
    </div>

    
        <button className="clrbtn" onClick={handleClear}>clear</button>
    
    </div>
  );
}

export default Calculator;
