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

    return (
        <>
            <LedgerDatePicker from={filters.from} to={filters.to}
                onChange={(from, to) => onChange({ ...filters, from, to })} />
            <LedgerCombobox label="Estabelecimento" options={establishments}
                value={filters.establishment} onChange={establishment => onChange({ ...filters, establishment })} />
            {children}
            <LedgerCombobox label="Ordenar por" value={filters.sort}
                onChange={sort => onChange({ ...filters, sort })} options={sortOptions} />
        </>
    );
}

export default MovementTableFilters;
