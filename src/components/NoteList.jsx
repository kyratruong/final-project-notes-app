import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useNotes } from "../context/NotesContext";
import useQuoteNote from "../hooks/useQuoteNote";
import { makePreview } from "../utils/notes";

// Component for displaying the list of notes
// The component allows the user to search, create, and view notes.
export default function NoteList() {
  const { notes, createNote } = useNotes();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const { addQuoteNote, loading, error } = useQuoteNote();

  // Search 
  // A filter is utilized to sort out the notes based on the search query.
  const q = query.trim().toLowerCase();
  const visible = notes
    .filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    )
    .sort((a, b) => b.updatedAt - a.updatedAt); 

// Create a new note and navigate to its editor
  function handleNew() {
    const id = createNote();
    navigate(`/notes/${id}`);
  }

  // The interface for the note list, including search, create, and view options.
  return (
    <nav className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-2 border-b border-gray-200 p-3 dark:border-gray-800">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="text-lg font-bold">Notes</NavLink>
          <NavLink
            to="/settings"
            className="text-sm text-gray-600 underline hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            Settings
          </NavLink>
        </div>

        <div className="flex gap-2">
          {/* // Buttons for creating a new note and adding a note from a quote */}
          <button
            onClick={handleNew}
            className="flex-1 rounded bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            + New note
          </button>
          <button
            onClick={addQuoteNote}
            disabled={loading}
            className="flex flex-1 items-center justify-center gap-2 rounded border border-blue-600 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-60 dark:text-blue-300 dark:hover:bg-blue-950"
          >
          
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Loading…
              </>
            ) : (
              "New note from quote"
            )}
          </button>
        </div>
{/* // Error message for the note list */}
        {error && (
          <p role="alert" className="rounded bg-red-100 p-2 text-sm text-red-800 dark:bg-red-950 dark:text-red-200">
            {error}
          </p>
        )}
{/* // Search input for the note list */}
        <input
          type="search"
          aria-label="Search notes"
          placeholder="Search notes…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800"
        />
      </div>
{/* // Container for the list of notes */}
      <div className="flex-1 overflow-y-auto">
        {notes.length === 0 && (
          <p className="p-4 text-sm text-gray-500 dark:text-gray-400">
            No notes yet. Create your first one!
          </p>
        )}
        {notes.length > 0 && visible.length === 0 && (
          <p className="p-4 text-sm text-gray-500 dark:text-gray-400">
            No notes match your search.
          </p>
        )}

        {/* // Render the list of visible notes */}

        {visible.map((note) => (
          <NavLink
            key={note.id}
            to={`/notes/${note.id}`}
            className={({ isActive }) =>
              "block border-b border-l-4 border-gray-200 p-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 " +
              (isActive
                ? "border-l-blue-600 bg-blue-100 dark:bg-blue-950"
                : "border-l-transparent")
            }
          >
            <div className="truncate font-semibold">
              {note.title || "Untitled"}
            </div>
            <div className="truncate text-sm text-gray-500 dark:text-gray-400">
              {makePreview(note.content)}
            </div>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}