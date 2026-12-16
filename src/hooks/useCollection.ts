import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { Entry } from "../config";
/** Live list, newest first. Pass ownerId to read only that user's documents. */
export function useCollection(name: string, ownerId?: string) {
  const [data, setData] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const ref = collection(db, name);
    return onSnapshot(ownerId ? query(ref, where("ownerId", "==", ownerId)) : ref,
      (snap) => {
        setData(snap.docs.map((d) => ({ ...(d.data() as Omit<Entry, "id">), id: d.id })).sort((a, b) => b.createdAt - a.createdAt));
        setLoading(false);
      },
      () => { setError("Couldn’t load this list. Check your connection and Firestore rules."); setLoading(false); });
  }, [name, ownerId]);
  return { data, loading, error };
}
