import { useLanguage } from "../../i18n/LanguageContext";

/** Três pontos coloridos enquanto a LeticIA prepara a resposta. */
export function TypingDots({ className = "" }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <div className={`typing-dots ${className}`.trim()}>
      <span className="sr-only">{t.chat.waiting}</span>
      <i aria-hidden="true" />
      <i aria-hidden="true" />
      <i aria-hidden="true" />
    </div>
  );
}
