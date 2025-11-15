'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement authentication logic
    console.log('Login attempt:', formData);
    router.push('/chat');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg to-bg-dark">
      <div className="max-w-md w-full space-y-8 p-8 bg-bg-light rounded-lg shadow-lg border border-border">
        <div>
          <h2 className="text-3xl font-bold text-center text-text">Sign in</h2>
          <p className="mt-2 text-center text-text-muted">
            Or{' '}
            <Link href="/signup" className="text-accent hover:text-accent-hover font-medium">
              create a new account
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-1 block w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-bg text-text"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="mt-1 block w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-bg text-text"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-bg-light text-text rounded-md hover:bg-bg focus:outline-none focus:ring-2 focus:ring-ring transition-colors border border-border"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}

