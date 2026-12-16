export default function Status({ type, text }: { type: "loading" | "error" | "success" | "empty"; text: string }) {
  if (!text) return null;
  return <p className={`status ${type}`} role={type === "error" ? "alert" : "status"}>{text}</p>;
}
