"use client";

import Link from "next/link";
import Image from "next/image";
import { useAssignments } from "../context/AssignmentContext";
import { useState, useEffect } from "react";

export default function Profile() {
  const { pendingCount } = useAssignments();
  const [notesCount, setNotesCount] = useState(0);
  const [quizCount, setQuizCount] = useState(0);

  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) setNotesCount(JSON.parse(savedNotes).length);

    const savedQuizzes = localStorage.getItem("quizzes");
    if (savedQuizzes) setQuizCount(JSON.parse(savedQuizzes).length);
  }, []);

  const student = {
    name: "Don Lino",
    email: "afbarra@gbox.ncf.edu.ph",
    avatar: "/avatar.jpeg",
    cover: "/WP.jpg",
  };

  const stats = [
    { label: "Assignments", count: pendingCount, href: "/assignment" },
    { label: "Notes", count: notesCount, href: "/Notes" },
    { label: "Quizzes", count: quizCount, href: "/quiz" },
  ];

  return (
    <div className="min-h-screen bg-[url('/bg.jpg')] bg-cover bg-center relative flex flex-col items-center text-white">
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-800/70 to-pink-700/60"></div>

      {/* Back Button */}
      <Link
        href="/dashboard"
        className="absolute top-6 left-6 px-4 py-2 bg-purple-700/80 hover:bg-purple-800 text-white rounded-lg shadow-md transition z-30"
      >
        ← Back
      </Link>

      {/* Profile Header */}
      <h1 className="text-4xl font-extrabold mt-8 z-20 relative drop-shadow-lg text-center">
        Profile
      </h1>

      {/* Profile Container */}
      <div className="w-full max-w-4xl bg-gradient-to-br from-purple-800/20 via-pink-700/20 to-indigo-900/20 rounded-xl shadow-2xl overflow-hidden relative z-10 mt-6">
        {/* Cover Photo */}
        <div className="relative w-full h-52">
          <Image
            src={student.cover}
            alt="Cover Photo"
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-900/60"></div>
        </div>

        {/* Avatar and Name */}
        <div className="flex flex-col items-center -mt-16 mb-6 px-6 relative z-20">
          {/* Glowing Avatar */}
          <div className="relative w-32 h-32 rounded-full shadow-lg overflow-hidden hover:scale-105 transform transition">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-spin-slow opacity-60 blur-xl"></div>
            {/* Avatar Image */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/30">
              <Image
                src={student.avatar}
                alt="Avatar"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
          <h2 className="mt-4 text-3xl font-bold drop-shadow-lg">{student.name}</h2>
          <p className="text-white/80">{student.email}</p>
        </div>

        {/* Stats Section */}
        <div className="flex justify-between px-10 py-8 gap-6">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="flex-1 max-w-xs flex flex-col items-center p-4 rounded-xl border border-white/20 shadow-lg hover:shadow-2xl hover:scale-105 transform transition"
            >
              <p className="text-2xl font-extrabold text-purple-300">{stat.count}</p>
              <span className="text-white/70 mt-1">{stat.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Animation for spinning glow */}
      <style jsx>{`
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </div>
  );
}
