import React from "react";
import { ChevronLeft, ChevronRight, Lock, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import "./safari-01.css";

interface Safari_01Props {
  /** Endereço mostrado na barra (somente leitura): o mesmo link do artigo. */
  address: string;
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
const Safari_01: React.FC<Safari_01Props> = ({ address, src, title, onClose, className }) => {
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
        <div className="safari-01__spacer" aria-hidden="true" />
      </div>
      <div className="safari-01__view">
        <iframe className="safari-01__frame" src={src} title={title} loading="eager" />
      </div>
    </div>
  );
};

export default Safari_01;
