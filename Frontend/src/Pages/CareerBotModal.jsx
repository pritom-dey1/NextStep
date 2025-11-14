// CareerBotModal.jsx
import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function CareerBotModal({ onClose }) {
  const [query, setQuery] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleAsk = async () => {
    if (!query.trim()) return;

    setChatHistory(prev => [...prev, { sender: "user", text: query }]);
    const currentQuery = query;
    setQuery("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/careerbot/query/", { query: currentQuery });
      setChatHistory(prev => [...prev, { sender: "bot", text: res.data.answer }]);
    } catch (err) {
      setChatHistory(prev => [...prev, { sender: "bot", text: "❌ Failed to get response" }]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md h-[80vh] flex flex-col shadow-lg relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 font-bold text-gray-500 hover:text-gray-800 z-50"
        >
          X
        </button>

        {/* Header */}
        <h2 className="text-xl font-bold p-4 border-b text-center">CareerBot Assistant</h2>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-3">
          {chatHistory.length === 0 && (
            <p className="text-gray-400 text-sm text-center">Ask anything about your career...</p>
          )}

          {chatHistory.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`rounded-lg p-3 max-w-[70%] break-words ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t flex gap-2 items-center">
          <textarea
            className="flex-1 border rounded-lg p-2 resize-none h-12 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Type your message..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button
            onClick={handleAsk}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
