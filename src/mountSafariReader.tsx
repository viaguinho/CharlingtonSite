import { StrictMode, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import Safari_01 from "./components/ui/safari-01";

const DESKTOP = "(min-width: 768px)";

function SafariModal({ href, title, onClose }: { href: string; title: string; onClose: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const url = new URL(href, window.location.href);
  const address = url.host + url.pathname + url.search + url.hash;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    rootRef.current?.querySelector<HTMLElement>(".safari-01__light--close")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("button, iframe") ?? []);
        if (!items.length) return;
        const i = items.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length;
        e.preventDefault();
        items[next].focus();
      }
    };
    const mq = window.matchMedia(DESKTOP);
    const onMq = () => { if (!mq.matches) onClose(); };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      ref={rootRef}
      className="safari-modal"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="safari-modal__win">
        <Safari_01 address={address} shareUrl={url.href} src={url.pathname + url.search + url.hash} title={title} onClose={onClose} />
      </div>
    </div>
  );
}

let host: HTMLDivElement | null = null;
let root: ReturnType<typeof createRoot> | null = null;

function close() {
  root?.unmount();
  host?.remove();
  root = null;
  host = null;
}

function open(href: string, title: string) {
  if (host) return;
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  root.render(
    <StrictMode>
      <SafariModal href={href} title={title} onClose={close} />
    </StrictMode>
  );
}

document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = (e.target as Element).closest?.("a[data-safari]") as HTMLAnchorElement | null;
  if (!link || !window.matchMedia(DESKTOP).matches) return;
  e.preventDefault();
  const title = link.closest(".blog-item")?.querySelector(".blog-post-title")?.textContent?.trim() || "Artigo";
  open(link.href, title);
});
