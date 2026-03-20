import { useMemo } from "react";
import { generateQRCodeMatrix } from "../core/generator";
import type { QRCodeCoreResult } from "../core/types";

export interface UseQRCodeOptions {
  value: string;
  level?: "L" | "M" | "Q" | "H";
}

export interface UseQRCodeResult extends QRCodeCoreResult {
  error?: Error;
}

const QR_CACHE_LIMIT = 100;
const qrResultCache = new Map<string, UseQRCodeResult>();

export function useQRCode({ value, level }: UseQRCodeOptions): UseQRCodeResult {
  const resolvedLevel = level ?? "M";

  const result = useMemo<UseQRCodeResult>(() => {
    const cacheKey = `${resolvedLevel}::${value}`;
    const cached = qrResultCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    let computed: UseQRCodeResult;
    try {
      computed = generateQRCodeMatrix(value, { level: resolvedLevel });
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      computed = {
        matrix: [],
        version: 0,
        size: 0,
        level: resolvedLevel,
        error,
      };
    }

    qrResultCache.set(cacheKey, computed);
    if (qrResultCache.size > QR_CACHE_LIMIT) {
      const oldestKey = qrResultCache.keys().next().value;
      if (oldestKey) {
        qrResultCache.delete(oldestKey);
      }
    }

    return computed;
  }, [value, resolvedLevel]);

  return result;
}
