import { COMPANY_PHONE } from "@/lib/company";

const whatsappUrl = `https://wa.me/91${COMPANY_PHONE}?text=${encodeURIComponent(
  "Hello Radhekrishna Hardware and Paints, I would like to enquire about your products.",
)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp at ${COMPANY_PHONE}`}
      className="fixed bottom-5 right-4 z-[90] flex items-center gap-2 rounded-full bg-[#25D366] py-1.5 pl-1.5 pr-4 text-white shadow-lg transition-transform duration-200 hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full">
        <svg
          viewBox="0 0 32 32"
          className="h-9 w-9"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.04 3C8.86 3 3.03 8.82 3.03 15.99c0 2.29.6 4.52 1.74 6.49L2.93 29.2l6.9-1.81a12.98 12.98 0 0 0 6.21 1.58h.01c7.17 0 13-5.82 13-12.99A12.9 12.9 0 0 0 25.24 6.8 12.93 12.93 0 0 0 16.04 3Zm0 23.78h-.01a10.8 10.8 0 0 1-5.5-1.5l-.39-.23-4.1 1.07 1.09-3.99-.26-.41a10.75 10.75 0 0 1-1.65-5.73c0-5.96 4.86-10.81 10.83-10.81 2.89 0 5.61 1.13 7.65 3.17a10.73 10.73 0 0 1 3.17 7.65c0 5.96-4.86 10.78-10.83 10.78Zm5.93-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.33-.84 1.06-1.03 1.28-.19.21-.38.24-.7.08-.33-.16-1.37-.51-2.62-1.61a9.8 9.8 0 0 1-1.81-2.25c-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.32-.54.11-.22.06-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.79 2.19-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.38Z" />
        </svg>
      </span>
      <span className="font-inter text-sm font-semibold tracking-wide sm:text-base">
        {COMPANY_PHONE}
      </span>
    </a>
  );
}
