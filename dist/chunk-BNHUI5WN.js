import { fieldClass } from './chunk-PK4J2BHK.js';
import { FieldLabel } from './chunk-7UYZF52T.js';
import { cn } from './chunk-OLJVOECQ.js';
import { jsx, jsxs } from 'react/jsx-runtime';

function TimeInput({ className, label, info, ...props }) {
  const input = /* @__PURE__ */ jsx("input", { type: "time", className: cn(fieldClass, "cursor-pointer", className), ...props });
  if (!label) return input;
  return /* @__PURE__ */ jsxs("div", { className: "flex w-full flex-col gap-1.5", children: [
    /* @__PURE__ */ jsx(FieldLabel, { as: "span", label, info }),
    input
  ] });
}

export { TimeInput };
//# sourceMappingURL=chunk-BNHUI5WN.js.map
//# sourceMappingURL=chunk-BNHUI5WN.js.map