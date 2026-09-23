"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Loads data on mount and exposes loading/error state plus a reload() for retry buttons.
 * `fetcher` must be stable (module-level function or wrapped in useCallback).
 */
export function useApiData<T>(fetcher: () => Promise<T>, fallbackError = "Failed to load data.") {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    () =>
      fetcher()
        .then((result) => {
          setData(result);
          setError(null);
        })
        .catch((err: unknown) => setError(err instanceof Error ? err.message : fallbackError))
        .finally(() => setLoading(false)),
    [fetcher, fallbackError]
  );

  useEffect(() => {
    run();
  }, [run]);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    return run();
  }, [run]);

  return { data, setData, loading, error, reload };
}
