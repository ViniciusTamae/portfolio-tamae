import { useId, type FormEvent, type ReactNode, type RefObject } from "react";
import { MAX_QUESTION_LENGTH, useLeticia } from "./LeticiaContext";
import "./leticia.css";

type AskFormProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder: string;
  /** Conteúdo do botão; com ícone, `submitLabel` dá o nome a ele. */
  children: ReactNode;
  submitLabel?: string;
  inputRef?: RefObject<HTMLInputElement>;
};

/** Campo de pergunta usado na abertura e no chat. */
export function AskForm({ value, onChange, onSubmit, placeholder, children, submitLabel, inputRef }: AskFormProps) {
  const { waiting } = useLeticia();
  const inputId = useId();

  function submit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="ask-form" onSubmit={submit}>
      <label className="sr-only" htmlFor={inputId}>{placeholder}</label>
      <input
        id={inputId}
        ref={inputRef}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={MAX_QUESTION_LENGTH}
        autoComplete="off"
        enterKeyHint="send"
      />
      {/* aria-disabled em vez de disabled: o botão não perde o foco enquanto a resposta não chega. */}
      <button type="submit" aria-label={submitLabel} aria-disabled={waiting || !value.trim()}>
        {children}
      </button>
    </form>
  );
}
