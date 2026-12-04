import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { profile } from "../../data/profile";
import { useLanguage } from "../../i18n/LanguageContext";
import { ChatIcon, CloseIcon, MinimizeIcon, SendIcon } from "../../components/ui/icons";
import { LETICIA_SLOT_ID, LETICIA_SLOT_QUERY } from "./launcherSlot";
import "./ChatWidget.css";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

let idCounter = 0;
function nextId() {
  idCounter += 1;
  return `msg-${idCounter}`;
}

const AI_NAME = "LeticIA";
const firstName = profile.name.split(" ")[0];

async function fetchAssistantReply(message: string, lang: "pt" | "en"): Promise<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, lang }),
  });

  if (!response.ok) {
    throw new Error(`Chat API respondeu ${response.status}`);
  }

  const data = (await response.json()) as { reply?: string; error?: string };
  if (!data.reply) {
    throw new Error(data.error ?? "Resposta vazia da API");
  }

  return data.reply;
}

type LauncherTarget = "inline" | "pending" | HTMLElement;

// Onde o acionador aparece: no slot do cabeçalho no celular; senão, junto do
// painel. O estado do chat fica todo aqui, então trocar de lugar não perde a
// conversa; se o acionador estava focado, o foco acompanha a troca.
function useLauncherTarget(launcherRef: RefObject<HTMLButtonElement>): LauncherTarget {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(LETICIA_SLOT_QUERY).matches);
  const [slot, setSlot] = useState<HTMLElement | null | undefined>(undefined);
  const restoreFocus = useRef(false);

  useLayoutEffect(() => {
    setSlot(document.getElementById(LETICIA_SLOT_ID));
    const media = window.matchMedia(LETICIA_SLOT_QUERY);
    function sync() {
      restoreFocus.current = document.activeElement === launcherRef.current;
      setIsMobile(media.matches);
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [launcherRef]);

  useLayoutEffect(() => {
    if (!restoreFocus.current) return;
    restoreFocus.current = false;
    launcherRef.current?.focus({ preventScroll: true });
  }, [isMobile, launcherRef]);

  if (!isMobile || slot === null) return "inline";
  return slot === undefined ? "pending" : slot;
}

export function ChatWidget() {
  const { lang, t } = useLanguage();

  const greeting: ChatMessage = { id: "greeting", role: "assistant", text: t.chat.greeting(firstName) };
  const fallbackReplies = [t.chat.fallback1(firstName), t.chat.fallback2];

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const conversation = useRef(0);
  const launcherTarget = useLauncherTarget(launcherRef);

  // Se o idioma mudar e a conversa ainda estiver só na saudação inicial,
  // atualiza a saudação pro novo idioma (sem apagar uma conversa em andamento).
  useEffect(() => {
    setMessages((prev) => (prev.length === 1 && prev[0].id === "greeting" ? [greeting] : prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [open, messages, isTyping]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    const requestConversation = conversation.current;
    const userMessage: ChatMessage = { id: nextId(), role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    let replyText: string;
    try {
      replyText = await fetchAssistantReply(trimmed, lang);
    } catch (error) {
      console.error("Falha ao buscar resposta do agente:", error);
      replyText = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
    }

    if (requestConversation !== conversation.current) return;
    setMessages((prev) => [...prev, { id: nextId(), role: "assistant", text: replyText }]);
    setIsTyping(false);
  }

  // "-" só minimiza: fecha o painel, mas mantém a conversa como estava.
  function handleMinimize() {
    setOpen(false);
    launcherRef.current?.focus({ preventScroll: true });
  }

  // "X" limpa a conversa inteira (volta pra saudação inicial) e fecha o painel.
  function handleClear() {
    conversation.current += 1;
    setMessages([greeting]);
    setInput("");
    setIsTyping(false);
    handleMinimize();
  }

  // Um único acionador por vez: no cabeçalho (portal) ou junto do painel.
  // Eventos do portal sobem pela árvore do React, então o Esc abaixo vale para os dois.
  const launcherButton = (
    <button
      type="button"
      className="chat-fab"
      ref={launcherRef}
      onClick={() => (open ? handleMinimize() : setOpen(true))}
      aria-expanded={open}
      aria-controls={open ? "leticia-panel" : undefined}
      aria-label={open ? t.chat.minimizeLabel : t.chat.openLabel(AI_NAME)}
    >
      {open ? <MinimizeIcon aria-hidden="true" /> : <ChatIcon aria-hidden="true" />}
      <span>{AI_NAME}</span>
    </button>
  );
  const launcher = launcherTarget instanceof HTMLElement ? createPortal(launcherButton, launcherTarget) : launcherButton;

  return (
    <div className="chat-widget" onKeyDown={(event) => {
      if (open && event.key === "Escape") handleMinimize();
    }}>
      {open && (
        <div id="leticia-panel" className="chat-panel" role="dialog" aria-label={t.chat.dialogLabel(AI_NAME)}>
          <div className="chat-panel-bar">
            <span className="chat-panel-bar-left">
              <strong>{AI_NAME}</strong>
              <span className="chat-status">{t.chat.status}</span>
            </span>
            <span className="chat-panel-bar-right">
              <button
                type="button"
                className="chat-minimize"
                onClick={handleMinimize}
                aria-label={t.chat.minimizeLabel}
                title={t.chat.minimizeLabel}
              >
                <MinimizeIcon aria-hidden="true" />
              </button>
              <button
                type="button"
                className="chat-close"
                onClick={handleClear}
                aria-label={t.chat.clearLabel}
                title={t.chat.clearLabel}
              >
                <CloseIcon aria-hidden="true" />
              </button>
            </span>
          </div>

          <div className="chat-messages" ref={listRef} role="log">
            {messages.map((message) => (
              <div key={message.id} className={`chat-bubble chat-bubble-${message.role}`}>
                <span className="chat-speaker">{message.role === "user" ? t.chat.you : AI_NAME}</span>
                {message.text}
              </div>
            ))}
            {/* Espera da resposta: bolha compacta do lado da LeticIA. Entra no log
                (anunciado uma vez) e dá lugar à resposta ou à contingência. */}
            {isTyping && (
              <div className="chat-bubble chat-bubble-assistant chat-thinking">
                <ChatIcon className="chat-thinking-icon" aria-hidden="true" />
                <span className="chat-speaker">{AI_NAME}</span>
                <span className="chat-thinking-text">{t.chat.typingLabel}</span>
              </div>
            )}
          </div>

          <form className="chat-input-row" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t.chat.placeholder}
              className="chat-input"
              aria-label={t.chat.messageLabel}
            />
            <button
              type="submit"
              className="chat-send"
              aria-label={t.chat.sendLabel}
              disabled={!input.trim() || isTyping}
            >
              <SendIcon aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {launcherTarget !== "pending" && launcher}
    </div>
  );
}
