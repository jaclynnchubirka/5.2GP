import { useState } from 'react';
import './App.css';

function App() {
  const [typedText, setTypedText] = useState('');
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [sum, setSum] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    console.log('Add clicked');
    console.log('firstNumber:', firstNumber, 'secondNumber:', secondNumber);

    const numericPattern = /^-?\d*\.?\d+$/;
    const firstIsEmpty = firstNumber.trim() === '';
    const secondIsEmpty = secondNumber.trim() === '';

    if (firstIsEmpty || secondIsEmpty) {
      console.log('Validation failed: empty field');
      setError('Please enter both numbers.');
      setSum('');
      return;
    }

    if (!numericPattern.test(firstNumber) || !numericPattern.test(secondNumber)) {
      console.log('Validation failed: not a number');
      setError('Please enter numbers only.');
      setSum('');
      return;
    }

    const result = Number(firstNumber) + Number(secondNumber);
    console.log('Sum:', result);
    setSum(result.toString());
    setError('');
  };

  const handleClear = () => {
    setTypedText('');
    setFirstNumber('');
    setSecondNumber('');
    setSum('');
    setError('');
  };

  return (
    <div className="app-container">
      <h1>Demo App</h1>

      <label htmlFor="textInput">Type here</label>
      <input
        id="textInput"
        type="text"
        value={typedText}
        onChange={(event) => setTypedText(event.target.value)}
      />

      <p aria-live="polite">{typedText}</p>

      <div className="number-section">
        <div>
          <label htmlFor="firstNumber">First number</label>
          <input
            id="firstNumber"
            type="text"
            inputMode="numeric"
            value={firstNumber}
            onChange={(event) => {
              const nextValue = event.target.value;
              if (nextValue === '' || /^-?\d*\.?\d+$/.test(nextValue)) {
                setFirstNumber(nextValue);
              } else {
                console.log('Rejected non-numeric input:', nextValue);
              }
            }}
          />
        </div>

        <div>
          <label htmlFor="secondNumber">Second number</label>
          <input
            id="secondNumber"
            type="text"
            inputMode="numeric"
            value={secondNumber}
            onChange={(event) => {
              const nextValue = event.target.value;
              if (nextValue === '' || /^-?\d*\.?\d+$/.test(nextValue)) {
                setSecondNumber(nextValue);
              } else {
                console.log('Rejected non-numeric input:', nextValue);
              }
            }}
          />
        </div>
      </div>

      <div className="button-row">
        <button type="button" onClick={handleAdd}>Add</button>
        <button type="button" onClick={handleClear}>Clear</button>
      </div>

      {error ? <p role="alert">{error}</p> : null}
      {sum ? <p aria-live="polite">Result: <span>{sum}</span></p> : null}
    </div>
  );
}

export default App;
