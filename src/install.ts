import { useSyncExternalStore } from "react";

/** Invite d'installation du navigateur (Chrome, Edge, Android). */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<unknown>;
}

let deferred: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();
function setDeferred(next: InstallPromptEvent | null) {
  deferred = next;
  listeners.forEach((notify) => notify());
}

// Écouté dès le chargement : l'invite peut arriver avant le premier rendu.
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  setDeferred(e as InstallPromptEvent);
});
window.addEventListener("appinstalled", () => setDeferred(null));

async function install() {
  const event = deferred;
  if (!event) return;
  await event.prompt();
  await event.userChoice.catch(() => null);
  setDeferred(null);
}

/** La fonction qui installe l'application, ou `null` si le navigateur ne le propose pas. */
export function useInstall(): (() => void) | null {
  const ready = useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => deferred !== null,
  );
  return ready ? () => void install() : null;
}
