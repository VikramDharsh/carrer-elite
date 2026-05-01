import React, { useState, useEffect, useRef } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi there! 👋 Welcome to Career Elite Academy. How can I help you today?' }
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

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

  const options = [
    {
      label: '📚 View Courses',
      response: 'We offer a variety of premium courses:\n• Java Full Stack with Spring Boot\n• Java with Gen AI\n• Python Full Stack / Gen AI\n• .NET Full Stack / Gen AI\n• Cyber Security\n• React JS\n• Web Development\n• Data Science',
      isHtml: false
    },
    {
      label: '🎯 Career Support',
      response: 'We provide 100% placement assistance, resume building workshops, mock interviews, and dedicated career counseling to help you land your dream job.',
      isHtml: false
    },
    {
      label: '📞 Contact Options',
      response: '<div style="display:flex; gap:10px; margin-top:5px;"><a href="tel:6366764530" class="btn btn-outline" style="padding:8px 12px; font-size:12px; border-color:white; color:white;">Call Us</a> <a href="https://wa.me/916366764530" target="_blank" class="btn btn-primary" style="padding:8px 12px; font-size:12px;">WhatsApp Us</a></div>',
      isHtml: true
    }
  ];

  return (
    <div className="chatbot-wrapper">
      {isOpen && (
        <div className="chatbot-window glass-panel" style={{height: '450px'}}>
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
          <div className="chatbot-options" style={{padding:'10px 15px', borderTop:'1px solid var(--glass-border)', display:'flex', flexDirection:'column', gap:'8px'}}>
            {options.map((opt, idx) => (
              <button key={idx} className="chat-option-btn" onClick={() => handleOptionClick(opt)} style={{fontSize:'0.9rem', padding:'8px 12px'}}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {!isOpen && (
        <button className="chatbot-toggle-btn btn-primary" onClick={() => setIsOpen(true)} style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
          <span style={{fontSize: '1.3rem'}}>👩‍💼</span> Chat with us
        </button>
      )}
    </div>
  );
};

export default Chatbot;
