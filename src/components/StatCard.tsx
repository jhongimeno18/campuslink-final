import { Link } from "react-router-dom";
export default function StatCard({ label, value, note, to }: { label: string; value: string; note: string; to: string }) {
  return <Link className="card" to={to}><small>{label}</small><strong>{value}</strong><small>{note}</small></Link>;
}
