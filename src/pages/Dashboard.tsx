import { Link } from "react-router-dom";
import { useCollection } from "../hooks/useCollection";
import StatCard from "../components/StatCard";
import Panel from "../components/Panel";
import EntryItem from "../components/EntryItem";
import Status from "../components/Status";
export default function Dashboard({ uid }: { uid: string }) {
  const ann = useCollection("announcements"), events = useCollection("events");
  const groups = useCollection("groups"), tasks = useCollection("tasks", uid);
  const all = [ann, events, groups, tasks];
  const loading = all.some((c) => c.loading), error = all.find((c) => c.error)?.error ?? "";
  const latest = [...ann.data.map((e) => ({ e, label: "Announcement" })), ...events.data.map((e) => ({ e, label: "Event" }))]
    .sort((a, b) => b.e.createdAt - a.e.createdAt).slice(0, 5);
  const count = (c: { loading: boolean; error: string; data: unknown[] }) => (c.loading || c.error ? "—" : String(c.data.length));
  return (
    <>
      <h1>Good day, Student!</h1><p className="subtitle">Your campus life, organized in one place.</p>
      <Status type="error" text={error} />
      <div className="stats">
        <StatCard to="/announcements" label="Announcements" value={count(ann)} note="Campus updates" />
        <StatCard to="/events" label="Upcoming events" value={count(events)} note="Campus activities" />
        <StatCard to="/study-groups" label="Study groups" value={count(groups)} note="Available groups" />
        <StatCard to="/tasks" label="Pending tasks" value={count(tasks)} note="Things to remember" />
      </div>
      <div className="dashboard-grid">
        <Panel title="Latest campus updates">
          <Status type="loading" text={loading ? "Loading…" : ""} />
          {!loading && !error && !latest.length && <Status type="empty" text="Updates will appear here once posted." />}
          <ul>{latest.map(({ e, label }) => <EntryItem key={e.id} entry={e} label={label} />)}</ul>
        </Panel>
        <Panel title="Quick actions">
          <div className="quick">
            <Link className="secondary" to="/lost-found">+ Report an item</Link>
            <Link className="secondary" to="/study-groups">+ Find a study group</Link>
            <Link className="secondary" to="/tasks">+ Add a task</Link>
            <Link className="secondary" to="/events">+ Explore events</Link>
          </div>
        </Panel>
      </div>
    </>
  );
}
