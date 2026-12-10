import * as react from 'react';
import { ComponentProps, ReactNode } from 'react';

type TimeInputProps = Omit<ComponentProps<"input">, "type"> & {
    label?: string;
    /** Explicação do campo num ícone "i" ao lado do rótulo (tooltip). */
    info?: ReactNode;
};
declare function TimeInput({ className, label, info, ...props }: TimeInputProps): react.JSX.Element;

export { TimeInput, type TimeInputProps };
