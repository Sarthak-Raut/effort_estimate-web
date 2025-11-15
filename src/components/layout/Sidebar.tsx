import React from 'react';

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  return (
    <aside className={`w-64 bg-bg-light border-r border-border ${className || ''}`}>
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4 text-text">Conversations</h2>
        {/* Conversation list will go here */}
        <div className="space-y-2">
          <button className="w-full text-left px-4 py-2 rounded-lg bg-bg-light text-text hover:bg-bg transition-colors border border-border">
            New Chat
          </button>
        </div>
      </div>
    </aside>
  );
};

