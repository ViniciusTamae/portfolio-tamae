import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { topicsIn, type TopicId } from "../../data/topics";
import { useLanguage } from "../../i18n/LanguageContext";
import { fetchAssistantReply } from "./fetchAssistantReply";

export const AI_NAME = "LeticIA";
export const MAX_QUESTION_LENGTH = 500;

export type ChatMessage = { id: number; role: "user" | "assistant"; text: string };

/** De onde a pergunta saiu: da caixa da abertura ou do chat no canto. */
type AskedFrom = "hero" | "chat";

type LeticiaContextValue = {
  messages: ChatMessage[];
  waiting: boolean;
  /** Última pergunta respondida na própria abertura, só abaixo de 900 px; `reply` fica null enquanto a resposta não chega. */
  heroExchange: { question: string; reply: string | null } | null;
  /** Assuntos citados na última pergunta ou resposta, para a nuvem de pontos. */
  highlight: { topics: TopicId[]; from: AskedFrom } | null;
  /** Envia para a LeticIA. Devolve false se não havia o que enviar ou se ela ainda está respondendo. */
  ask: (text: string, from: AskedFrom) => boolean;
  /** Tira a resposta da abertura; a conversa continua no chat. */
  dismissHeroExchange: () => void;
  /** Apaga a conversa inteira; uma resposta a caminho é descartada. */
  clear: () => void;
  open: boolean;
  /** Abre o chat; ao fechar, o foco volta para `opener` ou, sem ele, para o botão do canto. */
  openChat: (opener?: HTMLElement) => void;
  closeChat: () => void;
  openerRef: RefObject<HTMLElement | null>;
  launcherRef: RefObject<HTMLButtonElement>;
  panelRef: RefObject<HTMLDialogElement>;
  chatInputRef: RefObject<HTMLInputElement>;
  heroBoxRef: RefObject<HTMLDivElement>;
  /** Área do painel aberto ou do botão do canto, na janela. */
  chatBox: () => DOMRect | null;
};

const LeticiaContext = createContext<LeticiaContextValue | null>(null);

export function LeticiaProvider({ children }: { children: ReactNode }) {
  const { lang, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [waiting, setWaiting] = useState(false);
  const [heroExchange, setHeroExchange] = useState<LeticiaContextValue["heroExchange"]>(null);
  const [highlight, setHighlight] = useState<LeticiaContextValue["highlight"]>(null);
  const [open, setOpen] = useState(false);

  const busyRef = useRef(false);
  const nextId = useRef(0);
  // Muda quando a conversa é apagada: respostas de uma conversa antiga não entram na nova.
  const conversation = useRef(0);
  const openerRef = useRef<HTMLElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDialogElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const heroBoxRef = useRef<HTMLDivElement>(null);

  const ask = useCallback(
    (text: string, from: AskedFrom) => {
      const question = text.trim();
      if (!question || busyRef.current) return false;

      const current = conversation.current;
      const add = (role: ChatMessage["role"], content: string) => {
        const id = nextId.current++;
        setMessages((previous) => [...previous, { id, role, text: content }]);
      };

      async function send() {
        let reply: string;
        let answered = true;
        try {
          reply = await fetchAssistantReply(question, lang);
        } catch (error) {
          console.error("Falha ao buscar resposta do agente:", error);
          answered = false;
          reply = Math.random() < 0.5 ? t.chat.fallback1 : t.chat.fallback2;
        }
        if (current !== conversation.current) return;

        busyRef.current = false;
        setWaiting(false);
        add("assistant", reply);
        // Se a janela cresceu durante a espera, a resposta fica só no chat.
        if (from === "hero") setHeroExchange((shown) => shown && { question, reply });
        // Só acende assunto escrito na pergunta ou em uma resposta de verdade.
        const asked = topicsIn(question);
        const cited = asked.length || !answered ? asked : topicsIn(reply);
        setHighlight(answered && cited.length ? { topics: cited, from } : null);
      }

      busyRef.current = true;
      setWaiting(true);
      add("user", question);
      if (from === "hero") setHeroExchange({ question, reply: null });
      void send();
      return true;
    },
    [lang, t],
  );

  const dismissHeroExchange = useCallback(() => setHeroExchange(null), []);

  const clear = useCallback(() => {
    conversation.current += 1;
    busyRef.current = false;
    setWaiting(false);
    setMessages([]);
    setHeroExchange(null);
    setHighlight(null);
  }, []);

  const openChat = useCallback((opener?: HTMLElement) => {
    openerRef.current = opener ?? null;
    setOpen(true);
    // Já aberto, nada muda de estado e o foco precisa ir daqui.
    if (panelRef.current?.open) chatInputRef.current?.focus({ preventScroll: true });
  }, []);
  const closeChat = useCallback(() => setOpen(false), []);
  const chatBox = useCallback(() => {
    const element = panelRef.current?.open ? panelRef.current : launcherRef.current;
    return element?.getBoundingClientRect() ?? null;
  }, []);

  const value = useMemo<LeticiaContextValue>(
    () => ({
      messages,
      waiting,
      heroExchange,
      highlight,
      ask,
      dismissHeroExchange,
      clear,
      open,
      openChat,
      closeChat,
      openerRef,
      launcherRef,
      panelRef,
      chatInputRef,
      heroBoxRef,
      chatBox,
    }),
    [
      messages,
      waiting,
      heroExchange,
      highlight,
      ask,
      dismissHeroExchange,
      clear,
      open,
      openChat,
      closeChat,
      chatBox,
    ],
  );

  return <LeticiaContext.Provider value={value}>{children}</LeticiaContext.Provider>;
}

export function useLeticia() {
  const context = useContext(LeticiaContext);
  if (!context) {
    throw new Error("useLeticia precisa ser usado dentro de <LeticiaProvider>");
  }
  return context;
}
