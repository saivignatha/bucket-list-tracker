import React, { useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState(["Visit Japan", "Learn React"]);
  const [inputValue, setInputValue] = useState('');

  const addItem = () => {
    if (inputValue.trim() !== '') {
      setItems([...items, inputValue]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addItem();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Bucket List Tracker</h1>
        <div>
          <input
            type="text"
            placeholder="Add new item"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={addItem}>Add</button>
        </div>
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
