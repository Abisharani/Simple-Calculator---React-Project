
import { useState } from "react";
import "./calculator.css";

function Calculator() {
  const [display, setDisplay] = useState("0");

  const buttons = [
    "AC", "DEL", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "00", "0", ".", "="
  ];

  const handleClick = (value) => {
    if (value === "AC") {
      setDisplay("0");
    } 
    else if (value === "DEL") {
      setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
    } 
    else if (value === "=") {
      try {
        const expression = display.replace(/%/g, "/100");
        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
          throw new Error("Invalid");
        }
        const result = Function(
          '"use strict"; return (' + expression + ')'
        )();

        setDisplay(
          Number.isFinite(result) ? String(result) : "Error"
        );
      } catch {
        setDisplay("Error");
      }
    } 
    else {
      setDisplay(display === "0" || display === "Error"
        ? value
        : display + value);
    }
  };

  return (
    <div className="calculator">
      <div className="top">
        <span>CALCULATOR</span>
        <span className="icon">✦</span>
      </div>

      <div className="screen">
        <p>Calculation</p>
        <h1>{display}</h1>
      </div>

      <div className="buttons">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => handleClick(btn)}
            className={
              btn === "="
                ? "equal"
                : ["AC", "DEL", "%"].includes(btn)
                ? "special"
                : ["/", "*", "-", "+"].includes(btn)
                ? "operator"
                : ""
            }
          >
            {btn}
          </button>
        ))}
      </div>

      <p className="footer">Designed with React.js</p>
    </div>
  );
}

export default Calculator;
