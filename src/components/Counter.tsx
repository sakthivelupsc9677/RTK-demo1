import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type  { RootState } from '../store';
import { increment, decrement } from '../slices/counterSlice'

export default function Counter() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}
