"use client";

import { useCallback, useEffect, useState } from "react";
import { api, type Meta } from "@/lib/api";

export function useApi<T>(path: string) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<{ path: string; data?: T; meta?: Meta; error?: string }>();

  useEffect(() => {
    let active = true;
    api<T>(path, { auth: true })
      .then(({ data, meta }) => active && setState({ path, data, meta }))
      .catch((error: Error) => active && setState({ path, error: error.message }));
    return () => {
      active = false;
    };
  }, [path, version]);

  const current = state?.path === path ? state : undefined;
  const reload = useCallback(() => setVersion((value) => value + 1), []);
  return { data: current?.data, meta: current?.meta, error: current?.error, reload };
}