/**
 * Shared helpers for native <dialog> top-layer exit animations and light-dismiss
 * fallbacks across browsers (Safari/Firefox) per Modern Web Guidance.
 */

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

/**
 * Closes a modal <dialog> cleanly while preserving exit transitions in browsers
 * lacking native overlay / discrete display transitions.
 */
export async function closeDialogAnimated(
  dialog: HTMLDialogElement | null,
  onAfterClose?: () => void
): Promise<void> {
  if (!dialog || !dialog.open) {
    onAfterClose?.();
    return;
  }

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  dialog.close();
  onAfterClose?.();
}

/**
 * Registers light-dismiss fallback (click outside dialog box) when `closedby`
 * is unsupported and intercepts `cancel` so Esc / backdrop exits animate.
 */
export function attachDialogBehavior(
  dialog: HTMLDialogElement,
  onAfterClose: () => void
): () => void {
  const handleCancel = (event: Event) => {
    event.preventDefault();
    void closeDialogAnimated(dialog, onAfterClose);
  };

  const handleNativeClose = () => {
    dialog.removeAttribute("data-closing");
    onAfterClose();
  };

  const handleBackdropClick = (event: MouseEvent) => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const insideContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!insideContent) {
      void closeDialogAnimated(dialog, onAfterClose);
    }
  };

  dialog.addEventListener("cancel", handleCancel);
  dialog.addEventListener("close", handleNativeClose);
  dialog.addEventListener("click", handleBackdropClick);

  return () => {
    dialog.removeEventListener("cancel", handleCancel);
    dialog.removeEventListener("close", handleNativeClose);
    dialog.removeEventListener("click", handleBackdropClick);
  };
}
