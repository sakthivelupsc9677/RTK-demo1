import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { updateField } from '../slices/formSlice'

export default function FormApp() {
  const form = useSelector((state: RootState) => state.form);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Form Example</h3>
      <input
        placeholder="Name"
        value={form.name}
        onChange={e => dispatch(updateField({ field: 'name', value: e.target.value }))}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => dispatch(updateField({ field: 'email', value: e.target.value }))}
      />
      <p>Preview: {form.name} - {form.email}</p>
    </div>
  );
}
