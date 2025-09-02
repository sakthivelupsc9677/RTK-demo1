import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { toggleTheme } from '../slices/themeSlice';

export default function ThemeSwitcher() {
  const dark = useSelector((state: RootState) => state.theme.dark);
  const dispatch = useDispatch();

  return (
    <div style={{ background: dark ? 'black' : 'white', color: dark ? 'white' : 'black' }}>
      <h3>Theme Switcher</h3>
      <button onClick={() => dispatch(toggleTheme())}>
        {dark ? 'Switch to Light' : 'Switch to Dark'}
      </button>
    </div>
  );
}
