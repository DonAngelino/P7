"use client";

import Link from "next/link";
import Image from "next/image";
import { useAssignments } from "../context/AssignmentContext";
import { useState, useEffect } from "react";

type Note = {
  id: number;
  title: string;
  content: string;
  date: string;
};

export default function DashboardHome() {
  const { pendingCount } = useAssignments();
  const [recentNotes, setRecentNotes] = useState<Note[]>([]);
  const [openNote, setOpenNote] = useState<Note | null>(null);

  // Load last 3 notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      const notes: Note[] = JSON.parse(savedNotes);
      // Show last 3
      const lastThree = notes.slice(0, 3);
      setRecentNotes(lastThree);
    }
  }, []);

  return (
    <div className="flex h-screen text-white bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat relative">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-800/70 to-pink-700/60"></div>
      <div className="relative flex w-full">

        {/* Sidebar */}
        <aside className="w-64 bg-white/10 backdrop-blur-xl border-r border-white/20 p-6 flex flex-col gap-6">
          <h1 className="text-2xl font-extrabold tracking-wide">TASKORA</h1>
          <nav className="flex flex-col gap-4">
            <SidebarButton label="Assignments" href="/assignment" />
            <SidebarButton label="Notes" href="/Notes" />
            <SidebarButton label="Quiz practice" href="/quiz" />
            <SidebarButton label="Profile" href="/profile" />
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-10 overflow-y-auto">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-extrabold">HELLO <span className="text-purple-500">Student!</span></h2>
            <button onClick={() => (window.location.href = "/")} className="px-5 py-2 bg-white/20 border border-white/30 rounded-lg font-semibold backdrop-blur-lg hover:bg-white/30 transition">Logout</button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card title="Pending Assignment" value={pendingCount.toString()} />
            <Card title="Study Time" value="1h 30m logged" />
            <Card title="Deadlines" value="3 this week" />
          </div>

          {/* Mid Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <LargeCard title="Assignments" image="/a.png" href="/assignment" />
            <LargeCard title="Quiz Practice" image="/c.png" href="/quiz" />
          </div>

          {/* Recent Notes */}
          <h3 className="text-xl font-semibold mb-4">Recent Notes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentNotes.map((note) => (
              <NoteCard key={note.id} note={note} onClick={() => setOpenNote(note)} />
            ))}
          </div>
        </main>
      </div>

      {/* Modal */}
      {openNote && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white/10 backdrop-blur-xl rounded-xl p-8 w-11/12 md:w-2/3 lg:w-1/2 relative text-white">
            <h2 className="text-2xl font-bold mb-4">{openNote.title}</h2>
            <p className="mb-6 whitespace-pre-wrap">{openNote.content}</p>
            <p className="text-sm text-purple-300 mb-6">{openNote.date}</p>
            <div className="flex justify-end gap-4">
              <button onClick={() => setOpenNote(null)} className="px-4 py-2 bg-red-600/60 hover:bg-red-700/80 rounded-lg transition">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* Components (SidebarButton, Card, LargeCard, NoteCard) */
function SidebarButton({ label, href }: { label: string; href: string }) {
  return <Link href={href}><div className="text-left px-4 py-2 rounded-lg hover:bg-white/20 transition cursor-pointer">{label}</div></Link>;
}
function Card({ title, value }: { title: string; value: string }) {
  return <div className="bg-white/15 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg"><h4 className="text-lg font-semibold">{title}</h4><p className="text-2xl font-bold mt-2">{value}</p></div>;
}
function LargeCard({ title, image, href }: { title: string; image: string; href: string }) {
  return (
    <Link href={href} className="group">
      <div className="relative bg-white/15 backdrop-blur-xl h-64 p-6 rounded-xl border border-white/20 shadow-lg overflow-hidden cursor-pointer transition-transform transform hover:scale-105 hover:shadow-2xl hover:bg-white/20">
        <Image src={image} alt={title} fill className="object-contain opacity-40 scale-110 transition duration-300" unoptimized />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h4 className="text-4xl font-extrabold uppercase tracking-widest text-white drop-shadow-lg text-center opacity-60">{title}</h4>
        </div>
      </div>
    </Link>
  );
}
function NoteCard({ note, onClick }: { note: Note; onClick: () => void }) {
  return (
    <div onClick={onClick} className="bg-white/15 backdrop-blur-xl p-4 h-32 rounded-xl border border-white/20 shadow-lg cursor-pointer hover:bg-white/20 transition flex flex-col justify-between">
      <h5 className="font-medium">{note.title}</h5>
      <p className="mt-2 text-white/80 text-sm">Click to open…</p>
    </div>
  );
}
