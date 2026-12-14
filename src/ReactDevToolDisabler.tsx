import { useEffect } from "react";

function isFunction(value: unknown): value is Function {
  return typeof value === "function";
}

function isObject(value: unknown): value is object {
  return (
    (typeof value === "object" && value !== null) || typeof value === "function"
  );
}

export function ReactDevToolsDisabler(): null {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;

    const hook = window.__REACT_DEVTOOLS_GLOBAL_HOOK__;

    if (!isObject(hook)) return;

    for (const prop in hook) {
      if (prop === "renderers") {
        hook[prop] = new Map();
        continue;
      }

      hook[prop] = isFunction(hook[prop]) ? () => {} : null;
    }
  }, []);

  return null;
}
