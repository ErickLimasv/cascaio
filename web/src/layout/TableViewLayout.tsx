import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

function TableViewLayout({ condition, emptyStateImage, emptyStateTitle, emptyStateDescription, addAction, children, markerContent, search, onSearch, count, filters, onClear }: {
    condition: boolean;
    emptyStateImage: string;
    emptyStateTitle: string;
    emptyStateDescription: string;
    addAction: React.ReactNode;
    children: React.ReactNode;
    markerContent: React.ReactNode;
    search: string;
    onSearch: (value: string) => void;
    count: number;
    filters: React.ReactNode;
    onClear?: () => void;
}) {
    return (
        <>
            <div className="page-title">
                <h1>{markerContent}</h1>
                {addAction}
            </div>
            {condition ? (
                <section className="surface ledger">
                    <div className="ledger-tools">
                        <label><Search size={17} /><input aria-label="Buscar na tabela" placeholder="Buscar na tabela" type="search" value={search} onChange={event => onSearch(event.target.value)} /></label>
                        <span role="status">{count} {count === 1 ? "registro" : "registros"}</span>
                    </div>
                    <div className="ledger-filters" role="group" aria-label="Filtros da tabela">
                        {filters}
                        {onClear && <Button variant="ghost" type="button" onClick={onClear}>Limpar filtros</Button>}
                    </div>
                    {count ? children : <p className="no-entries">Nenhum registro corresponde aos filtros.</p>}
                </section>
            ) : (
                <section className="surface empty-ledger">
                    <img src={emptyStateImage} alt="" width="280" height="200" />
                    <h2>{emptyStateTitle}</h2>
                    <p>{emptyStateDescription}</p>
                </section>
            )}
        </>
    );
}

export default TableViewLayout;
