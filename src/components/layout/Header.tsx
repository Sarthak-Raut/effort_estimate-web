import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { User } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-bg-dark border-b border-border/50 backdrop-blur-sm">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-text hover:opacity-80 transition-opacity">
            <span className="text-lg font-semibold">Effort Estimate</span>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-text-muted hover:text-text transition-colors text-sm font-medium">
              Home
            </Link>
            <Link href="/chat" className="text-text-muted hover:text-text transition-colors text-sm font-medium">
              Chat
            </Link>
            <Link href="/settings" className="text-text-muted hover:text-text transition-colors text-sm font-medium">
              Settings
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            
            <Link 
              href="/login" 
              className="flex items-center gap-2 text-text-muted hover:text-text transition-colors"
            >
              <User className="w-5 h-5" />
              <span className="text-sm font-medium">Sign In</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

