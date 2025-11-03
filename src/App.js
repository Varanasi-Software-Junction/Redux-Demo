import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, setByAmount } from './features/counter/counterSlice';

function App() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [num, setNum] = useState('');

  return (
    <div style={{ padding: 20 }}>
      <h1>Baby Steps Redux Counter</h1>
      <p>Value: <b>{value}</b></p>
      <button onClick={() => dispatch(decrement())}>− Decrement</button>
      <button onClick={() => dispatch(increment())}>+ Increment</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <br /><br />
      <input value={num} onChange={(e) => setNum(e.target.value)} placeholder="Set value" />
      <button onClick={() => dispatch(setByAmount(Number(num)))}>Set</button>
    </div>
  );
}

export default App;
