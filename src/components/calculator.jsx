import { useState } from 'react';
import './Calculator.css'; // You can move the calculator styles here

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>
      <div className="display-aux">
  {previousValue !== null && operation
    ? `${previousValue} ${operation}`
    : ''}</div>
    <div className="display">{display}</div>
   
      <div className="keypad">
  <button onClick={() => inputNumber(7)}>7</button>
  <button onClick={() => inputNumber(8)}>8</button>
  <button onClick={() => inputNumber(9)}>9</button>
  <button onClick={() => inputOperation('/')}>/</button>
  
  <button onClick={() => inputNumber(4)}>4</button>
  <button onClick={() => inputNumber(5)}>5</button>
  <button onClick={() => inputNumber(6)}>6</button>
  <button onClick={() => inputOperation('*')}>*</button>
  
  <button onClick={() => inputNumber(1)}>1</button>
  <button onClick={() => inputNumber(2)}>2</button>
  <button onClick={() => inputNumber(3)}>3</button>
  <button onClick={() => inputOperation('-')}>-</button>
  
  <button onClick={() => inputNumber(0)}>0</button>
  <button onClick={inputDecimal}>.</button>
  <button onClick={performCalculation}>=</button>
  <button onClick={() => inputOperation('+')}>+</button>
  
  <button onClick={clear}>C</button>
</div>
    </div>
  );
}

export default Calculator;