const WA_NUMBER = "254701628834";
const WA_MSG = encodeURIComponent(
  "Hello Aries Cleaning Services, I'd like to book a cleaning."
);

export const WHATSAPP_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-glow animate-float hover:scale-110 transition-transform"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.27c-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.18.28-.72.9-.88 1.08-.16.18-.32.21-.6.07-.28-.14-1.18-.43-2.25-1.39-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.49.14-.16.18-.28.28-.46.1-.18.05-.35-.02-.49-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48l-.54-.01c-.18 0-.49.07-.74.35-.26.28-.97.95-.97 2.32s.99 2.69 1.13 2.87c.14.18 1.96 2.99 4.74 4.19.66.29 1.18.46 1.58.59.66.21 1.27.18 1.74.11.53-.08 1.65-.67 1.88-1.33.23-.66.23-1.22.16-1.33-.07-.11-.25-.18-.53-.32zM16.03 5.33c-5.89 0-10.67 4.78-10.67 10.67 0 1.88.49 3.71 1.42 5.33L5.33 26.67l5.5-1.43a10.6 10.6 0 0 0 5.2 1.34h.01c5.89 0 10.67-4.78 10.67-10.67 0-2.85-1.11-5.53-3.13-7.55a10.62 10.62 0 0 0-7.55-3.13zm0 19.46h-.01a8.79 8.79 0 0 1-4.49-1.23l-.32-.19-3.27.85.87-3.18-.21-.33a8.79 8.79 0 0 1-1.35-4.71c0-4.86 3.95-8.81 8.81-8.81 2.35 0 4.56.92 6.22 2.58a8.74 8.74 0 0 1 2.58 6.22c0 4.86-3.95 8.8-8.83 8.8z" />
      </svg>
    </a>
  );
}
