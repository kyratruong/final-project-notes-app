import { createContext, useState, useContext, useEffect } from "react";
import { buildNote, isValidNote } from "../utils/notes";

// All the notes management logic is handled here, including loading, creating, updating, and deleting notes. 
// How does this file work: 


// localStorage key for storing notes
const STORAGE_KEY = "notes";
export const NotesContext = createContext(null);

// Loading notes on screen from localStorage from when the user first opens the app
function loadNotes() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved.filter(isValidNote) : [];
        // shows error message when not able to load notes from localStorage
    } catch (error) {
        console.error("Unable to load notes from localStorage.", error);
        return [];
    }
}

// Provider component that manages the notes state and provides it to the context
export function NotesProvider({ children }) {
    const [notes, setNotes] = useState(loadNotes);
// 
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        } catch (error) {
            console.error("Unable to save notes to localStorage.", error);
        }
    }, [notes]);

    // Create new note
    function createNote(fields) {
        const note = buildNote(fields);
        setNotes((prev) => [note, ...prev]);
        return note.id;
    }

    // Update existing note
    function updateNote(id, changes) {
        setNotes((prev) =>
            prev.map((note) =>
                note.id === id
                    ? { ...note, ...changes, updatedAt: Date.now() }
                    : note
            )
        );
    }

    // Delete a single note
    function deleteNote(id) {
        setNotes((prev) => prev.filter((note) => note.id !== id));
    }
    // Delete all notes - can be seen in the settings tab
    function deleteAllNotes() {
        setNotes([]);
    }

    const value = {
        notes,
        createNote,
        updateNote,
        deleteNote,
        deleteAllNotes,
    };

    return (
        <NotesContext.Provider value={value}>
            {children}
        </NotesContext.Provider>
    );
}

// Custom hook to access the notes context
export function useNotes() {
    const context = useContext(NotesContext);
    if (!context) {
        throw new Error("useNotes must be used within a NotesProvider");
    }
    return context;
}