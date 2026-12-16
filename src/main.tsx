import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { configured } from "./firebase";
import { MODULES } from "./config";
import { useAuth } from "./hooks/useAuth";
import Layout from "./components/Layout";
import Status from "./components/Status";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import Login from "./pages/Login";
import "./styles.css";
function App() {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return <Status type="loading" text="Loading CampusLink…" />;
  if (!user) return <Login />;
  return (
    <Layout email={user.email ?? ""} isAdmin={isAdmin}>
      <Routes>
        <Route path="/" element={<Dashboard uid={user.uid} />} />
        {MODULES.map((m) => <Route key={m.path} path={m.path} element={<ModulePage key={m.col} module={m} uid={user.uid} isAdmin={isAdmin} />} />)}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
createRoot(document.getElementById("root")!).render(
  configured ? <BrowserRouter><App /></BrowserRouter> : <Status type="error" text="Firebase isn’t configured. Copy .env.example to .env, fill it in and restart." />
);
