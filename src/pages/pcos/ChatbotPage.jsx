import { useState, useEffect, useRef } from 'react';
import { queryChatbot, suggestedQuestions } from '../../utils/pcos/ragEngine';
import './ChatbotPage.css';

const WELCOME_MESSAGE = {
  id: 'welcome',
  sender: 'bot',
  text: `Hello, Cyster! 🌸 I'm **CysterBot** — your AI-powered health companion for PCOS and early menopause.\n\nI can answer questions about:\n• PCOS symptoms, diagnosis & treatment\n• Early menopause & premature ovarian insufficiency\n• Diet, lifestyle & fertility tips\n• Hormones, medications & more\n\nWhat would you like to know today?`,
  time: new Date(),
  confidence: 1.0,
};

function formatBotText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^• (.*)/gm, '<li>$1</li>')
    .replace(/^✅ (.*)/gm, '<li style="color:#5eead4">✅ $1</li>')
    .replace(/^❌ (.*)/gm, '<li style="color:#fb7185">❌ $1</li>')
    .replace(/\n/g, '<br/>');
}

function ChatBubble({ msg }) {
  const isBot = msg.sender === 'bot';
  const timeStr = msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`chat-bubble-wrap ${isBot ? 'bot' : 'user'}`}>
      {isBot && (
        <div className="bot-avatar">
          <span>🌸</span>
        </div>
      )}
      <div className="bubble-group">
        <div className={`chat-bubble ${isBot ? 'bot-bubble' : 'user-bubble'}`}>
          <div
            className="bubble-text"
            dangerouslySetInnerHTML={{ __html: formatBotText(msg.text) }}
          />
          {isBot && msg.sources && msg.sources.length > 0 && (
            <div className="bubble-source">
              📚 {msg.sources[0]}
            </div>
          )}
        </div>
        <div className="bubble-time">{timeStr}</div>
      </div>
      {!isBot && (
        <div className="user-avatar">
          <span>👤</span>
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="chat-bubble-wrap bot">
      <div className="bot-avatar"><span>🌸</span></div>
      <div className="chat-bubble bot-bubble typing-bubble">
        <div className="typing-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  );
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: userText,
      time: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    setShowSuggestions(false);
    inputRef.current?.focus();

    // Simulate response delay for realism
    const delay = 800 + Math.random() * 800;
    await new Promise(r => setTimeout(r, delay));

    const result = queryChatbot(userText);

    const botMsg = {
      id: Date.now() + 1,
      sender: 'bot',
      text: result.answer,
      time: new Date(),
      sources: result.sources,
      confidence: result.confidence,
    };

    setTyping(false);
    setMessages(prev => [...prev, botMsg]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setShowSuggestions(true);
  };

  return (
    <div className="chatbot-page">
      <div className="bg-orbs">
        <div className="orb orb-2" style={{ opacity: 0.1 }}></div>
      </div>

      <div className="chatbot-layout">
        {/* Sidebar */}
        <div className="chatbot-sidebar">
          <div className="sidebar-brand">
            <span className="sidebar-brand-icon">🌸</span>
            <div>
              <div className="sidebar-brand-name">CysterBot</div>
              <div className="sidebar-brand-sub">AI Health Companion</div>
            </div>
          </div>

          <div className="sidebar-status">
            <span className="status-dot"></span>
            <span className="status-text">Online • Powered by RAG</span>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-section-title">Quick Topics</div>
            <div className="quick-topics">
              {[
                { icon: '🩺', label: 'PCOS Basics', q: 'What is PCOS?' },
                { icon: '🌡️', label: 'Early Menopause', q: 'What is early menopause?' },
                { icon: '🤰', label: 'Fertility', q: 'Can I get pregnant with PCOS?' },
                { icon: '🥗', label: 'Diet & Nutrition', q: 'Best diet for PCOS?' },
                { icon: '💊', label: 'Treatments', q: 'What are the treatments for PCOS?' },
                { icon: '💜', label: 'Mental Health', q: 'Does PCOS affect mental health?' },
                { icon: '🔬', label: 'Diagnosis', q: 'How is PCOS diagnosed?' },
                { icon: '⚖️', label: 'Weight Management', q: 'Why is it hard to lose weight with PCOS?' },
              ].map((topic, i) => (
                <button
                  key={i}
                  className="quick-topic-btn"
                  onClick={() => sendMessage(topic.q)}
                  id={`topic-${i}`}
                >
                  <span>{topic.icon}</span>
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-footer">
            <button className="sidebar-clear-btn" onClick={clearChat} id="btn-clear-chat">
              🗑️ Clear Conversation
            </button>
            <p className="sidebar-disclaimer">
              CysterBot provides educational information only. Always consult a healthcare professional for medical advice.
            </p>
          </div>
        </div>

        {/* Main chat area */}
        <div className="chatbot-main">
          {/* Chat header */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-header-avatar">🌸</div>
              <div>
                <div className="chat-header-name">CysterBot</div>
                <div className="chat-header-status">
                  <span className="status-dot"></span> Online • Answers about PCOS & Menopause
                </div>
              </div>
            </div>
            <div className="chat-header-actions">
              <button className="btn-ghost" title="Clear chat" onClick={clearChat} id="btn-clear-header">
                🗑️
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages" id="chat-messages">
            {messages.map(msg => (
              <ChatBubble key={msg.id} msg={msg} />
            ))}
            {typing && <TypingIndicator />}

            {/* Suggested questions */}
            {showSuggestions && messages.length === 1 && (
              <div className="suggested-questions">
                <p className="suggestions-label">💡 Suggested questions:</p>
                <div className="suggestions-grid">
                  {suggestedQuestions.slice(0, 6).map((q, i) => (
                    <button
                      key={i}
                      className="suggestion-chip"
                      onClick={() => sendMessage(q)}
                      id={`suggestion-${i}`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="chat-input-area">
            <div className="chat-input-wrap">
              <textarea
                ref={inputRef}
                id="chat-input"
                className="chat-textarea"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about PCOS or early menopause..."
                rows={1}
                onInput={e => {
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                }}
              />
              <button
                id="btn-send"
                className={`send-btn ${input.trim() ? 'active' : ''}`}
                onClick={() => sendMessage()}
                disabled={!input.trim() || typing}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
            <p className="chat-input-hint">Press Enter to send • Shift+Enter for new line</p>
          </div>
        </div>
      </div>
    </div>
  );
}
