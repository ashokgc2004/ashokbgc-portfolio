interface BrandLogoProps {
  id: string;
  className?: string;
}

/**
 * Crisp inline SVG logos for platforms, tools, and socials.
 */
export function BrandLogo({ id, className = 'h-5 w-5' }: BrandLogoProps) {
  switch (id) {
    case 'ghl':
      // Official GoHighLevel three-rising-arrows emblem (Yellow, Green, Blue)
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          {/* Left Yellow Arrow */}
          <path
            d="M5.5 20V11.2M5.5 11.2L3 13.7M5.5 11.2L8 13.7"
            stroke="#FACC15"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Middle Green Tall Arrow */}
          <path
            d="M12 20V4.5M12 4.5L9.2 7.3M12 4.5L14.8 7.3"
            stroke="#22C55E"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right Blue Arrow */}
          <path
            d="M18.5 20V8.8M18.5 8.8L16 11.3M18.5 8.8L21 11.3"
            stroke="#3B82F6"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'wordpress':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="#38BDF8" strokeWidth="1.75" />
          <path
            d="M5.5 9.5L9.2 19L12.1 11.4L14.9 19L18.5 9.5M12 11.4L10.3 7.5H13.7L12 11.4Z"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cloudflare':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.2 17.5H6.6C4.6 17.5 3 15.9 3 13.9C3 12.1 4.3 10.6 6.1 10.4C6.8 7.8 9.1 6 11.9 6C14.8 6 17.2 8.1 17.7 10.9C19.6 11.1 21 12.7 21 14.5C21 16.2 19.3 17.5 17.2 17.5Z"
            fill="#F97316"
            fillOpacity="0.2"
            stroke="#F97316"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#22D3EE" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#22D3EE" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#22D3EE"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#22D3EE"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 10.5C6.8 7.5 8.8 6 11.5 6C15.5 6 16 9 18 9.5C19.3 9.8 20.5 9.3 21.5 8.2C20.7 11.2 18.7 12.7 16 12.7C12 12.7 11.5 9.7 9.5 9.2C8.2 8.9 7 9.4 6 10.5ZM2.5 15.8C3.3 12.8 5.3 11.3 8 11.3C12 11.3 12.5 14.3 14.5 14.8C15.8 15.1 17 14.6 18 13.5C17.2 16.5 15.2 18 12.5 18C8.5 18 8 15 6 14.5C4.7 14.2 3.5 14.7 2.5 15.8Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z"
            fill="#EA580C"
            fillOpacity="0.2"
            stroke="#FB923C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8 7.5H16L15.6 11.5H9.5L9.8 14.5L12 15.2L14.2 14.5L14.4 13"
            stroke="#FB923C"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 3H12V9H9C7.34 9 6 7.66 6 6C6 4.34 7.34 3 9 3Z" fill="#F24E1E" />
          <path d="M12 3H15C16.66 3 18 4.34 18 6C18 7.66 16.66 9 15 9H12V3Z" fill="#FF7262" />
          <path d="M12 9H15C16.66 9 18 10.34 18 12C18 13.66 16.66 15 15 15C13.34 15 12 13.66 12 12V9Z" fill="#1ABCFE" />
          <path d="M9 9H12V15H9C7.34 15 6 13.66 6 12C6 10.34 7.34 9 9 9Z" fill="#A259FF" />
          <path d="M9 15H12V18C12 19.66 10.66 21 9 21C7.34 21 6 19.66 6 18C6 16.34 7.34 15 9 15Z" fill="#0ACF83" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7L12 2.5Z"
            fill="#A78BFA"
            fillOpacity="0.25"
            stroke="#A78BFA"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill="#C4B5FD" />
        </svg>
      );
    case 'dns':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#34D399" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#34D399" strokeWidth="1.4" />
          <path d="M3.5 9H20.5M3.5 15H20.5" stroke="#34D399" strokeWidth="1.4" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.02 9.52 21.71 9.52 21.44C9.52 21.2 9.51 20.41 9.51 19.58C6.73 20.2 6.14 18.21 6.14 18.21C5.68 17.03 5.03 16.72 5.03 16.72C4.12 16.09 5.1 16.1 5.1 16.1C6.1 16.17 6.63 17.16 6.63 17.16C7.52 18.72 8.97 18.27 9.54 18.01C9.63 17.35 9.89 16.9 10.18 16.64C7.96 16.38 5.62 15.5 5.62 11.58C5.62 10.46 6.01 9.55 6.65 8.83C6.55 8.57 6.2 7.53 6.75 6.12C6.75 6.12 7.59 5.84 9.5 7.17C10.3 6.94 11.15 6.83 12 6.83C12.85 6.83 13.7 6.94 14.5 7.17C16.41 5.84 17.25 6.12 17.25 6.12C17.8 7.53 17.45 8.57 17.35 8.83C17.99 9.55 18.38 10.46 18.38 11.58C18.38 15.51 16.04 16.38 13.81 16.63C14.17 16.95 14.49 17.58 14.49 18.55C14.49 19.93 14.48 21.05 14.48 21.44C14.48 21.71 14.66 22.03 15.17 21.93C19.13 20.58 22 16.75 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19C7.92 9.19 8.54 8.56 8.54 7.79C8.54 7.02 7.92 6.4 7.15 6.4C6.38 6.4 5.76 7.02 5.76 7.79C5.76 8.56 6.38 9.19 7.15 9.19M18.04 17.34V13.4C18.04 11.29 16.91 10 15.12 10C13.76 10 12.98 10.75 12.66 11.3V10.17H10.29C10.32 10.84 10.29 17.34 10.29 17.34H12.66V13.33C12.66 13.11 12.68 12.9 12.74 12.75C12.92 12.31 13.32 11.86 14 11.86C14.89 11.86 15.25 12.54 15.25 13.54V17.34H18.04Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path d="M3.5 12H20.5M12 3A14 14 0 0 1 15.5 12A14 14 0 0 1 12 21A14 14 0 0 1 8.5 12A14 14 0 0 1 12 3Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
