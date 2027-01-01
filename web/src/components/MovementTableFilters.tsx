import LedgerCombobox from "@/components/LedgerCombobox";
import LedgerDatePicker from "@/components/LedgerDatePicker";
import type { MovementFilters } from "@/lib/ledgerFilters";

const sortOptions = [
    { value: "recent", label: "Mais recentes" },
    { value: "oldest", label: "Mais antigos" },
    { value: "highest", label: "Maior valor" },
    { value: "lowest", label: "Menor valor" },
    { value: "description", label: "Descrição (A–Z)" },
];

function MovementTableFilters({ filters, establishments, onChange, children }: {
    filters: MovementFilters;
    establishments: { value: string; label: string }[];
    onChange: (filters: MovementFilters) => void;
    children: React.ReactNode;
}) {
    const invalidPeriod = !!filters.from && !!filters.to && filters.from > filters.to;

    return (
        <>
            <LedgerDatePicker label="Data inicial" value={filters.from} invalid={invalidPeriod}
                onChange={from => onChange({ ...filters, from })} />
            <LedgerDatePicker label="Data final" value={filters.to} invalid={invalidPeriod}
                onChange={to => onChange({ ...filters, to })} />
            <LedgerCombobox label="Estabelecimento" options={establishments}
                value={filters.establishment} onChange={establishment => onChange({ ...filters, establishment })} />
            {children}
            <LedgerCombobox label="Ordenar por" value={filters.sort}
                onChange={sort => onChange({ ...filters, sort })} options={sortOptions} />
            {invalidPeriod && <p className="w-full" role="alert">A data inicial deve ser anterior ou igual à data final.</p>}
        </>
    );
}

export default MovementTableFilters;
