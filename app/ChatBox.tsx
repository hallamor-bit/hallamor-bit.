"use client";
import React, { useState, useEffect, useRef } from 'react';

const HARDCODED_QA = [
  { question: "What services do you offer?", answer: "I specialize in Next.js development, UI/UX design, and AI integrations!" },
  { question: "Are you available for hire?", answer: "Yes! I'm currently open to freelance projects and full-time opportunities." },
  { question: "How can I contact you?", answer: "You can reach me via email at hallamor@kean.edu." },

  { question: "What school does Ryan attend?", answer: "Ryan attends Kean University." },
  { question: "What is Ryan studying?", answer: "Ryan is studying Computer Science with a focus on Information Systems." },
  { question: "When does Ryan graduate?", answer: "Ryan is expected to graduate in 2026." },
  { question: "What courses has Ryan taken?", answer: "Ryan has taken courses such as Operating Systems (CPS-3250), Database Management (CPS-3740), and Web Server Programming (CPS-3500)." },
  { question: "What technical skills does Ryan have?", answer: "Ryan's technical skills include JavaScript, TypeScript, React, Next.js, Bootstrap, Node.js, Git, GitHub, and Unity 2D development." },
  { question: "Does Ryan know React or Next.js?", answer: "Yes, Ryan has experience building applications using React and Next.js." },
  { question: "Does Ryan use GitHub?", answer: "Yes, Ryan uses Git and GitHub for version control and project management." }
];
export default function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [messages, setMessages] = useState([{ role: 'bot', content: 'Hi! How can I help you today?' }]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    
    // Simple logic: if it matches a hardcoded question, answer it. Otherwise, give a default response.
    const match = HARDCODED_QA.find(item => text.toLowerCase().includes(item.question.toLowerCase()) || item.question.toLowerCase().includes(text.toLowerCase()));
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'bot', 
        content: match ? match.answer : "That's a great question! Please reach out to me directly for more details on that." 
      }]);
    }, 600);
    setUserInput("");
  };

  return (
    <div className="fixed-bottom p-4 d-flex flex-column align-items-end" style={{ zIndex: 1050 }}>
      {isOpen && (
        <div className="card shadow-lg mb-3" style={{ width: '350px', height: '500px', borderRadius: '15px', display: 'flex', flexDirection: 'column' }}>
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <span className="fw-bold">AI Assistant</span>
            <button className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
          </div>
          
          <div className="card-body overflow-auto d-flex flex-column gap-2" ref={scrollRef} style={{ flex: 1 }}>
            {messages.map((msg, i) => (
              <div key={i} className={`p-2 rounded-3 ${msg.role === 'user' ? 'bg-light align-self-end border text-dark' : 'bg-primary text-white align-self-start'}`} style={{ maxWidth: '80%', fontSize: '0.9rem' }}>
                {msg.content}
              </div>
            ))}
          </div>

          <div className="card-footer bg-white border-top">
            <div className="d-flex flex-wrap gap-1 mb-2">
              {HARDCODED_QA.map((item, idx) => (
                <button key={idx} className="btn btn-outline-primary btn-sm rounded-pill" style={{ fontSize: '0.7rem' }} onClick={() => handleSend(item.question)}>
                  {item.question}
                </button>
              ))}
            </div>
            <div className="input-group">
              <input 
                type="text" 
                className="form-control form-control-sm" 
                placeholder="Type a message..." 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(userInput)}
              />
              <button className="btn btn-primary btn-sm" onClick={() => handleSend(userInput)}>Send</button>
            </div>
          </div>
        </div>
      )}

      <button className="btn btn-primary rounded-circle shadow-lg d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px', fontSize: '24px' }} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '×' : '💬'}
      </button>
    </div>
  );
}