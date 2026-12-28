import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChatIcon, CloseIcon, SendIcon } from "../../components/ui/icons";
import { useLanguage } from "../../i18n/LanguageContext";
import { AskForm } from "./AskForm";
import { AI_NAME, useLeticia } from "./LeticiaContext";
import { Suggestions } from "./Suggestions";
import { TypingDots } from "./TypingDots";
import "./ChatWidget.css";

const PANEL_ID = "leticia-panel";
const PHONE = "(max-width: 599px)";

/**
 * Encolhe o botão depois do início da página e, abaixo de 900 px, o tira do canto
 * enquanto a caixa de perguntas da abertura estiver ali.
 */
function useLauncherPlace() {
  const { heroBoxRef } = useLeticia();
  const [place, setPlace] = useState({ compact: false, away: true });

  useLayoutEffect(() => {
    function update() {
      const heroBox = heroBoxRef.current?.getBoundingClientRect();
      const compact = window.innerWidth < 1280 || window.scrollY > 120;
      const away = window.innerWidth < 900 && !!heroBox && heroBox.bottom > window.innerHeight - 84;
      setPlace((current) => (current.compact === compact && current.away === away ? current : { compact, away }));
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    if (heroBoxRef.current) observer.observe(heroBoxRef.current);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [heroBoxRef]);

  return place;
}

export function ChatWidget() {
  const { t } = useLanguage();
  const { messages, waiting, ask, clear, open, openChat, closeChat, openerRef, launcherRef, panelRef, chatInputRef } =
    useLeticia();
  const { compact, away } = useLauncherPlace();
  const [question, setQuestion] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // No celular o painel é modal; em telas maiores a página continua utilizável ao lado dele.
  useLayoutEffect(() => {
    const panel = panelRef.current!;
    if (open) {
      if (!panel.open) {
        if (window.matchMedia(PHONE).matches) panel.showModal();
        else panel.show();
      }
      wasOpen.current = true;
      chatInputRef.current?.focus({ preventScroll: true });
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    const focusWasInside = !panel.open || panel.contains(document.activeElement);
    panel.close();
    if (!focusWasInside) return;
    const opener = openerRef.current?.isConnected ? openerRef.current : launcherRef.current;
    opener?.focus({ preventScroll: true });
  }, [open, panelRef, chatInputRef, openerRef, launcherRef]);

  // Esc fecha também quando o painel não é modal, a não ser que o menu esteja por cima.
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.isComposing || document.querySelector("dialog:modal")) return;
      event.preventDefault();
      closeChat();
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open, closeChat]);

  // Mostra a última pergunta no alto da lista, com a resposta logo abaixo.
  useLayoutEffect(() => {
    const list = listRef.current!;
    const last = [...list.querySelectorAll<HTMLElement>(".is-user")].pop();
    list.scrollTop = last ? last.offsetTop - list.offsetTop - 12 : 0;
  }, [open, messages, waiting]);

  function send(text: string) {
    if (ask(text, "chat")) setQuestion("");
    chatInputRef.current?.focus({ preventScroll: true });
  }

  function clearConversation() {
    clear();
    setQuestion("");
    chatInputRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        type="button"
        ref={launcherRef}
        className={"chat-fab" + (compact ? " is-compact" : "") + (away ? " is-away" : "")}
        onClick={() => openChat()}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={t.chat.ask}
      >
        <ChatIcon />
        <span aria-hidden="true">{AI_NAME}</span>
      </button>

      <dialog
        id={PANEL_ID}
        className="chat-panel"
        ref={panelRef}
        aria-label={t.chat.ask}
        onClose={(event) => {
          // O aviso de fechamento chega depois; se o painel já reabriu, não vale mais.
          if (!event.currentTarget.open) closeChat();
        }}
        onClick={(event) => {
          // Clique no fundo escurecido, que só existe quando o painel é modal.
          if (event.target === event.currentTarget && event.currentTarget.matches(":modal")) closeChat();
        }}
      >
        <div className="dialog-head">
          <p>
            <b>{AI_NAME}</b>
            <span>{t.chat.status}</span>
          </p>
          {messages.length > 0 && (
            <button type="button" className="chat-clear" onClick={clearConversation} aria-label={t.chat.clearLabel}>
              {t.chat.clear}
            </button>
          )}
          <button type="button" className="close-button" onClick={closeChat} aria-label={t.chat.close}>
            <CloseIcon />
          </button>
        </div>

        <div className="chat-messages" ref={listRef} role="log" tabIndex={0} aria-label={t.chat.log}>
          <div className="chat-message">
            <span className="sr-only">{AI_NAME}: </span>
            <p>{t.chat.greeting}</p>
          </div>
          {messages.map((message) => (
            <div key={message.id} className={"chat-message" + (message.role === "user" ? " is-user" : "")}>
              <span className="sr-only">{message.role === "user" ? t.chat.you : AI_NAME}: </span>
              <p>{message.text}</p>
            </div>
          ))}
          {waiting && <TypingDots className="chat-message" />}
          {messages.length === 0 && <Suggestions onPick={send} />}
        </div>

        <AskForm
          value={question}
          onChange={setQuestion}
          onSubmit={() => send(question)}
          placeholder={t.chat.placeholder}
          submitLabel={t.chat.send}
          inputRef={chatInputRef}
        >
          <SendIcon />
        </AskForm>
      </dialog>
    </>
  );
}
