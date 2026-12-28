import { useLanguage } from "../../i18n/LanguageContext";

export function Suggestions({ onPick }: { onPick: (question: string, button: HTMLElement) => void }) {
  const { t } = useLanguage();

  return (
    <div className="suggestions">
      {t.chat.suggestions.map((question) => (
        <button key={question} type="button" onClick={(event) => onPick(question, event.currentTarget)}>
          {question}
        </button>
      ))}
    </div>
  );
}
