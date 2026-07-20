import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function Sparkle({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M12 1.5l1.8 6.2L20 9.5l-6.2 1.8L12 17.5l-1.8-6.2L4 9.5l6.2-1.8L12 1.5z" />
    </svg>
  );
}

export function StarSparkle({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M12 2l1.2 4.2L17.5 7.5l-4.3 1.3L12 13l-1.2-4.2L6.5 7.5l4.3-1.3L12 2zM18 12l.7 2.3L21 15l-2.3.7L18 18l-.7-2.3L15 15l2.3-.7L18 12zM6 14l.6 1.9L8.5 16.5l-1.9.6L6 19l-.6-1.9L3.5 16.5l1.9-.6L6 14z" />
    </svg>
  );
}

export function DesignIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M14 17.5h7M17.5 14v7" strokeLinecap="round" />
    </svg>
  );
}

export function CodeIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M8 6L3 12l5 6M16 6l5 6-5 6" />
    </svg>
  );
}

export function CubeIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" />
      <path d="M12 22V12M3 7l9 5 9-5" />
    </svg>
  );
}

export function BoltIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  );
}

export function ArrowUpRight({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function MailIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function PhoneIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2 2A15 15 0 014.5 5.5a2 2 0 012-2z" />
    </svg>
  );
}

export function GlobeIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.8 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.8-3.8-9S9.5 5.7 12 3z" />
    </svg>
  );
}

export function PinIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M12 21s-6-5.4-6-10a6 6 0 1112 0c0 4.6-6 10-6 10z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

export function GithubIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.32.1-2.75 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0112 6.84c.85 0 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.43.2 2.49.1 2.75.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.48A10.04 10.04 0 0022 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export function LinkedInIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M6.94 6.5A1.94 1.94 0 114.999 4.56 1.94 1.94 0 016.94 6.5zM5.25 8.75h3.4V19.5h-3.4zM10.75 8.75h3.26v1.46h.05c.45-.86 1.56-1.76 3.21-1.76 3.43 0 4.06 2.26 4.06 5.2v5.85h-3.4v-5.19c0-1.24-.02-2.83-1.73-2.83-1.73 0-2 1.35-2 2.74v5.28h-3.45z" />
    </svg>
  );
}

export function DribbbleIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path
        d="M7 5.5c2.5 2.8 5.5 7.5 6.5 13.5M4.5 14.5c3.5-.5 8.5-1 14.5 2M5 10.5c4 .2 10.5-.5 14.5-4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BehanceIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M8.2 11.3c.95 0 1.7-.35 1.7-1.25 0-.8-.55-1.2-1.55-1.2H5.9v2.45h2.3zm-.15 3.9c1.15 0 1.85-.45 1.85-1.4 0-.95-.7-1.4-1.9-1.4H5.9v2.8h2.15zM3.5 6.5h5c2.15 0 3.55 1.1 3.55 2.9 0 1.2-.65 2.1-1.7 2.5 1.35.4 2.15 1.5 2.15 3 0 2.1-1.65 3.35-4.15 3.35H3.5V6.5zm12.1 5.95c-.05-1.4.9-2.25 2.3-2.25 1.35 0 2.2.75 2.3 2.25h-4.6zm6.55 1.1c.25 2.55-1.55 4.65-4.25 4.65-2.7 0-4.55-1.95-4.55-4.7 0-2.7 1.9-4.7 4.55-4.7 2.65 0 4.3 1.9 4.3 4.55 0 .1 0 .2-.05.2h-6.5c.1 1.35.95 2.15 2.25 2.15 1 0 1.7-.45 1.95-1.2h2.3zm-1.5-7.05h-5.3V5.2h5.3v1.3z" />
    </svg>
  );
}

/* Toolkit brand-style icons */
export function HtmlIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4zm12.2 5.2l-.2 2.2H8.6l.2 2.3h7l-.3 3.2L12 17l-3.5-.9-.2-2.3h2.1l.1 1.1 1.5.4 1.5-.4.2-1.9H8.3l-.5-5.5h8.7l-.3 2.1z" />
    </svg>
  );
}

export function CssIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M4 3l1.5 17L12 22l6.5-2L20 3H4zm12.1 5.3l-.2 2.2H8.7l.15 1.7h7l-.3 3.4L12 17.1l-3.55-.95-.25-2.5h2.15l.1 1.15 1.55.4 1.55-.4.15-1.7H8.15L7.6 8.3h8.5z" />
    </svg>
  );
}

export function JsIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" opacity="0.15" />
      <path d="M11 16.8c0 1.7-.9 2.5-2.4 2.5-1.15 0-1.9-.55-2.3-1.3l1.25-.75c.2.4.5.7.95.7.5 0 .8-.25.8-1.2V11h1.7v5.8zm3.5 2.5c-1.35 0-2.25-.65-2.7-1.5l1.25-.75c.3.5.7.85 1.4.85.6 0 1-.3 1-.7 0-.5-.4-.7-1.05-.95l-.35-.15c-1.05-.45-1.75-1-1.75-2.15 0-1.1.85-1.9 2.15-1.9 1 0 1.7.35 2.2 1.25l-1.2.75c-.25-.45-.55-.6-.95-.6-.4 0-.7.25-.7.6 0 .4.25.6.85.85l.35.15c1.25.55 1.95 1.1 1.95 2.3 0 1.3-1.05 2-2.45 2z" />
    </svg>
  );
}

export function TsIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="2" opacity="0.15" />
      <path d="M7 10.2h5.2v1.3H10.6V18H9V11.5H7v-1.3zm7.6 7.9c-1.45 0-2.4-.7-2.85-1.55l1.25-.75c.25.5.7.9 1.5.9.65 0 1.05-.3 1.05-.75 0-.5-.4-.7-1.3-1l-.4-.15c-1.15-.4-1.9-1-1.9-2.2 0-1.2.95-2.05 2.35-2.05 1.05 0 1.8.35 2.35 1.25l-1.15.75c-.25-.4-.55-.6-1.05-.6-.5 0-.8.25-.8.6 0 .4.3.55 1.1.85l.4.15c1.3.5 2.05 1.1 2.05 2.35 0 1.4-1.1 2.2-2.6 2.2z" />
    </svg>
  );
}

export function ReactIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={className}
      aria-hidden
      {...props}
    >
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function NextIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 8v8m0-8h1.5c2 0 3.2 1 3.2 2.8S12.5 13.5 10.5 13.5H9m6 2.5L9.5 8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TailwindIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M12 6c-2.5 0-4.1 1.25-4.75 3.75 1-1.25 2.15-1.72 3.5-1.4.77.18 1.32.73 1.93 1.33C13.7 10.7 14.85 11.75 17 11.75c2.5 0 4.1-1.25 4.75-3.75-1 1.25-2.15 1.72-3.5 1.4-.77-.18-1.32-.73-1.93-1.33C15.3 7.05 14.15 6 12 6zM7.25 12.25C4.75 12.25 3.15 13.5 2.5 16c1-1.25 2.15-1.72 3.5-1.4.77.18 1.32.73 1.93 1.33.98 1.02 2.13 2.07 4.32 2.07 2.5 0 4.1-1.25 4.75-3.75-1 1.25-2.15 1.72-3.5 1.4-.77-.18-1.32-.73-1.93-1.33-.98-1.02-2.13-2.07-4.32-2.07z" />
    </svg>
  );
}

export function NodeIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M12 2.5l8 4.5v10l-8 4.5-8-4.5v-10l8-4.5zm0 2.2L6 8v8l6 3.3L18 16V8l-6-3.3z" opacity="0.9" />
      <path d="M11 9h2.2c1.4 0 2.3.8 2.3 2 0 .9-.5 1.55-1.3 1.8l1.5 2.7h-1.7l-1.35-2.5H12.2V15.5H11V9zm1.2 1.2v2.3h.95c.7 0 1.1-.35 1.1-1.15s-.4-1.15-1.1-1.15H12.2z" />
    </svg>
  );
}

export function GitIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
      {...props}
    >
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="12" r="2" />
      <circle cx="6" cy="18" r="2" />
      <path d="M6 8v8M6 12h10" strokeLinecap="round" />
    </svg>
  );
}

export function FigmaIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M8.5 2A3.5 3.5 0 005 5.5 3.5 3.5 0 008.5 9H12V2H8.5zM12 9H8.5A3.5 3.5 0 005 12.5 3.5 3.5 0 008.5 16H12V9zM12 16H8.5A3.5 3.5 0 105 19.5 3.5 3.5 0 008.5 23H12V16zM12 9h3.5A3.5 3.5 0 1012 5.5V9zM15.5 9A3.5 3.5 0 1019 12.5 3.5 3.5 0 0015.5 9z" />
    </svg>
  );
}

export function VsCodeIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M17.5 3.5l-8 6.3L5 7.3 3 8.5v7l2 1.2 4.5-2.5 8 6.3 3.5-1.5V5l-3.5-1.5zm0 3.2v10.6l-6.5-5.1 6.5-5.5z" />
    </svg>
  );
}

export function FirebaseIcon({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden {...props}>
      <path d="M5.5 17.5L12 21l8-14.5-2.5-3L12 12 8.5 5 5.5 17.5zM8.5 5l3.5 7 2.5-4.5L12 4 8.5 5z" />
    </svg>
  );
}
