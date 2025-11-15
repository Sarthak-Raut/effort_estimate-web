import React from 'react';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

interface MessageListProps {
  messages: Message[];
  className?: string;
}

export const MessageList: React.FC<MessageListProps> = ({ messages, className }) => {
  return (
    <div className={`space-y-4 ${className || ''}`}>
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-[70%] rounded-lg p-3 ${
              message.sender === 'user'
                ? 'bg-bg-light text-text border border-border'
                : 'bg-bg-light text-text border border-border'
            }`}
          >
            {message.content}
          </div>
        </div>
      ))}
    </div>
  );
};

