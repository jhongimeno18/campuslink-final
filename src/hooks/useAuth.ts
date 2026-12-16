import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
export function useAuth() {
  const [state, setState] = useState<{ user: User | null; isAdmin: boolean; loading: boolean }>({ user: null, isAdmin: false, loading: true });
  useEffect(() => onAuthStateChanged(auth, async (user) => {
    let isAdmin = false;
    if (user) isAdmin = await getDoc(doc(db, "admins", user.uid)).then((s) => s.exists()).catch(() => false);
    setState({ user, isAdmin, loading: false });
  }), []);
  return state;
}
