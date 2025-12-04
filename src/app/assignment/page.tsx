"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAssignments } from "../context/AssignmentContext";
import { useEffect, useState } from "react";

export default function Assignment() {
  const { assignments, toggleComplete, removeAssignment } = useAssignments();
  const router = useRouter();

  // 🔹 Mounted flag to avoid hydration error
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // 🔹 Don't render until client-side

  return (
    <div className="min-h-screen text-white bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat relative">
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-800/70 to-pink-700/60"></div>

      <div className="relative p-10">

        {/* Top Bar */}
        <div className="flex justify-between items-center mb-10 w-full">
          <button
            onClick={() => router.push('/dashboard')}
            aria-label="Go back to home"
            className="
              px-5 py-2 
              rounded-br-3xl rounded-tl-xl rounded-tr-lg rounded-bl-lg
              bg-gradient-to-br from-blue-900/70 to-blue-700/40 
              backdrop-blur-md 
              shadow-lg
              border border-white/10
              flex items-center gap-2
              hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]
              transition-all duration-300
              text-white
            "
          >
            ← Back
          </button>

          <h1 className="text-4xl font-extrabold tracking-wide text-center">
            Assignments
          </h1>

          <Link
            href="/AddAssignment"
            className="px-5 py-2 bg-white/20 border border-white/30 rounded-lg font-semibold backdrop-blur-lg hover:bg-white/30 transition"
          >
            + Add Assignment
          </Link>
        </div>

        {/* Assignment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignments.map((a) => (
            <AssignmentCard
              key={a.id}
              id={a.id}
              title={a.title}
              description={a.description}
              due={a.due}
              completed={a.completed}
              onToggle={toggleComplete}
              onRemove={removeAssignment}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

/* Assignment Card Component */
/* Assignment Card Component */
/* Assignment Card Component */
function AssignmentCard({
  id,
  title,
  description,
  due,
  completed,
  onToggle,
  onRemove,
}: {
  id: number;
  title: string;
  description: string;
  due: string;
  completed: boolean;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}) {
  return (
    <div
      className={`p-6 rounded-xl border backdrop-blur-xl shadow-lg transition
      ${completed ? "bg-green-400/30 border-green-300/40" : "bg-white/15 border-white/20 hover:bg-white/20"}`}
    >
      {/* Title and Checkbox */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold">{title}</h3>

        {/* Toggle Complete */}
        <button
          onClick={() => onToggle(id)}
          className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition
            ${completed ? "bg-green-500 border-green-300" : "border-white/50 hover:border-purple-300"}`}
          aria-label="Toggle complete"
        >
          {completed && <span className="text-white text-sm font-bold">✓</span>}
        </button>
      </div>

      {/* Description & Due */}
      <p className="mt-2 text-white/80 text-sm">{description}</p>
      <p className="mt-4 text-sm text-purple-200">{due}</p>

      {/* Status and Trash Emoji */}
      <div className="mt-4 flex justify-between items-center">
        {/* Status Tag */}
        <span
          className={`inline-block px-3 py-1 text-sm rounded-full font-semibold
          ${completed ? "bg-green-400/40 border border-green-300/40 text-green-100" : "bg-red-400/40 border border-red-300/40 text-red-100"}`}
        >
          {completed ? "Completed" : "Pending"}
        </span>

        {/* Trash Emoji Remove Button */}
        <button
          onClick={() => onRemove(id)}
          className="text-xl hover:scale-110 transition"
          aria-label="Remove assignment"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
