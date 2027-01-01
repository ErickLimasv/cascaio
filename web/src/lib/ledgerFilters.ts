type Movement = {
    date: string;
    amount: string;
    description: string | null;
    establishment: { id: number; name: string } | null;
};

export const defaultMovementFilters = {
    from: "",
    to: "",
    establishment: "",
    sort: "recent",
};

export type MovementFilters = typeof defaultMovementFilters;

function normalizeSearch(value: string) {
    return value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
}

export function matchesSearch(search: string, ...fields: (string | number | null | undefined)[]) {
    return normalizeSearch(fields.join(" ")).includes(normalizeSearch(search.trim()));
}

export function filterMovements<T extends Movement>(items: T[], filters: MovementFilters) {
    return items.filter(item => {
        const date = item.date.slice(0, 10);
        if (filters.from && date < filters.from) return false;
        if (filters.to && date > filters.to) return false;
        if (filters.establishment === "none") return !item.establishment;
        return !filters.establishment || String(item.establishment?.id) === filters.establishment;
    }).sort((a, b) => {
        switch (filters.sort) {
            case "oldest": return a.date.localeCompare(b.date);
            case "highest": return Number(b.amount) - Number(a.amount);
            case "lowest": return Number(a.amount) - Number(b.amount);
            case "description": return (a.description ?? "").localeCompare(b.description ?? "", "pt-BR");
            default: return b.date.localeCompare(a.date);
        }
    });
}

export function establishmentOptions(items: Movement[]) {
    const establishments = new Map<number, string>();
    for (const { establishment } of items) {
        if (establishment) establishments.set(establishment.id, establishment.name);
    }

    return [
        { value: "", label: "Todos" },
        { value: "none", label: "Sem estabelecimento" },
        ...[...establishments].sort((a, b) => a[1].localeCompare(b[1], "pt-BR"))
            .map(([id, name]) => ({ value: String(id), label: name })),
    ];
}
