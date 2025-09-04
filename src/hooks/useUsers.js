import { useQuery } from "@tanstack/react-query";
import { searchUsers } from "../api/usersApi";

/**
 * Custom hook to search users via react-query.
 * Exposes refetch for manual invocation.
 */
export function useUserSearch(query, enabled = false) {
    const q = query ?? "";
    return useQuery({
        queryKey: ["users", q],
        queryFn: () => searchUsers(q),
        enabled: enabled && q.length >= 3, // only run when 3+ chars
        staleTime: 1000 * 60 * 2,
        gcTime: 1000 * 60 * 10, // cacheTime renamed to gcTime in v5
        retry: 2,
        refetchOnWindowFocus: false,
    });
}
