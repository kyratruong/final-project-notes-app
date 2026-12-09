import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotes } from "../context/NotesContext";

export default function useQuoteNote() {
  const { createNote } = useNotes();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function addQuoteNote() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const data = await res.json();
      if (typeof data.quote !== "string" || typeof data.author !== "string") {
        throw new Error("Unexpected response");
      }
      const id = createNote({ title: data.author, content: data.quote });
      navigate(`/notes/${id}`);
    } catch {
      setError("Couldn't get a quote. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return { addQuoteNote, loading, error };
}
