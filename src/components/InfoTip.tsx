import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { IconInfo } from "../icons";
import { Tooltip } from "./Tooltip";

export type InfoTipProps = {
    /** Explicação mostrada no hover/foco. Curta: 1 a 3 frases. */
    children: ReactNode;
    side?: "top" | "bottom" | "left" | "right";
    className?: string;
    /** Nome acessível do botão (leitor de tela). */
    label?: string;
};

/**
 * Ícone "i" com a explicação no tooltip. Padrão da suíte Loce pra texto de
 * apoio: a tela mostra só o rótulo e o porquê fica aqui, nunca em parágrafo
 * corrido no meio do formulário. É um botão de verdade pra abrir pelo teclado
 * (foco); o preventDefault no clique evita abrir/fechar um <details> ou focar
 * o campo quando o ícone mora dentro de <summary> ou <label>.
 */
export function InfoTip({ children, side, className, label = "Mais informações" }: InfoTipProps) {
    return (
        <Tooltip side={side} className="leading-snug" content={children}>
            <button
                type="button"
                aria-label={label}
                onClick={(e) => e.preventDefault()}
                className={cn(
                    "inline-flex size-4 shrink-0 cursor-help items-center justify-center rounded-full text-muted-foreground/70 transition-colors",
                    "hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                    className
                )}
            >
                <IconInfo size={13} />
            </button>
        </Tooltip>
    );
}

export type FieldLabelProps = {
    label: ReactNode;
    /** Explicação no "i" ao lado do rótulo. */
    info?: ReactNode;
    htmlFor?: string;
    /** `label` quando há um campo nativo pra associar; `span` nos gatilhos customizados. */
    as?: "label" | "span";
};

const labelClass = "text-[12px] font-semibold text-foreground/80";

/**
 * Rótulo dos campos do ds2. Sem `info` é o rótulo de sempre. Com `info` ganha
 * o "i" e trunca em vez de quebrar linha: rótulo em 2 linhas desalinha campos
 * lado a lado.
 */
export function FieldLabel({ label, info, htmlFor, as = "label" }: FieldLabelProps) {
    const Tag = as;
    const forProps = as === "label" ? { htmlFor } : {};
    if (!info) {
        return <Tag {...forProps} className={labelClass}>{label}</Tag>;
    }
    return (
        <span className="flex min-w-0 items-center gap-1">
            <Tag {...forProps} title={typeof label === "string" ? label : undefined} className={cn(labelClass, "truncate")}>
                {label}
            </Tag>
            <InfoTip>{info}</InfoTip>
        </span>
    );
}
