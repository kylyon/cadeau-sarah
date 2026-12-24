"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Printer, Copy, Check, MessageCircle, RotateCcw } from "lucide-react";
import { TICKET_GIFT } from "@/data/story";
import { soundscape } from "@/lib/soundscape";

type TicketChoice = "piercing" | "tattoo";

const STORAGE_KEY = "cadeau-sarah-ticket-choice";

const GIFT_MESSAGES: Record<TicketChoice, string> = {
  piercing:
    "On file choisir ton nouveau bijou ensemble dès que tu veux !",
  tattoo:
    "Prêt à t'accompagner pour ta prochaine séance encrée !",
};

const BARCODE_WIDTHS = [3, 1.5, 4, 2, 1.5, 3.5, 1.5, 2.5, 4, 1.5, 3, 2, 4, 1.5, 2.5, 3.5, 1.5, 3];

export function CinemaTicketSection() {
  const [selected, setSelected] = useState<TicketChoice | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "piercing" || saved === "tattoo" ? saved : null;
    } catch {
      return null;
    }
  });
  const [copied, setCopied] = useState(false);

  const handleSelect = (id: TicketChoice) => {
    soundscape.playTicketSelect(id);
    setSelected(id);
    setCopied(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage access errors
    }
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ["#E0463A", "#8FA893", "#FAF5E8", "#182230"],
      disableForReducedMotion: true,
    });
  };

  const selectedTicket = TICKET_GIFT.options.find((o) => o.id === selected);

  const shareText = selectedTicket
    ? `Joyeux Noël ! J'ai choisi mon ticket cadeau : ${selectedTicket.line1} ${selectedTicket.line2} (${selectedTicket.details} — ${selectedTicket.budget}) ! 🎟️🎄`
    : "";

  const handleCopy = async () => {
    if (!shareText) return;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="ticket-gift"
      className="relative min-h-screen bg-[#EAE6DC] px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <div className="no-print text-center">
          <h2 className="font-serif text-3xl font-semibold text-[#1D231E] sm:text-5xl">
            {TICKET_GIFT.title}
          </h2>
          <p className="mt-2.5 text-sm text-[#435245] sm:text-base">
            {TICKET_GIFT.subtitle}
          </p>
        </div>

        {/* Two Cinema-style Tickets */}
        <div className="mt-14 flex flex-col items-center gap-8">
          {TICKET_GIFT.options.map((ticket, index) => {
            const isSelected = selected === ticket.id;
            const isOtherSelected = selected !== null && !isSelected;

            return (
              <motion.div
                key={ticket.id}
                id={isSelected ? "gift-voucher-printable" : undefined}
                initial={{ opacity: 0, y: 28, rotate: index === 0 ? -1.5 : 1.5 }}
                whileInView={{
                  opacity: isOtherSelected ? 0.42 : 1,
                  y: 0,
                  rotate: isSelected ? 0 : index === 0 ? -1.2 : 1.2,
                  scale: isSelected ? 1.03 : isOtherSelected ? 0.96 : 1,
                }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={!isSelected ? { scale: 1.02, rotate: 0 } : undefined}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
                className={`w-full max-w-[600px] ${
                  isOtherSelected ? "no-print" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelect(ticket.id)}
                  className="group relative flex w-full cursor-pointer rounded-xl text-left drop-shadow-[0_18px_30px_rgba(24,34,48,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EAE6DC]"
                >
                  {/* Left Scalloped Dark Ticket Body */}
                  <div className="relative flex-1 rounded-l-xl bg-[#182230] p-3 sm:p-6 overflow-hidden">
                    {/* Subtle satin hover shimmer */}
                    <span
                      aria-hidden="true"
                      className="no-print pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F6D58E]/12 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                    {/* Scalloped left edge dots */}
                    <div
                      aria-hidden
                      className="absolute inset-y-2 -left-2 flex flex-col justify-between"
                    >
                      {Array.from({ length: 7 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-3.5 w-3.5 rounded-full bg-[#EAE6DC]"
                        />
                      ))}
                    </div>

                    {/* Inner Rounded White Border */}
                    <div className="relative flex h-full flex-col justify-between rounded-lg border-2 border-[#FAF5E8]/85 px-3.5 py-3.5 sm:px-7 sm:py-5">
                      {/* 5 Stars */}
                      <div className="flex items-center justify-center gap-1.5 text-[10px] tracking-widest text-[#FAF5E8] sm:text-[11px]">
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                        <span>★</span>
                      </div>

                      {/* Main Bold Cinema Typography */}
                      <div className="my-2.5 text-center sm:my-3">
                        <div
                          className="font-sans text-2xl font-black tracking-tight uppercase leading-none sm:text-5xl"
                          style={{ color: ticket.accent }}
                        >
                          {ticket.line1}
                        </div>
                        <div
                          className="mt-0.5 font-sans text-2xl font-black tracking-tight uppercase leading-none sm:text-5xl"
                          style={{ color: ticket.accent }}
                        >
                          {ticket.line2}
                        </div>
                        <p className="mt-2 text-[11px] font-medium tracking-wide text-[#FAF5E8]/85 sm:mt-2.5 sm:text-sm">
                          {ticket.details}
                        </p>
                      </div>

                      {/* Bottom ADMIT ONE + Budget */}
                      <div className="flex items-center justify-between gap-2 border-t border-[#FAF5E8]/30 pt-2 text-[9px] font-bold tracking-[0.14em] uppercase text-[#FAF5E8] sm:pt-2.5 sm:text-[11px] sm:tracking-[0.18em]">
                        <span>{ticket.kicker}</span>
                        <span className="hidden text-[8px] font-medium tracking-wider text-[#FAF5E8]/55 sm:inline">
                          Avec ton autostoppeur
                        </span>
                        <span className="text-[#F6D58E] shrink-0">{ticket.budget}</span>
                      </div>

                      {/* Stamp overlay when selected */}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 1.5, opacity: 0, rotate: -18 }}
                            animate={{ scale: 1, opacity: 1, rotate: -8 }}
                            exit={{ opacity: 0, transition: { duration: 0.15 } }}
                            transition={{ type: "spring", stiffness: 420, damping: 24 }}
                            className="pointer-events-none absolute top-3 right-3 rounded border-2 border-[#8FA893] bg-[#182230]/90 px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest text-[#8FA893]"
                          >
                            VALIDÉ ✓
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Perforated Tear Line */}
                  <div className="relative flex w-0 flex-col items-center justify-between bg-[#182230]">
                    <span className="-mt-2.5 h-5 w-5 rounded-full bg-[#EAE6DC] z-10" />
                    <div className="my-1 h-full border-l-2 border-dashed border-[#EAE6DC]/70" />
                    <span className="-mb-2.5 h-5 w-5 rounded-full bg-[#EAE6DC] z-10" />
                  </div>

                  {/* Right Cream Barcode Stub */}
                  <div className="relative flex w-20 shrink-0 flex-col items-center justify-between rounded-r-xl bg-[#FAF5E8] py-3.5 pr-3.5 pl-2.5 sm:w-32 sm:py-5 sm:pr-5 sm:pl-3">
                    {/* Scalloped right edge dots */}
                    <div
                      aria-hidden
                      className="absolute inset-y-2 -right-2 flex flex-col justify-between"
                    >
                      {Array.from({ length: 7 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-3.5 w-3.5 rounded-full bg-[#EAE6DC]"
                        />
                      ))}
                    </div>

                    {/* Barcode */}
                    <div className="flex w-full flex-1 flex-col justify-center gap-[3px] px-1">
                      {BARCODE_WIDTHS.map((h, i) => (
                        <div
                          key={i}
                          className="w-full bg-[#182230]"
                          style={{ height: `${h}px` }}
                        />
                      ))}
                    </div>

                    <span className="mt-2 font-mono text-[9px] font-bold tracking-widest text-[#182230]/75">
                      {ticket.code}
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Actions once a ticket is selected */}
        <AnimatePresence>
          {selectedTicket && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="no-print mx-auto mt-10 flex max-w-xl flex-col items-center gap-4 text-center"
            >
              <p className="font-serif text-xl text-[#1D231E]">
                Ticket validé :{" "}
                <strong className="text-[#5F7A63]">
                  {selectedTicket.line1} {selectedTicket.line2}
                </strong>{" "}
                (max 100 €) !
              </p>
              <p className="text-sm italic text-[#435245]">
                {GIFT_MESSAGES[selectedTicket.id]}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#182230] px-5 py-2.5 text-sm font-semibold text-[#FAF5E8] transition-[background-color,transform] duration-150 ease-out hover:bg-[#243246] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] focus-visible:ring-offset-2"
                >
                  <Printer className="h-4 w-4" />
                  Imprimer / PDF
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#182230]/25 bg-[#FAF5E8] px-5 py-2.5 text-sm font-semibold text-[#182230] transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] focus-visible:ring-offset-2"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#5F7A63]" />
                      Copié !
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copier ma réponse
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#5F7A63] bg-[#5F7A63] px-5 py-2.5 text-sm font-semibold text-[#FAF5E8] transition-[background-color,transform] duration-150 ease-out hover:bg-[#4D6551] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Envoyer sur WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    soundscape.playTicketReset();
                    setSelected(null);
                    try {
                      window.localStorage.removeItem(STORAGE_KEY);
                    } catch {
                      // Ignore storage access errors
                    }
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#435245] transition-[color,transform] duration-150 ease-out hover:text-[#1D231E] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] focus-visible:ring-offset-2"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Changer
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
