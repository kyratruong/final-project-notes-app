import { useParams, useNavigate, Link } from "react-router-dom";
import { useNotes } from "../context/NotesContext";

// Component for editing a single note
// The component allows the user to edit the title and content of a note, and provides a delete button.
// This is the content that you see on the web. 
// The component uses the NotesContext to access the notes and provides functions to update and delete a note.

// NoteEditor 
export default function NoteEditor() {
  const { noteId } = useParams();
  const { notes, updateNote, deleteNote } = useNotes();
  const navigate = useNavigate();          // hooks go BEFORE any early return

  const note = notes.find((n) => n.id === noteId);

  // If the note is not found, display a message and a link to go back to the notes list
  if (!note) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <h1 className="mb-2 text-xl font-bold">Note not found</h1>
        <p className="mb-4 text-gray-500 dark:text-gray-400">
          It may have been deleted, or the link is wrong.
        </p>
        <Link
          to="/"
          className="text-blue-600 underline hover:text-blue-800 dark:text-blue-400"
        >
          Back to notes
        </Link>
      </div>
    );
  }

  // This function handles the deletion of the note after confirming with the user
  function handleDelete() {
    if (!window.confirm("Delete this note?")) return;
    deleteNote(note.id);
    navigate("/", { replace: true });
  }

  // Render the note editor UI
  // This is the interface when editing the notes
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Last edited {new Date(note.updatedAt).toLocaleString()}
        </p>
         {/* Delete button for the note */}
        <button
          onClick={handleDelete}
          className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          Delete
        </button>
      </div>
{/* // Text input for the note title */}
      <input
        className="border-b border-gray-300 bg-transparent p-2 text-2xl font-bold outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-gray-700"
        placeholder="Title"
        value={note.title}
        onChange={(e) => updateNote(note.id, { title: e.target.value })}
      />
      content
      {/* Textarea for the note content */}
      <textarea
        className="min-h-[50vh] rounded border border-gray-300 bg-transparent p-3 leading-relaxed outline-none placeholder:text-gray-400 focus:border-blue-500 dark:border-gray-700"
        placeholder="Start writing..."
        value={note.content}
        onChange={(e) => updateNote(note.id, { content: e.target.value })}
      />
    </div>
  );
}