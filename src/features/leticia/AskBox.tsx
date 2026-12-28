import { useLayoutEffect, useRef, useState } from "react";
import { useDesktop } from "../../hooks/useMediaQuery";
import { useLanguage } from "../../i18n/LanguageContext";
import { AskForm } from "./AskForm";
import { useLeticia } from "./LeticiaContext";
import { Suggestions } from "./Suggestions";
import { TypingDots } from "./TypingDots";
import { useAnswerInView } from "./useAnswerInView";
import "./AskBox.css";

/**
 * Caixa de perguntas da abertura, na mesma conversa do chat. A partir de 900 px a resposta sai
 * no chat do canto, para a foto não descer; em telas menores, logo abaixo da caixa.
 */
export function AskBox() {
  const { t } = useLanguage();
  const { ask, heroExchange, dismissHeroExchange, openChat, heroBoxRef } = useLeticia();
  const desktop = useDesktop();
  const [question, setQuestion] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const focusedByTouch = useRef(false);

  useLayoutEffect(() => {
    if (desktop) dismissHeroExchange();
  }, [desktop, dismissHeroExchange]);

  useAnswerInView(heroExchange, answerRef);

  function askHere(text: string) {
    if (!ask(text, "hero")) return false;
    // Fecha o teclado da tela, que cobriria a resposta; quem chegou pelo teclado físico mantém o foco.
    if (focusedByTouch.current) inputRef.current?.blur();
    return true;
  }

  function askInChat(text: string, opener: HTMLElement) {
    if (!ask(text, "chat")) return;
    setQuestion("");
    openChat(opener);
  }

  return (
    <div
      className="ask-box"
      ref={heroBoxRef}
      onPointerDown={(event) => {
        if (event.target === inputRef.current) focusedByTouch.current = event.pointerType === "touch";
      }}
      onBlur={(event) => {
        if (event.target === inputRef.current) focusedByTouch.current = false;
      }}
    >
      <AskForm
        value={question}
        onChange={setQuestion}
        onSubmit={() => {
          if (desktop) askInChat(question, inputRef.current!);
          else askHere(question);
        }}
        placeholder={t.chat.heroPlaceholder}
        inputRef={inputRef}
      >
        {t.chat.heroSubmit}
      </AskForm>
      <Suggestions
        onPick={(suggestion, button) => {
          if (desktop) askInChat(suggestion, button);
          else if (askHere(suggestion)) setQuestion(suggestion);
        }}
      />
      <div aria-live="polite">
        {heroExchange && (
          <div className="ask-answer" ref={answerRef}>
            <p className="ask-question">{heroExchange.question}</p>
            {heroExchange.reply === null ? <TypingDots /> : <p className="ask-reply">{heroExchange.reply}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
