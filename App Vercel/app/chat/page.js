
"use client";

import { useState } from "react";

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const send = async () => {
    const userMsg = { role: "user", content: input };
    const newMessages = [...messages, userMsg];

    setMessages(newMessages);
    setInput("");

    const res = await fetch("/api/ai", {
      method: "POST",
      body: JSON.stringify({ messages: newMessages })
    });

    const data = await res.json();

    setMessages([...newMessages, { role: "ai", content: data.reply }]);
  };

  return (
    <div style={{padding:30}}>
      <h1>Study Chat</h1>

      <div style={{height:400, overflow:"auto", border:"1px solid #444", padding:10}}>
        {messages.map((m,i)=>(
          <div key={i}><b>{m.role}:</b> {m.content}</div>
        ))}
      </div>

      <input value={input} onChange={e=>setInput(e.target.value)} />
      <button onClick={send}>Send</button>

      <div style={{marginTop:20, border:"1px solid gray", padding:10}}>
        📢 Ad Slot (Auto Monetization Area)
      </div>
    </div>
  );
}
