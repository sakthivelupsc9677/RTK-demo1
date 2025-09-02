import React from 'react';
import Counter from './components/Counter';
import TodoApp from './components/TodoApp';
import FormApp from './components/FormApp';
import ThemeSwitcher from './components/ThemeSwitcher';
import UserApp from './components/UserApp';

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>React + Redux Toolkit Examples</h2>
      {/* <Counter />
      <TodoApp />
      <FormApp /> */}
      <ThemeSwitcher />
      {/* <UserApp /> */}
    </div>
  );
}

export default App;
