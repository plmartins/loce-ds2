import * as react from 'react';
import { ComponentProps, ReactNode, Ref } from 'react';

type TextareaProps = Omit<ComponentProps<"textarea">, "onChange"> & {
    label?: string;
    /** Explicação do campo num ícone "i" ao lado do rótulo (tooltip). */
    info?: ReactNode;
    loading?: boolean;
    error?: string;
    autoResize?: boolean;
    /** Alça vertical própria do DS. Disponível quando autoResize=false. */
    resizable?: boolean;
    onSubmit?: () => void;
    /** Recebe o valor direto (não o evento), como no ds1. */
    onChange?: (value: string) => void;
    ref?: Ref<HTMLTextAreaElement>;
};
declare function Textarea({ className, label, info, loading, error, autoResize, resizable, onSubmit, onChange, ref, id, ...props }: TextareaProps): react.JSX.Element;

export { Textarea, type TextareaProps };
