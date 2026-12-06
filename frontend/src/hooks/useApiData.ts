"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import { AUTH_EXPIRED_EVENT } from "@/services/api";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();
const CACHE_TTL_MS = 60000; // 60 seconds

if (typeof window !== "undefined") {
  window.addEventListener(AUTH_EXPIRED_EVENT, () => memoryCache.clear());
  window.addEventListener("careersync:clear-cache", () => memoryCache.clear());
}

/** Clear client-side API data cache (e.g. after assessment or profile updates). */
export function clearApiCache(prefix?: string) {
  if (!prefix) {
    memoryCache.clear();
    return;
  }
  for (const key of memoryCache.keys()) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }
}

/**
 * Loads data with instant Stale-While-Revalidate caching.
 * If cached data exists, it renders immediately without showing full-page loading spinners,
 * and revalidates in the background.
 */
export function useApiData<T>(
  fetcher: () => Promise<T>,
  fallbackError = "Failed to load data.",
  cacheKey?: string
) {
  const key = cacheKey || fetcher.name || fetcher.toString().slice(0, 120);
  const cached = memoryCache.get(key) as CacheEntry<T> | undefined;

  const [data, setData] = useState<T | null>(cached ? cached.data : null);
  const [loading, setLoading] = useState<boolean>(!cached);
  const [error, setError] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const fetchData = useCallback(() => {
    return fetcher()
      .then((result) => {
        memoryCache.set(key, { data: result, timestamp: Date.now() });
        if (isMountedRef.current) {
          setData(result);
          setError(null);
        }
        return result;
      })
      .catch((err: unknown) => {
        if (isMountedRef.current) {
          setError(err instanceof Error ? err.message : fallbackError);
        }
      })
      .finally(() => {
        if (isMountedRef.current) {
          setLoading(false);
        }
      });
  }, [fetcher, fallbackError, key]);

  useEffect(() => {
    // If not cached or stale, revalidate in the background
    const currentCached = memoryCache.get(key) as CacheEntry<T> | undefined;
    const isFresh =
      currentCached !== undefined && Date.now() - currentCached.timestamp < CACHE_TTL_MS;
    if (!isFresh) {
      fetchData();
    }
  }, [key, fetchData]);

  const setSyncedData = useCallback(
    (updater: React.SetStateAction<T | null>) => {
      setData((prev) => {
        const nextVal = typeof updater === "function" ? (updater as (prev: T | null) => T | null)(prev) : updater;
        if (nextVal !== null) {
          memoryCache.set(key, { data: nextVal, timestamp: Date.now() });
        } else {
          memoryCache.delete(key);
        }
        return nextVal;
      });
    },
    [key]
  );

  const reload = useCallback(() => {
    setLoading(true);
    return fetchData();
  }, [fetchData]);

  return { data, setData: setSyncedData, loading, error, reload };
}
