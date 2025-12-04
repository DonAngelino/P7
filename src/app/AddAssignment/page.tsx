"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAssignments } from "../context/AssignmentContext";
import Link from "next/link";

export default function AddAssignment() {
  const router = useRouter();
  const { addAssignment } = useAssignments();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [due, setDue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !due.trim()) return;

    addAssignment({
      title,
      description,
      due: `Due: ${due}`,
    });

    router.push("/assignment"); // go back to assignment page
  };

  return (
    <div className="min-h-screen text-white bg-[url('/bg.jpg')] bg-cover bg-center relative">

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-purple-700/60 to-pink-600/50"></div>

      <div className="relative max-w-2xl mx-auto px-6 py-10">

        {/* Back Button */}
        <Link
          href="/assignment"
          className="inline-flex items-center gap-2 px-4 py-2 mb-8
          bg-white/10 border border-white/20 rounded-lg 
          backdrop-blur-md hover:bg-white/20 transition"
        >
          ← Back
        </Link>

        <h1 className="text-4xl font-bold mb-6 text-center tracking-wide">
          Add New Assignment
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white/10 border border-white/20 backdrop-blur-lg p-8 rounded-xl shadow-xl"
        >
          {/* Title */}
          <label className="block mb-4">
            <span className="text-lg font-semibold">Assignment Title</span>
            <input
              type="text"
              className="mt-2 w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30
              focus:outline-none focus:ring-2 focus:ring-purple-300 backdrop-blur-md"
              placeholder="Enter title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          {/* Description */}
          <label className="block mb-4">
            <span className="text-lg font-semibold">Description</span>
            <textarea
              className="mt-2 w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30
              focus:outline-none focus:ring-2 focus:ring-purple-300 backdrop-blur-md"
              placeholder="Enter description..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          {/* Due Date */}
          <label className="block mb-6">
            <span className="text-lg font-semibold">Due Date</span>
            <input
              type="date"
              className="mt-2 w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30
              focus:outline-none focus:ring-2 focus:ring-purple-300 backdrop-blur-md"
              value={due}
              onChange={(e) => setDue(e.target.value)}
            />
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 text-lg font-bold tracking-wide 
            bg-gradient-to-r from-purple-600 to-pink-500 
            rounded-lg shadow-lg hover:opacity-90 transition"
          >
            Add Assignment
          </button>
        </form>
      </div>
    </div>
  );
}
