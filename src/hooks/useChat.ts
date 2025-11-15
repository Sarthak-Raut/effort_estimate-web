'use client';

import { useState } from 'react';
import { sendChatMessage } from '@/lib/api/chat';

export function useChat() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const sendMessage = async (message: string, conversationId?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await sendChatMessage(message, conversationId);
      return response;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sendMessage,
    isLoading,
    error,
  };
}

