import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";
import { fieldClass } from "./Input";
import { FieldLabel } from "./InfoTip";

export type TimeInputProps = Omit<ComponentProps<"input">, "type"> & {
    label?: string;
    /** Explicação do campo num ícone "i" ao lado do rótulo (tooltip). */
    info?: ReactNode;
};

export function TimeInput({ className, label, info, ...props }: TimeInputProps) {
    const input = <input type="time" className={cn(fieldClass, "cursor-pointer", className)} {...props} />;
    if (!label) return input;
    return (
        <div className="flex w-full flex-col gap-1.5">
            <FieldLabel as="span" label={label} info={info} />
            {input}
        </div>
    );
}
