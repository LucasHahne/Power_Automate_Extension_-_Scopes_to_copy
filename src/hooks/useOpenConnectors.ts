import { useCallback, useEffect, useState } from "react";
import { browserAPI, isExtensionContext } from "../utils/browserAPI";

const STORAGE_KEY = "openConnectorIds";

/**
 * Remembers which connectors are open, so the side panel reopens with the
 * same connectors expanded. Several connectors can be open at once; the most
 * recently opened one comes first.
 */
export function useOpenConnectors() {
  const [openIds, setOpenIdsState] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(() => !isExtensionContext());

  useEffect(() => {
    // Outside the extension `hydrated` already starts as true.
    if (!isExtensionContext()) return;

    browserAPI.storage.local
      .get([STORAGE_KEY])
      .then((result: Record<string, unknown>) => {
        const stored = result[STORAGE_KEY];
        setOpenIdsState(
          Array.isArray(stored)
            ? stored.filter((id): id is string => typeof id === "string")
            : [],
        );
      })
      .catch((err) => console.error("Error loading open connectors:", err))
      .finally(() => setHydrated(true));
  }, []);

  const update = useCallback((fn: (prev: string[]) => string[]) => {
    setOpenIdsState((prev) => {
      const next = fn(prev);
      if (isExtensionContext()) {
        browserAPI.storage.local
          .set({ [STORAGE_KEY]: next })
          .catch((err) => console.error("Error saving open connectors:", err));
      }
      return next;
    });
  }, []);

  const open = useCallback(
    (id: string) =>
      update((prev) => (prev.includes(id) ? prev : [id, ...prev])),
    [update],
  );
  const close = useCallback(
    (id: string) => update((prev) => prev.filter((x) => x !== id)),
    [update],
  );
  const toggle = useCallback(
    (id: string) =>
      update((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev],
      ),
    [update],
  );
  const closeAll = useCallback(() => update(() => []), [update]);

  return { openIds, open, close, toggle, closeAll, hydrated };
}
