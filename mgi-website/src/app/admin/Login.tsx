'use client';

import { useActionState } from 'react';
import { loginAction } from './actions';

export function Login() {
  const [error, action, pending] = useActionState(loginAction, null);
  return (
    <main className="box">
      <h1>MGI admin</h1>
      <form action={action} className="stack">
        <label>Password<input name="password" type="password" autoFocus required /></label>
        <button disabled={pending}>{pending ? 'Checking…' : 'Log in'}</button>
        {error ? <p className="err">{error}</p> : null}
      </form>
    </main>
  );
}
