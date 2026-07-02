import { useCallback, useState } from "react";
import { searchUsersApi } from "../api/users";
import type { UserProfile } from "../types";

export function useSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<UserProfile[]>([]);
  const [total, setTotal] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  const search = useCallback(async () => {
    const q = query.trim();
    if (!q) return;
    setIsSearching(true);
    try {
      const data = await searchUsersApi(q);
      setResults(data.items);
      setTotal(data.total);
    } catch {
      // ignore
    } finally {
      setIsSearching(false);
    }
  }, [query]);

  return { query, setQuery, results, total, isSearching, search };
}
