// Utility functions for handling notes.

// Build a new note object with a unique ID, title, content, and timestamp.
export function buildNote({ title = "", content = "" } = {}) {
  return {
    id: crypto.randomUUID(),
    title,
    content,
    updatedAt: Date.now(),
  };
}

export function isValidNote(n) {
  // Check if the given object is a valid note with the expected structure.
  return (
    n &&
    typeof n.id === "string" &&
    typeof n.title === "string" &&
    typeof n.content === "string" &&
    typeof n.updatedAt === "number"
  );
}

// Create a preview of the note content, Stops it if it exceeds 100 characters.
export function makePreview(content) {
  const preview = content.replace(/\s+/g, " ").trim();
  return preview.length > 100
    ? `${preview.slice(0, 100)}…`
    : preview || "No content";
}
