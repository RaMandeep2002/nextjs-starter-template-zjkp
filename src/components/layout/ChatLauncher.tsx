"use client";

import { useEffect, useState } from "react";
import { MessagesSquare } from "lucide-react";

type SalesIQWindow = Window & {
  $zoho?: {
    salesiq?: { floatwindow?: { visible: (state: "show" | "hide") => void } };
  };
};

type ChatState = { title: string; unread: string };

/**
 * Our own button for the Zoho SalesIQ chat. Zoho's button stays in the DOM but
 * is hidden in globals.css; this mirrors its status text and unread count, so
 * both remain controlled from the SalesIQ dashboard. Renders nothing until
 * Zoho's button exists, so it never shows when chat is unavailable.
 */
export function ChatLauncher() {
  const [chat, setChat] = useState<ChatState | null>(null);

  useEffect(() => {
    let source: Element | null = null;

    const sync = () => {
      const title = document
        .getElementById("zsiq_maintitle")
        ?.textContent?.trim()
        .replace(/!$/, "");
      const badge = document.getElementById("zsiq_unreadcnt");
      const unread =
        badge && badge.style.display !== "none"
          ? (badge.textContent?.trim() ?? "")
          : "";
      setChat((prev) => {
        if (!title) return null;
        return prev?.title === title && prev.unread === unread
          ? prev
          : { title, unread };
      });
    };

    const inner = new MutationObserver(sync);
    const attach = () => {
      const next = document.querySelector(".zsiq_floatmain");
      if (next === source) return;
      source = next;
      inner.disconnect();
      if (next) {
        inner.observe(next, {
          subtree: true,
          childList: true,
          characterData: true,
          attributes: true,
          attributeFilter: ["style"],
        });
      }
      sync();
    };

    // Zoho adds its button as a direct child of <body>.
    const outer = new MutationObserver(attach);
    outer.observe(document.body, { childList: true });
    attach();

    return () => {
      outer.disconnect();
      inner.disconnect();
    };
  }, []);

  if (!chat) return null;

  const online = !/offline|away/i.test(chat.title);

  return (
    <button
      type="button"
      onClick={() =>
        (window as SalesIQWindow).$zoho?.salesiq?.floatwindow?.visible("show")
      }
      aria-label={`${chat.title}. Open live chat${
        chat.unread ? `, ${chat.unread} unread` : ""
      }`}
      // Sits beside the WhatsApp circle, like the site's pill + circle CTAs.
      className="fixed bottom-6 right-[78px] z-40 flex h-12 min-w-12 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand text-[15px] text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:pl-4 sm:pr-5"
    >
      <span className="relative">
        <MessagesSquare size={20} strokeWidth={1.75} aria-hidden="true" />
        <span
          aria-hidden="true"
          className={`absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-brand ${
            online ? "bg-[#4ade80]" : "bg-white/60"
          }`}
        />
      </span>
      <span className="hidden sm:inline">{chat.title}</span>
      {chat.unread && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#ffd02f] px-1 text-xs font-medium text-[#1f1b16]"
        >
          {chat.unread}
        </span>
      )}
    </button>
  );
}
