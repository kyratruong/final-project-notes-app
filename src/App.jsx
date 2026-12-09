import { Route, Routes, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import EmptyState from "./pages/EmptyState";
import NoteEditor from "./components/NoteEditor";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";
import "./App.css";

// The main application component for the notes app.

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<EmptyState />} />
        <Route path="notes" element={<Navigate to="/" replace />} />
        <Route path="notes/:noteId" element={<NoteEditor />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
