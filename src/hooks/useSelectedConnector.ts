import { useCallback, useEffect, useState } from "react";
import { browserAPI, isExtensionContext } from "../utils/browserAPI";

const STORAGE_KEY = "selectedConnectorId";

/**
 * Remembers which connector card is open, so the side panel reopens on the
 * same connector. `null` means the card overview is shown.
 */
export function useSelectedConnector() {
  const [selectedId, setSelectedIdState] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(() => !isExtensionContext());

  useEffect(() => {
    // Outside the extension `hydrated` already starts as true.
    if (!isExtensionContext()) return;

    browserAPI.storage.local
      .get([STORAGE_KEY])
      .then((result: Record<string, unknown>) => {
        const stored = result[STORAGE_KEY];
        setSelectedIdState(typeof stored === "string" ? stored : null);
      })
      .catch((err) => console.error("Error loading selected connector:", err))
      .finally(() => setHydrated(true));
  }, []);

  const setSelectedId = useCallback((next: string | null) => {
    setSelectedIdState(next);
    if (!isExtensionContext()) return;
    browserAPI.storage.local
      .set({ [STORAGE_KEY]: next })
      .catch((err) => console.error("Error saving selected connector:", err));
  }, []);

  return { selectedId, setSelectedId, hydrated };
}
