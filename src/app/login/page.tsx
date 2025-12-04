'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { saveToken } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

import { API_BASE } from '@/lib/config';

import { FormEvent } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError('');

    // Validate inputs
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Login failed');
        return;
      }

      saveToken(data.accessToken);
      router.push('/dashboard');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center">

      {/* RETURN BUTTON */}
      <button
        onClick={() => router.push('/')}
        aria-label="Go back to home"
        className="absolute top-6 left-6 z-20 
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
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-90"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="M12 5l-7 7 7 7" />
        </svg>
      </button>

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat"></div>

      {/* SAME GRADIENT OVERLAY AS LANDING PAGE */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-800/70 to-pink-700/60"></div>

      {/* LOGIN CARD WITH ANIMATION */}
      <Card
        className="animate-slideDown relative w-full max-w-lg p-10 rounded-3xl shadow-2xl 
          bg-gradient-to-br from-indigo-500/50 via-purple-500/40 to-pink-500/50 
          backdrop-blur-xl border border-white/10
          transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(255,255,255,0.2)]
        "
      >
        <CardContent className="space-y-6">
          <h1 className="text-4xl font-extrabold text-white text-center drop-shadow-lg">
            Welcome Back
          </h1>

          <form onSubmit={handleLogin} className="space-y-6">
            <Input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white/10 text-white placeholder-white/70
                focus:ring-2 focus:ring-indigo-400 border-none 
                rounded-xl p-4 text-lg backdrop-blur-md
                transition-all duration-300 hover:bg-white/20 hover:scale-[1.02]"
            />

            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/10 text-white placeholder-white/70
                focus:ring-2 focus:ring-indigo-400 border-none
                rounded-xl p-4 text-lg backdrop-blur-md
                transition-all duration-300 hover:bg-white/20 hover:scale-[1.02]"
            />

            {error && <p className="text-red-400 text-center">{error}</p>}

            <Button
              type="submit"
              className="w-full py-4 text-xl text-white bg-indigo-600 rounded-xl 
                shadow-lg hover:bg-indigo-700 hover:scale-[1.04]
                transition-all duration-300"
            >
              Login
            </Button>
          </form>

          <div className="text-center">
            <Button
              variant="link"
              className="text-white hover:text-pink-300 text-sm transition-colors"
              onClick={() => router.push('/register')}
            >
              New here? Create an account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
