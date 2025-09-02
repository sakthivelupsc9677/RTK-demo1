import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { fetchUser } from '../slices/userSlice';

export default function UserApp() {
  const { data, status } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>(); // ✅ use AppDispatch for thunk

  return (
    <div>
      <h3>User Fetch Example</h3>
      <button onClick={() => dispatch(fetchUser())}>Load User</button>

      {status === 'loading' && <p>Loading...</p>}
      {status === 'succeeded' && data && (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
      {status === 'failed' && <p>Error fetching user</p>}
    </div>
  );
}
