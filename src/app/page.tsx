'use client';

import Image from "next/image";
import Link from "next/link";

function HeroCards() {
  return (
    <div className="relative flex items-end gap-6 md:gap-10">

      {/* LEFT CARD */}
      <div
        className="relative w-40 h-56 md:w-52 md:h-72 rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-500/40 via-purple-500/20 to-pink-500/30 border border-indigo-300/40 backdrop-blur-md shadow-xl shadow-indigo-500/30 transition-all duration-300 animate-float"
        style={{ animationDelay: '0s' }}
      >
        <Image src="/b.png" alt="Left card image" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30" />
      </div>

      {/* CENTER BIG CARD */}
      <div
        className="relative w-48 h-72 md:w-64 md:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-500/40 via-pink-400/30 to-rose-400/40 border border-purple-300/40 backdrop-blur-md scale-110 z-10 shadow-xl shadow-purple-500/30 transition-all duration-300 animate-float"
        style={{ animationDelay: '1.3s' }}
      >
        <Image src="/a.png" alt="Center card image" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30" />
      </div>

      {/* RIGHT CARD */}
      <div
        className="relative w-40 h-56 md:w-52 md:h-72 rounded-2xl overflow-hidden bg-gradient-to-br from-pink-400/40 via-purple-400/20 to-indigo-400/30 border border-pink-300/40 backdrop-blur-md shadow-xl shadow-pink-500/30 transition-all duration-300 animate-float"
        style={{ animationDelay: '2.6s' }}
      >
        <Image src="/c.png" alt="Right card image" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30" />
      </div>

    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-white bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat relative">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-800/70 to-pink-700/60"></div>

      <div className="relative z-10">

        {/* HEADER */}
        <header className="flex justify-between items-center px-8 py-6 animate-slideDown">
          <h1 className="text-2xl font-extrabold tracking-tight">TASKORA</h1>

          <div className="space-x-4">
            <Link href="/login">
              <button className="px-5 py-2 border border-white rounded-md text-white hover:bg-white hover:text-indigo-700 transition duration-200">
                Login
              </button>
            </Link>

            <Link href="/register">
              <button className="px-5 py-2 bg-white text-indigo-700 rounded-md font-semibold hover:bg-gray-200 transition duration-200">
                Register
              </button>
            </Link>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-24 mt-20 md:mt-28 md:gap-x-20 animate-slideUp">
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
              Master your focus <br /> and Deadline
            </h2>

            <p className="text-lg md:text-xl text-indigo-100 max-w-lg mb-8">
              The ultimate platform to manage assignments, track study time, organize notes, and boost academic productivity — all designed for the modern student.
                       
            </p>

            <Link href="/register">
              <button className="px-8 py-3 bg-white text-indigo-700 text-lg rounded-lg font-semibold shadow-lg hover:shadow-2xl hover:scale-105 hover:bg-indigo-50 transition duration-300">
                Get Started Free
              </button>
            </Link>
          </div>

          <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center items-center">
            <HeroCards />
          </div>
        </section>

      </div>
    </div>
  );
}
 