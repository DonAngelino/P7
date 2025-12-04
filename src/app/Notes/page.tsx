"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

type Note = {
  id: number;
  title: string;
  content: string;
  date: string;
  favorite: boolean;
};

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [mounted, setMounted] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [openNote, setOpenNote] = useState<Note | null>(null);

  // Load notes from localStorage
  useEffect(() => {
    setMounted(true);

    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      const defaultNotes: Note[] = [
        { id: 1, title: "Information Management", content: "Summary about data lifecycle and metadata.", date: "03/14/2025", favorite: false },
        { id: 2, title: "Human Computer Interaction", content: "Design UI layout for a profile page.", date: "03/18/2025", favorite: false },
        { id: 3, title: "Computer Programming", content: "Solve 10 loop-based problems using Java.", date: "03/20/2025", favorite: false },
      ];
      setNotes(defaultNotes);
      localStorage.setItem("notes", JSON.stringify(defaultNotes));
    }
  }, []);

  // Persist notes to localStorage
  useEffect(() => {
    if (mounted) localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes, mounted]);

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    const newNote: Note = {
      id: Date.now(),
      title: newTitle,
      content: newContent,
      date: new Date().toLocaleDateString(),
      favorite: false,
    };

    setNotes((prev) => [newNote, ...prev]);
    setNewTitle("");
    setNewContent("");
  };

  const removeNote = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    if (openNote?.id === id) setOpenNote(null);
  };

  const toggleFavorite = (id: number) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, favorite: !note.favorite } : note
      )
    );
  };

  const openNoteModal = (note: Note) => {
    setOpenNote(note);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen text-white bg-[url('/bg.jpg')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-800/70 to-pink-700/60"></div>
      <div className="relative p-10">

        {/* Top Bar */}
        <div className="flex justify-between items-center mb-10 w-full">
          <Link href="/dashboard" className="px-5 py-2 rounded-lg bg-blue-900/70 backdrop-blur-md shadow-lg border border-white/10 hover:scale-105 transition">
            ← Back
          </Link>
          <h1 className="text-4xl font-extrabold tracking-wide text-center">Notes</h1>
          <div></div>
        </div>

        {/* Add Note Form */}
        <form onSubmit={addNote} className="mb-8 p-6 bg-white/10 border border-white/20 backdrop-blur-xl rounded-xl shadow-lg flex flex-col gap-4">
          <input
            type="text"
            placeholder="Note Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <textarea
            placeholder="Write your note content here..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400"
            rows={4}
            required
          ></textarea>
          <button type="submit" className="px-4 py-2 bg-purple-600/80 hover:bg-purple-700 rounded-lg font-semibold transition">
            Add Note
          </button>
        </form>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <div key={note.id} className="p-6 rounded-xl border bg-white/10 border-white/20 backdrop-blur-xl shadow-lg flex flex-col justify-between cursor-default transition-all duration-300">
              <div>
                <h3 className="text-xl font-bold mb-2">{note.title}</h3>
                <p className="text-white/80 text-sm mb-4 line-clamp-3">{note.content}</p>
              </div>
              <div className="flex justify-between items-center mt-4">
                <p className="text-purple-200 text-xs">{note.date}</p>
                <div className="flex gap-2 items-center">
                  <button onClick={() => toggleFavorite(note.id)} className={`text-xl transition ${note.favorite ? "text-yellow-400" : "text-white/50"}`} aria-label="Toggle favorite">★</button>
                  <button onClick={() => removeNote(note.id)} className="text-xl hover:scale-110 transition" aria-label="Remove note">🗑️</button>
                  <button onClick={() => openNoteModal(note)} className="px-3 py-1 bg-blue-600/50 hover:bg-blue-700/70 rounded-lg text-sm transition">Open</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {openNote && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 w-11/12 md:w-2/3 lg:w-1/2 relative text-white">
            <h2 className="text-2xl font-bold mb-4">{openNote.title}</h2>
            <p className="mb-6 whitespace-pre-wrap">{openNote.content}</p>
            <p className="text-sm text-purple-300 mb-6">{openNote.date}</p>
            <div className="flex justify-end gap-4">
              <button onClick={() => toggleFavorite(openNote.id)} className={`text-xl transition ${openNote.favorite ? "text-yellow-400" : "text-white/50"}`}>★</button>
              <button onClick={() => removeNote(openNote.id)} className="text-xl hover:scale-110 transition">🗑️</button>
              <button onClick={() => setOpenNote(null)} className="px-4 py-2 bg-red-600/60 hover:bg-red-700/80 rounded-lg transition">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
