"use client";

import { useSyncExternalStore } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "chamak_privacy_notice_ack";
const CHANGE_EVENT = "chamak-privacy-ack-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function PrivacyNotice() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // ignore storage restrictions
    }
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy Notice"
      className="fixed bottom-20 left-4 z-30 hidden max-w-xs rounded-sm border border-[#DEDAD1] bg-[#FFFFFF] p-3.5 text-xs text-[#77756F] shadow-md sm:bottom-6 sm:left-6 sm:block"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="leading-relaxed">
          We only use essential browser storage for your booking form state and
          slot preferences — no third-party ad trackers.
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss privacy notice"
          className="shrink-0 cursor-pointer rounded-sm p-1 text-[#22211F] hover:bg-[#EAE7DF]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
