import { Outlet } from "react-router-dom";
import NoteList from "../components/NoteList";

// This is the main layout for the application, containing the sidebar with the note list and the main content area for the outlet.

export default function AppLayout() {
  return (
    <div className="flex h-screen flex-col bg-white text-gray-900 md:flex-row dark:bg-gray-950 dark:text-gray-100">
      <aside className="flex max-h-[45vh] w-full flex-col border-b border-gray-200 bg-gray-50 md:max-h-none md:w-80 md:border-b-0 md:border-r dark:border-gray-800 dark:bg-gray-900">
        <NoteList />
      </aside>
      <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}