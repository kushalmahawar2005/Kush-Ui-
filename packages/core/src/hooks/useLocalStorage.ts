"use client";

import * as React from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [stored, setStored] = React.useState<T>(initialValue);

  React.useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item != null) setStored(JSON.parse(item) as T);
    } catch {
      /* ignore */
    }
  }, [key]);

  const setValue = React.useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    },
    [key]
  );

  return [stored, setValue] as const;
}
