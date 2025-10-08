"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";

type ServerAction<TArgs extends unknown[], TResult> = (
  ...args: TArgs
) => Promise<TResult>;

type Options = {
  successMessage?: string;
  errorMessage?: string;
  showToast?: boolean;
};

export function useServerAction<TArgs extends unknown[], TResult>(
  action: ServerAction<TArgs, TResult>,
  opts: Options = {}
) {
  const [data, setData] = useState<TResult | null>(null);
  const [loading, setLoading] = useState(false);

  const execute = useCallback(
    async (...args: TArgs) => {
      setLoading(true);
      try {
        const result = await action(...args);
        setData(result);

        if (opts.showToast && opts.successMessage) {
          toast.success(opts.successMessage);
        }

        return result;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error("ServerAction Error:", err);

        if (opts.showToast) {
          toast.error(
            err.message || opts.errorMessage || "Ha ocurrido un error"
          );
        }

        return null;
      } finally {
        setLoading(false);
      }
    },
    [action, opts]
  );

  return { execute, data, loading };
}
