import { FormEvent, useState } from "react";
import { Fields } from "../config";
import Status from "./Status";
interface Props { initial?: Fields; onSave: (f: Fields) => Promise<void>; onCancel: () => void; }
const blank: Fields = { title: "", detail: "", date: "", source: "" };
export default function EntryForm({ initial, onSave, onCancel }: Props) {
  const [f, setF] = useState<Fields>(initial ?? blank);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const bind = (k: keyof Fields) => ({ id: k, value: f[k], onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }) });
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!f.title.trim()) return setError("Enter a title.");
    setError(""); setSaving(true);
    try {
      await onSave({ ...f, title: f.title.trim(), detail: f.detail.trim() });
      setF(blank);
    } catch { setError("Couldn’t save. Check your connection and permissions, then try again."); }
    setSaving(false);
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className="formrow">
        <label className="sr" htmlFor="title">Title</label><input {...bind("title")} placeholder="Title (required)" maxLength={100} />
        <label className="sr" htmlFor="detail">Details, date or location</label><input {...bind("detail")} placeholder="Details / date / location" maxLength={1000} />
      </div>
      <Status type="error" text={error} />
      <div className="formrow">
        <button className="primary" disabled={saving}>{saving ? "Saving…" : initial ? "Save changes" : "+ Add entry"}</button>
        <button type="button" className="secondary" onClick={() => { setF(blank); setError(""); onCancel(); }}>{initial ? "Cancel" : "Clear"}</button>
      </div>
    </form>
  );
}
