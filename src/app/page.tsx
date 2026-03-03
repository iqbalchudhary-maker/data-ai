"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<{ role: string; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setChat((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      const aiMessage = { role: "ai", text: data.text || "No response" };
      setChat((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error:", error);
      setChat((prev) => [...prev, { role: "ai", text: "Error: Connection failed!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-4 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-gray-800 rounded-xl shadow-2xl flex flex-col h-[80vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-blue-400">Bhatti-Data-AI 🦾</h1>
          <p className="text-xs text-gray-400">Powered by Gemini 2.5 Flash & Neon DB</p>
        </div>

        {/* Chat Box */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  msg.role === "user" ? "bg-blue-600" : "bg-gray-700"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && <div className="text-gray-500 text-sm animate-pulse">Please wiat for reply...</div>}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-700 flex gap-2">
          <input
            type="text"
            className="flex-1 bg-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Kuch bhi pochen..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg font-bold transition"
            disabled={loading}
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}