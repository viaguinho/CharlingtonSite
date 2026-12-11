import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Link2, Lock, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import "./safari-01.css";

interface Safari_01Props {
  /** Endereço mostrado na barra (somente leitura): o mesmo link do artigo. */
  address: string;
  /** Endereço completo copiado pelo botão de copiar link. */
  shareUrl: string;
  /** Endereço carregado no iframe. */
  src: string;
  title: string;
  onClose: () => void;
  className?: string;
}

/**
 * Janela estilo Safari. Só o botão vermelho é funcional; amarelo, verde,
 * setas e recarregar são decorativos. O endereço não é editável.
 */
const Safari_01: React.FC<Safari_01Props> = ({ address, shareUrl, src, title, onClose, className }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* sem suporte: nada a fazer */ }
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("safari-01", className)}>
      <div className="safari-01__bar">
        <div className="safari-01__lights">
          <button type="button" className="safari-01__light safari-01__light--close" onClick={onClose} aria-label="Fechar artigo" />
          <span className="safari-01__light safari-01__light--min" aria-hidden="true" />
          <span className="safari-01__light safari-01__light--max" aria-hidden="true" />
        </div>
        <div className="safari-01__nav" aria-hidden="true">
          <ChevronLeft size={16} />
          <ChevronRight size={16} />
        </div>
        <div className="safari-01__address" role="textbox" aria-readonly="true" aria-label="Endereço do artigo" title={address}>
          <Lock size={11} aria-hidden="true" />
          <span>{address}</span>
          <RotateCw size={12} className="safari-01__reload" aria-hidden="true" />
        </div>
        <div className="safari-01__tools">
          <button type="button" className={cn("safari-01__copy", copied && "is-copied")} onClick={copy} aria-label={copied ? "Link copiado" : "Copiar link do artigo"} title="Copiar link">
            {copied ? <Check size={15} /> : <Link2 size={15} />}
          </button>
          <span className="safari-01__toast" role="status" aria-live="polite">{copied ? "Link copiado" : ""}</span>
        </div>
      </div>
      <div className="safari-01__view">
        <iframe className="safari-01__frame" src={src} title={title} loading="eager" />
      </div>
    </div>
  );
};

export default Safari_01;
