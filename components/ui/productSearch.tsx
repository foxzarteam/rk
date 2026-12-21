"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mic, Search } from "lucide-react";
import { FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";

import { searchProducts } from "@/lib/productSearch";
import { formatCurrency } from "@/lib/utils";

type SpeechRecognitionResultEvent = {
  results: { [index: number]: { [index: number]: { transcript: string } } };
};

type SpeechRecognitionInstance = {
  lang: string;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

export default function ProductSearch({
  initialQuery = "",
  onSearch,
  className = "",
}: {
  initialQuery?: string;
  onSearch?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState("");

  const matches = useMemo(
    () => (query.trim() ? searchProducts(query).slice(0, 6) : []),
    [query],
  );

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      recognitionRef.current?.stop();
    };
  }, []);

  const goToResults = (value: string) => {
    const term = value.trim();
    setOpen(false);
    onSearch?.();
    router.push(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    goToResults(query);
  };

  const startVoiceSearch = () => {
    const speechWindow = window as typeof window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const Recognition =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

    if (!Recognition) {
      setVoiceMessage("Voice search is not supported in this browser. Please type to search.");
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim() ?? "";
      if (!transcript) return;
      setQuery(transcript);
      goToResults(transcript);
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setVoiceMessage("Could not hear you. Please try again or type to search.");
    };
    recognitionRef.current = recognition;
    setVoiceMessage("");
    setListening(true);
    recognition.start();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form
        role="search"
        onSubmit={submit}
        className="flex h-12 items-center gap-2 rounded-md border border-[#D9DDE3] bg-white px-3 shadow-sm focus-within:border-[#0B3D91]"
      >
        <button type="submit" aria-label="Search products" className="shrink-0 text-[#6C7275]">
          <Search className="h-5 w-5" aria-hidden="true" />
        </button>
        <label htmlFor={inputId} className="sr-only">
          Search products
        </label>
        <input
          id={inputId}
          type="search"
          name="q"
          value={query}
          autoComplete="off"
          placeholder="Search for"
          role="combobox"
          aria-expanded={open && query.trim().length > 0}
          aria-controls={listId}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
          className="h-full min-w-0 flex-1 bg-transparent font-inter text-base text-[#141718] outline-none placeholder:text-[#6C7275] [&::-webkit-search-cancel-button]:cursor-pointer"
        />
        <button
          type="button"
          onClick={startVoiceSearch}
          aria-label={listening ? "Stop voice search" : "Search by voice"}
          aria-pressed={listening}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${listening ? "bg-[#E6F4EA]" : ""}`}
        >
          <Mic className={`h-6 w-6 ${listening ? "animate-pulse text-[#D93025]" : "text-[#0F9D58]"}`} aria-hidden="true" />
        </button>
      </form>

      {voiceMessage && (
        <p role="status" className="mt-1 px-1 font-inter text-xs text-[#6C7275]">
          {voiceMessage}
        </p>
      )}

      {open && query.trim() && (
        <div
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-50 mt-1 max-h-80 overflow-y-auto rounded-md border border-[#E8ECEF] bg-white shadow-lg"
        >
          {matches.length > 0 ? (
            matches.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                role="option"
                aria-selected={false}
                onClick={() => {
                  setOpen(false);
                  onSearch?.();
                }}
                className="flex items-center gap-3 border-b border-[#F3F5F7] px-3 py-2 hover:bg-[#F3F5F7]"
              >
                <span className="relative h-11 w-11 shrink-0 bg-white">
                  <Image
                    src={product.image.src}
                    alt=""
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-inter text-sm text-[#141718]">
                    {product.name}
                  </span>
                  <span className="block font-inter text-xs font-semibold text-[#0B3D91]">
                    {formatCurrency(product.price)}
                  </span>
                </span>
              </Link>
            ))
          ) : (
            <p className="px-3 py-3 font-inter text-sm text-[#6C7275]">
              No products found for “{query.trim()}”.
            </p>
          )}
          <button
            type="button"
            onClick={() => goToResults(query)}
            className="block w-full px-3 py-2.5 text-left font-inter text-sm font-semibold text-[#0B3D91] hover:bg-[#F3F5F7]"
          >
            See all results for “{query.trim()}”
          </button>
        </div>
      )}
    </div>
  );
}
