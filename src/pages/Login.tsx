import { FormEvent, useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import Status from "../components/Status";
export default function Login() {
  const [isNew, setNew] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 6) return setError("Use a password with at least 6 characters.");
    setError(""); setBusy(true);
    try { await (isNew ? createUserWithEmailAndPassword : signInWithEmailAndPassword)(auth, email, password); }
    catch { setError(isNew ? "Couldn’t create the account. The email may already be registered." : "Couldn’t sign in. Check your email and password."); setBusy(false); }
  }
  return (
    <main className="login">
      <form className="panel" onSubmit={submit} noValidate>
        <h1>CampusLink</h1><p className="subtitle">{isNew ? "Create a student account" : "Sign in to your student hub"}</p>
        <label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password</label><input id="password" type="password" autoComplete={isNew ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} />
        <Status type="error" text={error} />
        <div className="actions">
          <button className="primary" disabled={busy}>{busy ? "Please wait…" : isNew ? "Create account" : "Sign in"}</button>
          <button type="button" className="secondary" onClick={() => { setNew(!isNew); setError(""); }}>{isNew ? "I have an account" : "Register"}</button>
        </div>
      </form>
    </main>
  );
}
