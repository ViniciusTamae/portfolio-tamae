import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Meio círculo cheio: alterna entre os temas claro e escuro. */
export function ThemeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" {...props}>
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 22 14" width="22" height="14" aria-hidden="true" {...props}>
      <path d="M0 2h22M0 12h22" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true" {...props}>
      <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true" {...props}>
      <path
        d="M4 6.5A2.5 2.5 0 0 1 6.5 4h13A2.5 2.5 0 0 1 22 6.5v9a2.5 2.5 0 0 1-2.5 2.5H12l-5 4.2V18h-.5A2.5 2.5 0 0 1 4 15.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <g fill="currentColor">
        <circle cx="9" cy="11" r="1.4" />
        <circle cx="13" cy="11" r="1.4" />
        <circle cx="17" cy="11" r="1.4" />
      </g>
    </svg>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" {...props}>
      <path d="M10 16V4M4.5 9.5L10 4l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" {...props}>
      <path d="M4 3h2.6v10H4zM9.4 3H12v10H9.4z" fill="currentColor" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" {...props}>
      <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
    </svg>
  );
}
