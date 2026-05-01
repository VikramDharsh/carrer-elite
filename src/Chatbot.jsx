import React, { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false); // Closed by default
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi there! 👋 Welcome to Career Elite Academy. How can I help you accelerate your career?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleOptionClick = (option) => {
    setMessages(prev => [...prev, { sender: 'user', text: option.label }]);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: option.response, isHtml: option.isHtml }]);
    }, 600);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text: inputValue }]);
    setInputValue('');

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: "Thanks for reaching out! Our counselors will get back to you shortly. For immediate assistance, feel free to use WhatsApp or call us directly.", isHtml: false }]);
    }, 1000);
  };

  const options = [
    {
      label: '🎓 Which course is best for me?',
      response: 'It depends on your interests! We recommend Java or Python for Backend, React for UI, and Cyber Security for infrastructure. You can book a free counseling session to decide.',
      isHtml: false
    },
    {
      label: '🚀 Tell me about Placements',
      response: 'We offer 100% placement assistance. This includes resume building, mock HR interviews, technical mock tests, and direct referrals to our top hiring partners.',
      isHtml: false
    },
    {
      label: '💬 Talk to a Human',
      response: '<div style="display:flex; gap:10px; margin-top:5px;"><a href="tel:6366764530" class="btn btn-outline" style="padding:8px 12px; font-size:12px; border-color:white; color:white;">Call Us</a> <a href="https://wa.me/916366764530" target="_blank" class="btn btn-primary" style="padding:8px 12px; font-size:12px;">WhatsApp Us</a></div>',
      isHtml: true
    }
  ];

  return (
    <div className="chatbot-wrapper">
      {isOpen && (
        <div className="chatbot-window glass-panel" style={{height: '500px', display: 'flex', flexDirection: 'column'}}>
          <div className="chatbot-header">
            <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
              <span style={{fontSize: '1.5rem', background: '#fff', borderRadius: '50%', padding: '2px'}}>👩‍💼</span>
              <h4>Priya - Support</h4>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>✖</button>
          </div>
          <div className="chatbot-messages" style={{flex: 1, overflowY: 'auto', padding: '15px'}}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{display:'flex', justifyContent: msg.sender==='bot'?'flex-start':'flex-end', marginBottom:'10px'}}>
                <div className={`chat-msg ${msg.sender === 'bot' ? 'chat-msg-bot' : 'chat-msg-user'}`} style={{padding:'10px 14px', borderRadius:'15px', maxWidth:'85%', fontSize:'0.9rem', lineHeight:'1.4'}}>
                  {msg.isHtml ? <div dangerouslySetInnerHTML={{ __html: msg.text }} /> : <div style={{whiteSpace: 'pre-line'}}>{msg.text}</div>}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="chatbot-options" style={{padding:'10px 15px', borderTop:'1px solid var(--glass-border)', display:'flex', flexDirection:'column', gap:'8px', background: 'rgba(0,0,0,0.2)'}}>
            {options.map((opt, idx) => (
              <button key={idx} className="chat-option-btn" onClick={() => handleOptionClick(opt)} style={{fontSize:'0.85rem', padding:'6px 12px'}}>
                {opt.label}
              </button>
            ))}
          </div>
          <form onSubmit={handleSendMessage} style={{display: 'flex', borderTop: '1px solid rgba(255,255,255,0.1)'}}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              style={{flex: 1, padding: '12px 15px', background: 'transparent', border: 'none', color: '#fff', outline: 'none'}}
            />
            <button type="submit" style={{padding: '0 20px', background: 'transparent', border: 'none', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 'bold'}}>
              Send
            </button>
          </form>
        </div>
      )}
      {!isOpen && (
        <button className="chatbot-toggle-btn btn-primary" onClick={() => setIsOpen(true)} style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}}>
          <span style={{fontSize: '1.3rem'}}>💬</span> Need Help?
        </button>
      )}
    </div>
  );
};

export default Chatbot;
