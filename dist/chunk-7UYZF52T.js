import { Tooltip } from './chunk-FKV5GFB4.js';
import { IconInfo } from './chunk-2YQJ27PL.js';
import { cn } from './chunk-OLJVOECQ.js';
import { jsx, jsxs } from 'react/jsx-runtime';

function InfoTip({ children, side, className, label = "Mais informa\xE7\xF5es" }) {
  return /* @__PURE__ */ jsx(Tooltip, { side, className: "leading-snug", content: children, children: /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      "aria-label": label,
      onClick: (e) => e.preventDefault(),
      className: cn(
        "inline-flex size-4 shrink-0 cursor-help items-center justify-center rounded-full text-muted-foreground/70 transition-colors",
        "hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
        className
      ),
      children: /* @__PURE__ */ jsx(IconInfo, { size: 13 })
    }
  ) });
}
var labelClass = "text-[12px] font-semibold text-foreground/80";
function FieldLabel({ label, info, htmlFor, as = "label" }) {
  const Tag = as;
  const forProps = as === "label" ? { htmlFor } : {};
  if (!info) {
    return /* @__PURE__ */ jsx(Tag, { ...forProps, className: labelClass, children: label });
  }
  return /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-center gap-1", children: [
    /* @__PURE__ */ jsx(Tag, { ...forProps, title: typeof label === "string" ? label : void 0, className: cn(labelClass, "truncate"), children: label }),
    /* @__PURE__ */ jsx(InfoTip, { children: info })
  ] });
}

export { FieldLabel, InfoTip };
//# sourceMappingURL=chunk-7UYZF52T.js.map
//# sourceMappingURL=chunk-7UYZF52T.js.map