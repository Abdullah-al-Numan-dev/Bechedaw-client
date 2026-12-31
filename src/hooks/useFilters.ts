"use client";

import { useState } from "react";

export function useFilters() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);

  const set = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setPage(1);
  };
  const entries = Object.entries({ ...values, page: String(page) }).filter(([, value]) => value);

  return { values, set, page, setPage, query: new URLSearchParams(entries).toString() };
}
