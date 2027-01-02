import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { api } from "@/services/api";
export type TablePage<T> = {
    items: T[];
    page: number;
    pages: number;
    total: number;
    pageSize: number;
    establishments?: { id: number; name: string }[];
};
export function useTablePage<T>(
    resource: "expenses" | "incomes" | "establishmentsInfo",
    filters: Record<string, string>,
    enabled = true,
) {
    const [search, setSearch] = useState(filters.search);
    useEffect(() => {
        const timer = setTimeout(() => setSearch(filters.search), 350);
        return () => clearTimeout(timer);
    }, [filters.search]);
    const params = { ...filters, search };
    const key = JSON.stringify(params);
    const [selection, setSelection] = useState({ key, page: 1 });
    const page = selection.key === key ? selection.page : 1;
    if (selection.key !== key) setSelection({ key, page: 1 });
    const endpoint = resource === "establishmentsInfo" ? "establishments" : resource;
    const query = useQuery({
        queryKey: [resource, "page", params, page],
        queryFn: async ({ signal }) => {
            const { data } = await api.get<TablePage<T>>(
                `/${endpoint}/page`,
                {
                    params: {
                        ...Object.fromEntries(
                            Object.entries(params).filter(([, v]) => v !== ""),
                        ),
                        page,
                        pageSize: 10,
                    },
                    signal,
                    timeout: 30_000,
                },
            );
            return data;
        },
        enabled,
        placeholderData: keepPreviousData,
        staleTime: 30_000,
        retry: false,
    });
    return {
        ...query,
        onPageChange: (next: number) => setSelection({ key, page: next }),
    };
}
