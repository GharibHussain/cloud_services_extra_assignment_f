import { useEffect, useState } from "react";

const API = "http://localhost:4000";

function App() {
  const [messages, setMessages] = useState([]);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");

  async function loadMessages() {
    const res = await fetch(`${API}/api/messages`);
    const data = await res.json();
    setMessages(data);
  }

  async function sendMessage(e) {
    e.preventDefault();
    if (!text.trim()) return;

    await fetch(`${API}/api/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        author: author || "Anonymous",
        text
      })
    });

    setText("");
    loadMessages();
  }

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Firebase Chat App by Garib Hussain Amiri</h1>

      <input
        placeholder="Your name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        style={{ padding: "0.5rem", width: "100%", marginBottom: "1rem" }}
      />

      <div
        style={{
          border: "1px solid #ccc",
          padding: "1rem",
          height: 400,
          overflowY: "auto",
          marginBottom: "1rem"
        }}
      >
        {messages.map((msg) => (
          <div key={msg.id} style={{ marginBottom: "0.5rem" }}>
            <strong>{msg.author}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} style={{ display: "flex", gap: "0.5rem" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <button style={{ padding: "0.5rem 1rem" }}>Send</button>
      </form>
    </div>
  );
}

export default App;