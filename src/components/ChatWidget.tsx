import { useState, useRef, useEffect } from 'react';
import styles from './ChatWidget.module.css';

interface Props {
  grade: number;
  lessonContext?: string;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

function ChatWidget({ grade, lessonContext }: Props) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, grade, lessonContext }),
      });
      const data = await res.json() as { reply: string };
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Sorry, I could not connect to the teacher right now.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      void sendMessage();
    }
  }

  return (
    <div className={styles.wrapper}>
      {open && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <span>Ask Your Teacher</span>
            <button className={styles.closeBtn} onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className={styles.messages}>
            {messages.length === 0 && (
              <p className={styles.empty}>Ask me anything about your lesson!</p>
            )}
            {messages.map((msg, i) => (
              <div
                key={i}
                className={msg.role === 'user' ? styles.userBubble : styles.assistantBubble}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className={styles.assistantBubble}>Thinking...</div>
            )}
            <div ref={bottomRef} />
          </div>
          <div className={styles.inputRow}>
            <input
              className={styles.input}
              type="text"
              placeholder="Type your question..."
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className={styles.sendBtn}
              disabled={loading || !input.trim()}
              onClick={() => void sendMessage()}
            >
              Send
            </button>
          </div>
        </div>
      )}
      <button className={styles.fab} onClick={() => setOpen((o) => !o)}>
        💬 Ask Teacher
      </button>
    </div>
  );
}

export default ChatWidget;
