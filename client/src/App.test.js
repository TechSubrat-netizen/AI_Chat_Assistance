import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Chat from "./Chat";

// Mock fetch for API calls
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ reply: "AI says hello!" })
  })
);

describe("Chat Component", () => {
  it("renders header", () => {
    render(<Chat />);
    expect(screen.getByText(/AI Assistant/i)).toBeInTheDocument();
  });

  it("sends a message and shows AI reply", async () => {
    render(<Chat />);
    const input = screen.getByPlaceholderText(/Type your message/i);
    const button = screen.getByText(/Send/i);

    fireEvent.change(input, { target: { value: "Hi AI" } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("AI says hello!")).toBeInTheDocument();
    });
  });
});
