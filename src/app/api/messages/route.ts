import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const conversationId = searchParams.get('conversationId');

    if (!conversationId) {
      return NextResponse.json(
        { error: 'conversationId is required' },
        { status: 400 }
      );
    }

    // TODO: Fetch actual messages from your backend
    const mockMessages = [
      {
        id: '1',
        content: 'Hello!',
        sender: 'user',
        timestamp: new Date().toISOString(),
      },
      {
        id: '2',
        content: 'Hi! How can I help you?',
        sender: 'assistant',
        timestamp: new Date().toISOString(),
      },
    ];

    return NextResponse.json({ messages: mockMessages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

