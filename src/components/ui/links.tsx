import type { AnchorHTMLAttributes } from "react";
import { profile } from "../../data/profile";
import type { Lang } from "../../i18n/translations";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export function ExternalLink(props: LinkProps) {
  return <a target="_blank" rel="noreferrer" {...props} />;
}

/** Baixa o currículo no idioma pedido. */
export function ResumeLink({ lang, ...props }: { lang: Lang } & Omit<LinkProps, "lang">) {
  const resume = profile.resumeFiles[lang];
  return (
    <a
      href={import.meta.env.BASE_URL + resume.path.slice(1)}
      download={resume.downloadName}
      hrefLang={lang === "pt" ? "pt-BR" : "en"}
      type="application/pdf"
      {...props}
    />
  );
}
