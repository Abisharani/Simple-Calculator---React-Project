# Ex04 Simple Calculator - React Project

## Name : ABISHA RANI S
## Reg No : 212224040012

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
```
<!-- app.jsx -->

import React from "react";
import Calculator from "./calculator";
import "./app.css";

function App() {
  return (
    <div className="app">
      <Calculator />
    </div>
  );
}

export default App;

<!-- app.css -->

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: linear-gradient(135deg, #10121c, #252044);
}

.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

<!-- calculator.jsx -->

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

<!-- calculator.css -->

.calculator {
  width: 350px;
  padding: 25px;
  background: #171923;
  border-radius: 25px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.5);
  color: white;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #a0aec0;
  font-size: 13px;
  letter-spacing: 2px;
  font-weight: bold;
}

.icon {
  color: #a78bfa;
  font-size: 25px;
}

.screen {
  margin: 25px 0;
  padding: 20px 10px;
  background: #222635;
  border-radius: 15px;
  text-align: right;
  min-width: 0;
}

.screen p {
  color: #9ca3af;
  font-size: 13px;
}

.screen h1 {
  color: #a78bfa;
  font-size: 35px;
  margin: 10px 0 0;
  overflow-wrap: anywhere;
  min-height: 42px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.buttons button {
  height: 60px;
  border: none;
  border-radius: 15px;
  background: #292e3d;
  color: white;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

.buttons button:hover {
  background: #41485d;
  transform: translateY(-3px);
}

.buttons .special {
  background: #45405e;
  color: #c4b5fd;
}

.buttons .operator {
  color: #a78bfa;
  background: #302b47;
}

.buttons .equal {
  background: linear-gradient(135deg, #8b5cf6, #6366f1);
  color: white;
}

.buttons .equal:hover {
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
}

.footer {
  text-align: center;
  color: #777f91;
  font-size: 12px;
  margin-top: 20px;
}

@media (max-width: 400px) {
  .calculator {
    width: calc(100vw - 30px);
    padding: 18px;
  }

  .buttons {
    gap: 8px;
  }

  .buttons button {
    height: 55px;
  }

  .screen h1 {
    font-size: 28px;
  }
}

<!-- main.jsx -->

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

```
## OUTPUT
![alt text](<Screenshot 2026-12-03 191238-1.png>)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
<!-- website completed -->