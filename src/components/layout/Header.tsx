import { useEffect, useRef, useState, type MouseEvent } from "react";
import { profile } from "../../data/profile";
import { originOf } from "../../hooks/circularReveal";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../i18n/LanguageContext";
import type { Lang } from "../../i18n/translations";
import { CloseIcon, MenuIcon, ThemeIcon } from "../ui/icons";
import "./Header.css";

const sections = ["sobre", "projetos", "experiencia", "skills", "hackathon", "contato"] as const;

const languages: { id: Lang; tag: string; name: string }[] = [
  { id: "pt", tag: "pt-BR", name: "Português" },
  { id: "en", tag: "en", name: "English" },
];

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(sections);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // O menu só existe até 1080 px; ao alargar a janela, ele sai e o foco volta para o cabeçalho.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1081px)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (!event.matches || !menuRef.current?.open) return;
      menuRef.current.close();
      brandRef.current?.focus({ preventScroll: true });
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    menuRef.current?.showModal();
    setMenuOpen(true);
  }

  function followMenuLink(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    menuRef.current?.close();
    section?.focus({ preventScroll: true });
  }

  function chooseLanguage(event: MouseEvent<HTMLButtonElement>, next: Lang) {
    setLang(next, originOf(event.currentTarget), () => {
      if (!menuRef.current?.open) return;
      menuRef.current.close();
      menuToggleRef.current?.focus({ preventScroll: true });
    });
  }

  const languageButtons = languages.map(({ id, tag, name }) => (
    <button
      key={id}
      type="button"
      data-lang={id}
      lang={tag}
      aria-label={`${id.toUpperCase()}, ${name}`}
      aria-pressed={lang === id}
      onClick={(event) => chooseLanguage(event, id)}
    >
      {id.toUpperCase()}
    </button>
  ));

  return (
    <>
      <a href="#main-content" className="skip-link">{t.nav.skip}</a>
      <header className={"site-header" + (scrolled ? " is-scrolled" : "")}>
        <div className="wrap">
          <a href="#topo" className="brand" ref={brandRef} aria-label={`VT, ${profile.name}`}>VT</a>
          <nav className="site-nav" aria-label={t.nav.main}>
            {sections.map((id) => (
              <a key={id} href={"#" + id} aria-current={activeSection === id ? "location" : undefined}>
                <span>{t.nav[id]}</span>
              </a>
            ))}
          </nav>
          <div className="controls">
            <div className="lang-switch" role="group" aria-label={t.nav.language}>{languageButtons}</div>
            <button
              type="button"
              onClick={(event) => toggleTheme(originOf(event.currentTarget))}
              aria-pressed={theme === "dark"}
              aria-label={t.nav.darkTheme}
            >
              <ThemeIcon />
            </button>
            <button
              type="button"
              ref={menuToggleRef}
              className="menu-toggle"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="navigation-menu"
              aria-label={t.nav.openMenu}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="navigation-menu"
        className="menu-sheet"
        ref={menuRef}
        aria-label={t.nav.menu}
        onClose={(event) => setMenuOpen(event.currentTarget.open)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="dialog-head">
          <b>{t.nav.menu}</b>
          <button
            type="button"
            className="close-button"
            onClick={() => menuRef.current?.close()}
            aria-label={t.nav.closeMenu}
          >
            <CloseIcon />
          </button>
        </div>
        <nav aria-label={t.nav.main}>
          {sections.map((id) => (
            <a key={id} href={"#" + id} onClick={followMenuLink}>{t.nav[id]}</a>
          ))}
        </nav>
        <div className="controls" role="group" aria-label={t.nav.language}>{languageButtons}</div>
      </dialog>
    </>
  );
}
