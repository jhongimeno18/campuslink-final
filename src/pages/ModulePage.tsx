import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { day, Entry, Fields, Module } from "../config";
import { useCollection } from "../hooks/useCollection";
import EntryForm from "../components/EntryForm";
import EntryItem from "../components/EntryItem";
import Panel from "../components/Panel";
import Status from "../components/Status";
export default function ModulePage({ module: m, uid, isAdmin }: { module: Module; uid: string; isAdmin: boolean }) {
  const { data, loading, error } = useCollection(m.col, m.private ? uid : undefined);
  const [editing, setEditing] = useState<Entry>();
  const [message, setMessage] = useState({ type: "success" as "success" | "error", text: "" });
  const canAdd = !m.adminOnly || isAdmin;
  const canChange = (e: Entry) => (m.adminOnly ? isAdmin : e.ownerId === uid || (isAdmin && !m.private));
  async function save(f: Fields) {
    setMessage({ type: "success", text: "" });
    if (editing) await updateDoc(doc(db, m.col, editing.id), { title: f.title, detail: f.detail });
    else await addDoc(collection(db, m.col), { ...f, date: day(), ownerId: uid, createdAt: Date.now() });
    setMessage({ type: "success", text: editing ? "Changes saved." : "Entry added." });
    setEditing(undefined);
  }
  async function remove(e: Entry) {
    if (!window.confirm(`Delete “${e.title}”?`)) return;
    try {
      await deleteDoc(doc(db, m.col, e.id));
      if (editing?.id === e.id) setEditing(undefined);
      setMessage({ type: "success", text: "Entry deleted." });
    } catch { setMessage({ type: "error", text: "Couldn’t delete the entry. Try again." }); }
  }
  return (
    <>
      <h1>{m.name}</h1><p className="subtitle">{m.desc}</p>
      <Panel title={`${m.name} Board`}>
        <p className="subtitle">{m.desc}</p>
        {canAdd && <EntryForm key={editing?.id ?? "new"} initial={editing} onSave={save} onCancel={() => setEditing(undefined)} />}
        <Status {...message} />
        <Status type="loading" text={loading ? "Loading…" : ""} />
        <Status type="error" text={error} />
        {!loading && !error && data.length === 0 && <Status type="empty" text={canAdd ? "No entries yet. Add the first one above." : "Nothing posted yet."} />}
        <ul>{data.map((e) => <EntryItem key={e.id} entry={e}
          onEdit={canChange(e) ? () => { setEditing(e); window.scrollTo(0, 0); } : undefined}
          onDelete={canChange(e) ? () => remove(e) : undefined} />)}</ul>
      </Panel>
    </>
  );
}
