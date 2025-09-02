import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { addTodo, removeTodo } from '../slices/todoSlice';

export default function TodoApp() {
  const [input, setInput] = useState('');
  const todos = useSelector((state: RootState) => state.todo);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Todo App</h3>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={() => { dispatch(addTodo(input)); setInput(''); }}>Add</button>
      <ul>
        {todos.map(t => (
          <li key={t.id}>
            {t.text} <button onClick={() => dispatch(removeTodo(t.id))}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
