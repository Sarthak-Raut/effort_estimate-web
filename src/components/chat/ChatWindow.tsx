import React from 'react';

interface ChatWindowProps {
  className?: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ className }) => {
  return (
    <div className={`flex flex-col h-full ${className || ''}`}>
      {/* Chat window content will go here */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Messages will be rendered here */}
      </div>
    </div>
  );
};

