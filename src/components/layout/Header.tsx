import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { profile } from "../../data/profile";
import { originOf } from "../../hooks/circularReveal";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../i18n/LanguageContext";
import { LETICIA_SLOT_ID } from "../../features/leticia/launcherSlot";
import { CloseIcon, GithubIcon, LinkedinIcon, MailIcon, MenuIcon, MoonIcon, SunIcon, WhatsappIcon } from "../ui/icons";
import "./Header.css";

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { href: "#sobre", label: t.nav.sobre },
    { href: "#projetos", label: t.nav.projetos },
    { href: "#experiencia", label: t.nav.experiencia },
    { href: "#skills", label: t.nav.skills },
    { href: "#hackathon", label: t.nav.hackathon },
    { href: "#contato", label: t.nav.contato },
  ];

  const activeSection = useActiveSection(navItems.map((item) => item.href.slice(1)));
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  // Posiciona o sublinhado deslizante sob o link da seção atual.
  useLayoutEffect(() => {
    function place() {
      const link = activeSection
        ? navRef.current?.querySelector<HTMLAnchorElement>(`a[href="#${activeSection}"]`)
        : null;
      setIndicator(link && link.offsetWidth ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    }
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [activeSection, lang]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 881px)");

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches && menuRef.current?.open) {
        menuRef.current.close();
        brandRef.current?.focus();
      }
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    const menu = menuRef.current;
    if (!menu || menu.open) return;
    menu.showModal();
    setMenuOpen(true);
    closeRef.current?.focus();
  }

  function followMenuLink(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    menuRef.current?.close();
    section?.focus({ preventScroll: true });
  }

  return (
    <>
      <a href="#main-content" className="skip-link btn btn-primary">{t.nav.skip}</a>
      <header className="site-header">
        <div className="site-header-inner">
          <a href="#topo" className="brand" ref={brandRef} aria-label={profile.name}>
            <span className="brand-mark" aria-hidden="true">VT</span>
            <span className="brand-name">{profile.name}</span>
          </a>

          <nav className="nav" aria-label={t.nav.main} ref={navRef}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} aria-current={activeSection === item.href.slice(1) ? "location" : undefined}>
                {item.label}
              </a>
            ))}
            <span
              className="nav-indicator"
              aria-hidden="true"
              data-visible={indicator !== null}
              style={indicator ? ({ "--indicator-left": indicator.left + "px", "--indicator-width": indicator.width + "px" } as CSSProperties) : undefined}
            />
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Idioma / Language">
              <button type="button" className="lang-btn" onClick={(event) => setLang("pt", originOf(event.currentTarget))} aria-pressed={lang === "pt"}>PT</button>
              <button type="button" className="lang-btn" onClick={(event) => setLang("en", originOf(event.currentTarget))} aria-pressed={lang === "en"}>EN</button>
            </div>
            <button
              type="button"
              className="theme-toggle"
              onClick={(event) => toggleTheme(originOf(event.currentTarget))}
              aria-pressed={theme === "dark"}
              aria-label={t.nav.darkTheme}
              title={t.nav.darkTheme}
            >
              {theme === "dark" ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}
            </button>
            {/* No celular, o ChatWidget coloca aqui o acionador da LeticIA. */}
            <div id={LETICIA_SLOT_ID} className="chat-slot" />
            <button
              type="button"
              className="menu-toggle"
              onClick={openMenu}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-controls="navigation-menu"
              aria-label={t.nav.openMenu}
            >
              <MenuIcon aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="navigation-menu"
        className="menu-drawer"
        ref={menuRef}
        aria-labelledby="menu-title"
        onClose={(event) => setMenuOpen(event.currentTarget.open)}
        onClick={(event) => {
          if (event.target === event.currentTarget) menuRef.current?.close();
        }}
      >
        <div className="menu-drawer-content">
          <div className="menu-drawer-heading">
            <h2 id="menu-title">{t.nav.menu}</h2>
            <button
              ref={closeRef}
              type="button"
              className="menu-close"
              onClick={() => menuRef.current?.close()}
              aria-label={t.nav.closeMenu}
            >
              <CloseIcon aria-hidden="true" />
            </button>
          </div>
          <nav className="menu-drawer-nav" aria-label={t.nav.main}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={followMenuLink}
                aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="social-icons">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label={t.common.github}><GithubIcon aria-hidden="true" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={t.common.linkedin}><LinkedinIcon aria-hidden="true" /></a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappIcon aria-hidden="true" /></a>
            <a href={"mailto:" + profile.email} aria-label={t.common.email}><MailIcon aria-hidden="true" /></a>
          </div>
        </div>
      </dialog>
    </>
  );
}
