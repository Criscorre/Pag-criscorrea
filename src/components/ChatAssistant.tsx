import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDownRight, Mail, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { generateChatbotReply, getWelcomeMessage } from '../utils/chatbotEngine';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  suggestions?: string[];
}

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const welcome = getWelcomeMessage();
    return [
      {
        id: 'welcome',
        sender: 'bot',
        text: welcome.text,
        suggestions: welcome.suggestions,
      },
    ];
  });

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 140);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const pushUserQuery = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    const reply = generateChatbotReply(trimmed);
    const timestamp = Date.now();

    setMessages((prev) => [
      ...prev,
      { id: `u-${timestamp}`, sender: 'user', text: trimmed },
      {
        id: `b-${timestamp + 1}`,
        sender: 'bot',
        text: reply.text,
        suggestions: reply.suggestions,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    pushUserQuery(input);
  };

  const handleReset = () => {
    const welcome = getWelcomeMessage();
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: welcome.text,
        suggestions: welcome.suggestions,
      },
    ]);
  };

  const handleGoToContactForm = () => {
    setIsOpen(false);
    const section = document.getElementById('contacto');
    section?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      nameInput?.focus();
    }, 450);
  };

  const mailtoConsultHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    'Solicitud de diagnóstico ecommerce — Cris Correa',
  )}`;

  return (
    <div className="chatbot-root">
      {isOpen && (
        <section
          className="chatbot-panel"
          role="dialog"
          aria-label="Asistente de consultas de Cris Correa"
        >
          <header className="chatbot-header">
            <div className="chatbot-header-info">
              <span className="chatbot-status-dot" aria-hidden="true" />
              <div>
                <div className="chatbot-title">Asistente de {SITE_CONFIG.brandName}</div>
                <div className="chatbot-subtitle">Eficiencia y operaciones ecommerce</div>
              </div>
            </div>

            <div className="chatbot-header-actions">
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={handleReset}
                aria-label="Reiniciar conversación"
                title="Reiniciar conversación"
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar asistente"
                title="Cerrar"
              >
                <X size={17} />
              </button>
            </div>
          </header>

          <div className="chatbot-messages" role="log" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chatbot-msg ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}
              >
                <div className="chatbot-bubble">
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} style={{ marginTop: i > 0 ? 6 : 0 }}>
                      {line}
                    </p>
                  ))}

                  {msg.sender === 'bot' && (
                    <div className="chatbot-derive-row">
                      <button
                        type="button"
                        className="chatbot-derive-btn primary"
                        onClick={handleGoToContactForm}
                      >
                        <span>Solicitar diagnóstico</span>
                        <ArrowDownRight size={13} />
                      </button>
                      <a href={mailtoConsultHref} className="chatbot-derive-btn">
                        <Mail size={13} />
                        <span>Enviar correo</span>
                      </a>
                    </div>
                  )}
                </div>

                {msg.sender === 'bot' && msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="chatbot-suggestions">
                    {msg.suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        className="chatbot-chip"
                        onClick={() => pushUserQuery(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={scrollEndRef} />
          </div>

          <form className="chatbot-input-bar" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="chatbot-input"
              placeholder="Preguntá sobre metodología, servicios o diagnóstico..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Escribí tu consulta para el asistente"
            />
            <button
              type="submit"
              className="chatbot-send-btn"
              aria-label="Enviar pregunta"
              disabled={!input.trim()}
            >
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`chatbot-launcher${isOpen ? ' is-open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Cerrar asistente de consultas' : 'Abrir asistente de consultas'}
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
        <span className="chatbot-launcher-label">
          {isOpen ? 'Cerrar chat' : 'Consultas'}
        </span>
      </button>
    </div>
  );
}
