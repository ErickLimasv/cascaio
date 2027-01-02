import { useTablePage } from "@/hooks/useTablePage";
import IncomeTypeBadge from "@/components/IncomeTypeBadge";
import { incomeTypes } from "@/lib/incomeTypes";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Ellipsis, Plus, SquarePen, Trash } from "lucide-react";
import LedgerSkeleton from "@/components/loading/LedgerSkeleton";
import TableSkeleton from "@/components/loading/TableSkeleton";
import TableViewLayout from "@/layout/TableViewLayout";
import LedgerCombobox from "@/components/LedgerCombobox";
import MovementTableFilters from "@/components/MovementTableFilters";
import { defaultMovementFilters } from "@/lib/ledgerFilters";

import { useState } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import DeleteDialog from "@/components/DeleteDialog";
import IncomeDialog from "./IncomeDialog";
import { useDeleteIncome } from "@/hooks/useIncomes";
import type { IncomeResponse } from "@/services/incomes";

function Incomes() {
    const { mutate: remove, isPending: isDeleting } = useDeleteIncome();
    const [selected, setSelected] = useState<IncomeResponse | null>(null);
    const navigate = useNavigate();
    const adding = useMatch("/ganhos/adicionar");
    const [editing, setEditing] = useState<IncomeResponse>();

    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState(defaultMovementFilters);
    const [incomeType, setIncomeType] = useState("");
    const [draft, setDraft] = useState({ filters, incomeType });
    const query = useTablePage<IncomeResponse>("incomes", {
        search,
        ...filters,
        incomeType,
    });
    const { data, isPending, isError, isFetching, isPlaceholderData, refetch } =
        query;
    const incomes = data?.items ?? [];
    if (isPending) return <LedgerSkeleton title="Ganhos" />;

    function clearFilters() {
        setDraft({ filters: defaultMovementFilters, incomeType: "" });
    }
    function applyFilters() {
        setFilters(draft.filters); setIncomeType(draft.incomeType);
        query.onPageChange(1);
    }


    const hasFilters =
        search !== "" ||
        incomeType !== "" ||
        filters.from !== "" ||
        filters.to !== "" ||
        filters.establishment !== "" ||
        filters.sort !== defaultMovementFilters.sort;

    return (
        <>
            <TableViewLayout
                condition={
                    incomes.length > 0 || hasFilters || isError || isFetching
                }
                markerContent="Ganhos"

                search={search}
                onSearch={setSearch}
                rows={incomes}
                serverPagination={{
                    current: data?.page ?? 1,
                    pages: data?.pages ?? 1,
                    onChange: query.onPageChange,
                    disabled: isFetching,
                }}
                status={
                    isError ? (
                        <div role="alert">
                            Não foi possível carregar os registros.{" "}
                            <Button variant="outline" onClick={() => refetch()}>
                                Tentar novamente
                            </Button>
                        </div>
                    ) : isPlaceholderData ? (
                        <TableSkeleton columns={["Descrição", "Estabelecimento", "Tipo", "Valor", "Data", ""]} />
                    ) : null
                }
                filterKey={JSON.stringify([search, filters, incomeType])}
                onClear={clearFilters}
                onFiltersOpen={() => setDraft({ filters, incomeType })}
                onApplyFilters={applyFilters}
                filters={
                    <MovementTableFilters
                        filters={draft.filters}
                        onChange={filters => setDraft({ ...draft, filters })}
                        establishments={[
                            { value: "", label: "Todos" },
                            { value: "none", label: "Sem estabelecimento" },
                            ...(data?.establishments ?? []).map(
                                ({ id, name }) => ({
                                    value: String(id),
                                    label: name,
                                }),
                            ),
                        ]}
                    >
                        <LedgerCombobox
                            label="Tipo de ganho"
                            value={draft.incomeType}
                            onChange={incomeType => setDraft({ ...draft, incomeType })}
                            options={[
                                { value: "", label: "Todos" },
                                ...Object.entries(incomeTypes).map(
                                    ([value, { label }]) => ({ value, label }),
                                ),
                            ]}
                        />
                    </MovementTableFilters>
                }
                emptyStateTitle="Nenhum ganho por aqui ainda..."
                emptyStateDescription="Inclua os seus ganhos para acompanhar o dinheiro que está entrando."
                addAction={
                    <Button
                        size="xl"
                        onClick={() => navigate("/ganhos/adicionar")}
                    >
                        <Plus /> Incluir ganho
                    </Button>
                }
            >
                {(items) => (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Descrição</TableHead>
                                <TableHead>Estabelecimento</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead>Valor</TableHead>
                                <TableHead>Data</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {items.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell
                                        data-label="Descrição"
                                        className="capitalize text-gray-400"
                                    >
                                        {item.description || "—"}
                                    </TableCell>
                                    <TableCell
                                        data-label="Estabelecimento"
                                        className="uppercase text-xs"
                                    >
                                        {item.establishment?.name || "—"}
                                    </TableCell>
                                    <TableCell
                                        data-label="Tipo"
                                        className="capitalize"
                                    >
                                        <IncomeTypeBadge
                                            type={item.incomeType}
                                        />
                                    </TableCell>
                                    <TableCell
                                        data-label="Valor"
                                        className="capitalize text-table-positive"
                                    >
                                        {Number(item.amount).toLocaleString(
                                            "pt-BR",
                                            {
                                                style: "currency",
                                                currency: "BRL",
                                            },
                                        )}
                                    </TableCell>
                                    <TableCell
                                        data-label="Data"
                                        className="capitalize text-gray-400"
                                    >
                                        {new Date(item.date).toLocaleDateString(
                                            "pt-BR",
                                            { timeZone: "UTC" },
                                        )}
                                    </TableCell>
                                    <TableCell data-label="">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger
                                                render={
                                                    <Button
                                                        variant="ghost"
                                                        className="size-8"
                                                    >
                                                        <Ellipsis />
                                                        <span className="sr-only">
                                                            Mais opções
                                                        </span>
                                                    </Button>
                                                }
                                            />
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem
                                                    onClick={() =>
                                                        setEditing(item)
                                                    }
                                                >
                                                    <SquarePen />
                                                    Editar
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem
                                                    variant="destructive"
                                                    onClick={() =>
                                                        setSelected(item)
                                                    }
                                                >
                                                    <Trash />
                                                    Excluir
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </TableViewLayout>
            {(adding || editing) && (
                <IncomeDialog
                    income={editing}
                    onClose={() =>
                        editing
                            ? setEditing(undefined)
                            : navigate("/ganhos", { replace: true })
                    }
                />
            )}
            {selected && (
                <DeleteDialog
                    title="Excluir ganho?"
                    description={`Excluir o ganho de ${Number(selected.amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} de ${new Date(selected.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}${selected.description ? ` (${selected.description})` : ""}?`}
                    isPending={isDeleting}
                    onClose={() => setSelected(null)}
                    onConfirm={() =>
                        remove(selected.id, {
                            onSuccess: () => setSelected(null),
                        })
                    }
                />
            )}
        </>
    );
}

export default Incomes;
