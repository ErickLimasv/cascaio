import { useState } from "react";
import TablePagination from "@/components/TablePagination";
import PageHeader from "@/components/PageHeader";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import DialogFormFooter from "@/components/DialogFormFooter";

const pageSize = 10;

function TableViewLayout<T>({
    condition,
    emptyStateTitle,
    emptyStateDescription,
    addAction,
    children,
    markerContent,
    search,
    onSearch,
    rows,
    filterKey,
    filters,
    status,
    onClear,
    onFiltersOpen,
    onApplyFilters,
    serverPagination,
}: {
    serverPagination?: {
        current: number;
        pages: number;
        onChange: (page: number) => void;
        disabled?: boolean;
    };
    condition: boolean;
    emptyStateTitle: string;
    emptyStateDescription: string;
    addAction: React.ReactNode;
    children: (items: T[]) => React.ReactNode;
    markerContent: React.ReactNode;
    search: string;
    onSearch: (value: string) => void;
    rows: T[];
    filterKey: string;
    filters: React.ReactNode;
    status?: React.ReactNode;
    onClear?: () => void;
    onFiltersOpen: () => void;
    onApplyFilters: () => void;
}) {
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [lastFilter, setLastFilter] = useState(filterKey);
    const count = status ? 0 : rows.length;
    const pages =
        serverPagination?.pages ?? Math.max(1, Math.ceil(count / pageSize));
    const current = lastFilter === filterKey ? Math.min(page, pages) : 1;
    if (lastFilter !== filterKey) setLastFilter(filterKey);
    if (page !== current) setPage(current);
    const start = (current - 1) * pageSize;
    const pagination = serverPagination ?? {
        current,
        pages,
        onChange: setPage,
    };

    return (
        <>
            <PageHeader title={markerContent}>{addAction}</PageHeader>
            {condition ? (
                <section className="@container min-w-0 rounded-[18px] bg-card p-4 sm:px-5.5 sm:pt-2 sm:pb-4">
                    <div className="flex items-center gap-3 pb-3 text-xs text-muted-foreground sm:pt-3 sm:text-sm">
                        <label className="flex min-w-0 max-w-[340px] flex-1 items-center gap-2.5 rounded-[10px] bg-[#171b29] px-3.5 py-2.5 focus-within:ring-1 focus-within:ring-primary">
                            <Search size={17} />
                            <input
                                className="w-full min-w-0 text-white outline-none"
                                aria-label="Buscar na tabela"
                                placeholder="Buscar na tabela"
                                type="search"
                                value={search}
                                onChange={(event) =>
                                    onSearch(event.target.value)
                                }
                            />
                        </label>
                        <Dialog open={filtersOpen} onOpenChange={open => {
                            if (open) onFiltersOpen();
                            setFiltersOpen(open);
                        }}>
                            <DialogTrigger render={<Button variant="outline" className="shrink-0" />}>
                                <SlidersHorizontal aria-hidden="true" /> Filtros
                            </DialogTrigger>
                            <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-xl">
                                <DialogHeader>
                                    <DialogTitle>Filtros da tabela</DialogTitle>
                                    <DialogDescription>Escolha os critérios e aplique para atualizar os registros.</DialogDescription>
                                </DialogHeader>
                                <form className="grid gap-6" onSubmit={event => {
                                    event.preventDefault();
                                    onApplyFilters();
                                    setFiltersOpen(false);
                                }}>
                                    <div className="flex flex-wrap items-end gap-3 [&>label]:w-auto [&>label]:flex-[1_1_calc(50%_-_12px)] [&>div]:flex-[1_1_calc(50%_-_12px)]">
                                        {filters}
                                    </div>
                                    <DialogFormFooter onClear={onClear}>
                                            <Button type="submit">Aplicar filtros <SlidersHorizontal /></Button>
                                    </DialogFormFooter>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                    {pages > 1 && <div className="flex justify-end pb-3"><TablePagination {...pagination} top /></div>}
                    {status ??
                        (count ? (
                            children(
                                serverPagination
                                    ? rows
                                    : rows.slice(start, start + pageSize),
                            )
                        ) : (
                            <p className="pt-9 pb-5 text-center text-sm text-muted-foreground">
                                Nenhum registro corresponde aos filtros.
                            </p>
                        ))}
                    {pages > 1 && (
                        <div className="mt-4 border-t pt-4">
                            <TablePagination {...pagination} />
                        </div>
                    )}
                </section>
            ) : (
                <section className="min-w-0 rounded-[18px] bg-card px-6 py-[clamp(30px,5vw,78px)] text-center">
                    <h2 className="text-base font-[630] tracking-tight sm:text-lg">
                        {emptyStateTitle}
                    </h2>
                    <p className="mx-auto mt-2 max-w-[390px] text-sm text-muted-foreground">
                        {emptyStateDescription}
                    </p>
                </section>
            )}
        </>
    );
}

export default TableViewLayout;
