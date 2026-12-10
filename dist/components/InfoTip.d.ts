import * as react from 'react';
import { ReactNode } from 'react';

type InfoTipProps = {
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
declare function InfoTip({ children, side, className, label }: InfoTipProps): react.JSX.Element;
type FieldLabelProps = {
    label: ReactNode;
    /** Explicação no "i" ao lado do rótulo. */
    info?: ReactNode;
    htmlFor?: string;
    /** `label` quando há um campo nativo pra associar; `span` nos gatilhos customizados. */
    as?: "label" | "span";
};
/**
 * Rótulo dos campos do ds2. Sem `info` é o rótulo de sempre. Com `info` ganha
 * o "i" e trunca em vez de quebrar linha: rótulo em 2 linhas desalinha campos
 * lado a lado.
 */
declare function FieldLabel({ label, info, htmlFor, as }: FieldLabelProps): react.JSX.Element;

export { FieldLabel, type FieldLabelProps, InfoTip, type InfoTipProps };
