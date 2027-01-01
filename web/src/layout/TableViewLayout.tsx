import { useState } from "react";
import TablePagination from "@/components/TablePagination";
import PageHeader from "@/components/PageHeader";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const pageSize = 10;

function TableViewLayout<T>({ condition, emptyStateImage, emptyStateTitle, emptyStateDescription, addAction, children, markerContent, search, onSearch, rows, filterKey, filters, status, onClear }: {
    condition: boolean;
    emptyStateImage: string;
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
}) {
    const [page, setPage] = useState(1);
    const [lastFilter, setLastFilter] = useState(filterKey);
    const count = status ? 0 : rows.length;
    const pages = Math.max(1, Math.ceil(count / pageSize));
    const current = lastFilter === filterKey ? Math.min(page, pages) : 1;
    if (lastFilter !== filterKey) setLastFilter(filterKey);
    if (page !== current) setPage(current);
    const start = (current - 1) * pageSize;
    const pagination = { current, pages, onChange: setPage };

    return (
        <>
            <PageHeader title={markerContent}>
                {addAction}
            </PageHeader>
            {condition ? (
                <section className="@container min-w-0 rounded-[18px] bg-card p-4 sm:px-5.5 sm:pt-2 sm:pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 text-xs text-muted-foreground sm:pt-3 sm:text-sm">
                        <label className="flex w-full @sm:max-w-[340px] @sm:flex-1 items-center gap-2.5 rounded-[10px] bg-[#171b29] px-3.5 py-2.5 focus-within:ring-1 focus-within:ring-primary"><Search size={17} /><input className="w-full min-w-0 text-white outline-none" aria-label="Buscar na tabela" placeholder="Buscar na tabela" type="search" value={search} onChange={event => onSearch(event.target.value)} /></label>
                        {pages > 1 && <div className="ml-auto"><TablePagination {...pagination} top /></div>}
                    </div>
                    <div className="flex flex-wrap items-end gap-3 pb-4.5" role="group" aria-label="Filtros da tabela">
                        {filters}
                        {onClear && <Button variant="ghost" type="button" onClick={onClear}>Limpar filtros</Button>}
                    </div>
                    {status ?? (count ? children(rows.slice(start, start + pageSize)) : <p className="pt-9 pb-5 text-center text-sm text-muted-foreground">Nenhum registro corresponde aos filtros.</p>)}
                    {pages > 1 && (
                        <div className="mt-4 border-t pt-4">
                            <TablePagination {...pagination} />
                        </div>
                    )}
                </section>
            ) : (
                <section className="min-w-0 rounded-[18px] bg-card px-6 py-[clamp(30px,5vw,78px)] text-center">
                    <img className="mx-auto mb-5 h-auto max-w-full" src={emptyStateImage} alt="" width="280" height="200" />
                    <h2 className="text-base font-[630] tracking-tight sm:text-lg">{emptyStateTitle}</h2>
                    <p className="mx-auto mt-2 max-w-[390px] text-sm text-muted-foreground">{emptyStateDescription}</p>
                </section>
            )}
        </>
    );
}

export default TableViewLayout;
