import type { FilterStateProps } from "../lib/filter";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";
import { IconClose, IconSpinner } from "../icons";
import { FieldLabel } from "./InfoTip";

/* Base compartilhada por Input, Select e SearchInput: superfície de card com
   borda visível e sombra sutil, pra parecer clicável de longe. */
export const fieldClass = cn(
    "h-9 w-full rounded-xl border border-border bg-card px-3 text-[13px] font-semibold text-foreground",
    "shadow-xs transition-all duration-150",
    "placeholder:font-medium placeholder:text-muted-foreground/70",
    "hover:border-ring/50",
    "focus-visible:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/25",
    "disabled:pointer-events-none disabled:opacity-50"
);

export type InputProps = ComponentProps<"input"> & FilterStateProps & {
    label?: string;
    /** Explicação do campo num ícone "i" ao lado do rótulo (tooltip). */
    info?: ReactNode;
    error?: string;
    /** Texto de apoio abaixo do campo; quando há `error`, o erro o substitui. */
    hint?: ReactNode;
    /** Ação inline ao lado do label (ex.: "Gerar automático"). */
    labelAction?: { label: string; onClick: () => void };
    /** Rótulo curto dentro do campo, à direita (ex.: "R$", "un"). */
    suffix?: ReactNode;
    /** Mostra um botão de limpar dentro do campo. */
    onClear?: () => void;
    loading?: boolean;
};

export function Input({ className, label, info, error, hint, labelAction, suffix, onClear, loading, id, filterActive, ...props }: InputProps) {
    const hasAdornment = suffix || onClear || loading;

    const input = (
        <input
            id={id}
            data-filter-active={filterActive || undefined}
            aria-invalid={!!error || undefined}
            title={filterActive ? "Filtro ativo" : props.title}
            className={cn(
                fieldClass,
                hasAdornment && "pr-12",
                error && "border-destructive focus:border-destructive focus:ring-destructive/20",
                className
            )}
            {...props}
        />
    );

    const field = hasAdornment ? (
        <div className="relative flex w-full min-w-0 items-center">
            {input}
            <div className="absolute right-2 flex items-center gap-1">
                {loading && <IconSpinner size={14} className="animate-spin text-muted-foreground" />}
                {!loading && onClear && (
                    <button
                        type="button"
                        tabIndex={-1}
                        onClick={onClear}
                        className="flex size-5 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
                    >
                        <IconClose size={12} />
                    </button>
                )}
                {suffix && (
                    <span className="rounded-md bg-surface-2 px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">{suffix}</span>
                )}
            </div>
        </div>
    ) : (
        input
    );

    if (!label && !error && !hint) return field;

    return (
        <div className="flex w-full min-w-0 flex-col gap-1.5">
            {label && (
                <div className="flex items-center justify-between gap-2">
                    <FieldLabel label={label} info={info} htmlFor={id} />
                    {labelAction && (
                        <button
                            type="button"
                            onClick={labelAction.onClick}
                            className="shrink-0 cursor-pointer text-[12px] font-semibold text-brand transition-opacity hover:opacity-80"
                        >
                            {labelAction.label}
                        </button>
                    )}
                </div>
            )}
            {field}
            {error ? (
                <span className="text-[12px] font-medium text-destructive">{error}</span>
            ) : hint ? (
                <span className="text-[12px] text-muted-foreground">{hint}</span>
            ) : null}
        </div>
    );
}
