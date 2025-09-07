import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Chat from './Chat';

describe('Chat Component', () => {
  beforeEach(() => {
    // Clear mock calls between tests
    jest.clearAllMocks();
  });

  it('renders the chat interface', () => {
    render(<Chat />);
    
    // Check if main elements are present
    expect(screen.getByText('AI Assistant')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Type your message...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument();
  });

  it('allows users to type and send messages', async () => {
    render(<Chat />);
    const user = userEvent.setup();
    
    // Get input field and send button
    const input = screen.getByPlaceholderText('Type your message...');
    const sendButton = screen.getByRole('button', { name: /send/i });

    // Type a message
    await user.type(input, 'Hello AI');
    expect(input).toHaveValue('Hello AI');

    // Send the message
    await user.click(sendButton);
    
    // Check if user message appears in chat
    expect(screen.getByText('Hello AI')).toBeInTheDocument();
    
    // Input should be cleared after sending
    expect(input).toHaveValue('');
  });

  it('shows message bubbles with correct alignment', () => {
    render(<Chat />);
    
    // Simulate sending a message
    const input = screen.getByPlaceholderText('Type your message...');
    fireEvent.change(input, { target: { value: 'User message' } });
    fireEvent.click(screen.getByRole('button', { name: /send/i }));

    // Check message bubble classes
    const userMessage = screen.getByText('User message').closest('.message-wrapper');
    expect(userMessage).toHaveClass('user');
  });

  it('handles empty messages', () => {
    render(<Chat />);
    
    // Try to send empty message
    const sendButton = screen.getByRole('button', { name: /send/i });
    fireEvent.click(sendButton);
    
    // No new message should appear
    const messages = screen.queryAllByRole('listitem');
    expect(messages).toHaveLength(0);
  });
});
