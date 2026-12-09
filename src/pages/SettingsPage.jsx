import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useNotes } from "../context/NotesContext";


// The Settings page allows the user to change the theme and delete all notes.


export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { notes, deleteAllNotes } = useNotes();
  const [message, setMessage] = useState("");

  // Delete all notes 
  function handleDeleteAll() {
    // This is a confirmation before deleting all notes.
    if (!window.confirm("Delete ALL notes? This cannot be undone.")) return;
    deleteAllNotes();

    setMessage("All notes deleted.");
  }

  const choice = (value, label) => (
    // Render a theme choice button
    <button
      onClick={() => setTheme(value)}
      aria-pressed={theme === value}
      className={
        "rounded border px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 " +
        (theme === value
          ? "border-blue-600 bg-blue-600 text-white"
          : "border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800")
      }
    >
      {label}
    </button>
  );

  // Interface for the settings page
  return (
    <div className="mx-auto max-w-xl space-y-8">
      <h1 className="text-2xl font-bold">Settings</h1>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Theme</h2>
        <div className="flex gap-2">
          {choice("light", "Light")}
          {choice("dark", "Dark")}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Danger zone</h2>
        {/* // Button to delete all notes */}
        <button
          onClick={handleDeleteAll}
          disabled={notes.length === 0}
          className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Delete all notes
        </button>
        {message && (
          <p className="text-sm text-green-700 dark:text-green-400">{message}</p>
        )}
      </section>
    </div>
  );
}