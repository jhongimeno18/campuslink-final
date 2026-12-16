export interface Entry { id: string; title: string; detail: string; date: string; source: string; ownerId: string; createdAt: number; }
export type Fields = Pick<Entry, "title" | "detail" | "date" | "source">;
export interface Module { path: string; name: string; col: string; desc: string; adminOnly?: boolean; private?: boolean; }
export const MODULES: Module[] = [
  { path: "/announcements", name: "Announcements", col: "announcements", desc: "Campus updates from school offices.", adminOnly: true },
  { path: "/events", name: "Campus Events", col: "events", desc: "Activities and seminars.", adminOnly: true },
  { path: "/lost-found", name: "Lost & Found", col: "lost", desc: "Report lost and found belongings." },
  { path: "/study-groups", name: "Study Groups", col: "groups", desc: "Find classmates and study together." },
  { path: "/tasks", name: "My Tasks", col: "tasks", desc: "Your requirements and deadlines. Only you can see these.", private: true },
];
/** Local date as YYYY-MM-DD, offset by a number of days. */
export const day = (offset = 0) => {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-CA");
};
