import { Entry } from "../config";
interface Props { entry: Entry; label?: string; onEdit?: () => void; onDelete?: () => void; }
export default function EntryItem({ entry, label, onEdit, onDelete }: Props) {
  return (
    <li className={label ? "item" : "entry"}>
      <b>{entry.title}</b>
      <div className="meta">{label ? `${label} · ${entry.detail || entry.date}` : `${entry.detail || "No extra details"} · Added ${entry.date}`}</div>
      {(onEdit || onDelete) && (
        <div className="actions">
          {onEdit && <button className="secondary" onClick={onEdit}>Edit</button>}
          {onDelete && <button className="danger" onClick={onDelete}>Delete</button>}
        </div>
      )}
    </li>
  );
}
