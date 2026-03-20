import { useState } from "react";
import axios from "axios";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!msg.trim()) return;

    const userMsg = { type: "user", text: msg };
    setChat((prev) => [...prev, userMsg]);

    try {
      const res = await axios.post("http://localhost:5000/api/ai", {
        message: msg,
      });

      const botMsg = { type: "bot", text: res.data.reply };

      setChat((prev) => [...prev, botMsg]);
    } catch {
      setChat((prev) => [
        ...prev,
        { type: "bot", text: "❌ AI not responding" },
      ]);
    }

    setMsg("");
  };

  return (
    <>
      {/* FLOAT BUTTON */}
      <div style={chatBtn} onClick={() => setOpen(!open)}>
        🤖
      </div>

      {/* CHAT BOX */}
      {open && (
        <div style={box}>
          <div style={header}>🐾 Puddle AI</div>

          <div style={chatArea}>
            {chat.length === 0 && (
              <p style={{ textAlign: "center", color: "#999" }}>
                Ask anything about your pet 🐶
              </p>
            )}

            {chat.map((c, i) => (
              <div
                key={i}
                style={{
                  ...bubble,
                  alignSelf:
                    c.type === "user" ? "flex-end" : "flex-start",
                  background:
                    c.type === "user" ? "#0077b6" : "#eee",
                  color: c.type === "user" ? "#fff" : "#000",
                }}
              >
                {c.text}
              </div>
            ))}
          </div>

          <div style={inputArea}>
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Ask about your pet..."
              style={input}
            />

            <button onClick={sendMessage} style={sendBtn}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;

//////////////////////////////////////////////////

// 🎨 STYLES

const chatBtn = {
  position: "fixed",
  bottom: "90px",
  right: "20px",
  background: "#0077b6",
  color: "#fff",
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  fontSize: "24px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
};

const box = {
  position: "fixed",
  bottom: "160px",
  right: "20px",
  width: "320px",
  height: "420px",
  background: "#fff",
  borderRadius: "15px",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
};

const header = {
  background: "#03045e",
  color: "#fff",
  padding: "10px",
  textAlign: "center",
  fontWeight: "bold",
};

const chatArea = {
  flex: 1,
  padding: "10px",
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const bubble = {
  padding: "8px 12px",
  borderRadius: "10px",
  maxWidth: "75%",
};

const inputArea = {
  display: "flex",
  borderTop: "1px solid #ddd",
};

const input = {
  flex: 1,
  padding: "10px",
  border: "none",
  outline: "none",
};

const sendBtn = {
  background: "#0077b6",
  color: "#fff",
  border: "none",
  padding: "10px",
  cursor: "pointer",
};