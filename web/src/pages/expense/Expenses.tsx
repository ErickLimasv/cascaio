import { useExpensesTypes } from "@/hooks/useExpenses";
import { useTablePage } from "@/hooks/useTablePage";
import { expenseTypeColor } from "@/lib/expenseTypeColors";
import ExpenseClassificationBadge from "@/components/ExpenseClassificationBadge";
import { expenseClassifications } from "@/lib/expenseClassifications";
import { Badge } from "@/components/ui/badge";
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
import DeleteDialog from "@/components/DeleteDialog";
import { useDeleteExpense } from "@/hooks/useExpenses";
import { Ellipsis, Plus, SquarePen, Trash } from "lucide-react";
import LedgerSkeleton from "@/components/loading/LedgerSkeleton";
import TableSkeleton from "@/components/loading/TableSkeleton";
import TableViewLayout from "@/layout/TableViewLayout";
import LedgerCombobox from "@/components/LedgerCombobox";
import MovementTableFilters from "@/components/MovementTableFilters";
import { defaultMovementFilters } from "@/lib/ledgerFilters";
import { useNavigate } from "react-router-dom";
import ExpenseDialog from "./ExpenseDialog";
import { useState } from "react";
import type { ExpenseResponse } from "@/services/expenses";

function Expenses() {
    const navigate = useNavigate();
    const { mutate: remove, isPending: isDeleting } = useDeleteExpense();
    const [selected, setSelected] = useState<ExpenseResponse | null>(null);
    const [expenseToEdit, setExpenseToEdit] = useState<ExpenseResponse | null>(
        null,
    );

    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState(defaultMovementFilters);
    const [classification, setClassification] = useState("");
    const [expenseType, setExpenseType] = useState("");
    const [draft, setDraft] = useState({ filters, classification, expenseType });
    const { data: expenseTypes = [] } = useExpensesTypes();
    const query = useTablePage<ExpenseResponse>("expenses", {
        search,
        ...filters,
        classification,
        expenseType,
    });
    const { data, isPending, isError, isFetching, isPlaceholderData, refetch } =
        query;
    const expenses = data?.items ?? [];
    if (isPending) return <LedgerSkeleton title="Gastos" />;

    function clearFilters() {
        setDraft({ filters: defaultMovementFilters, classification: "", expenseType: "" });
    }
    function applyFilters() {
        setFilters(draft.filters); setClassification(draft.classification); setExpenseType(draft.expenseType);
        query.onPageChange(1);
    }


    const hasFilters =
        search !== "" ||
        classification !== "" ||
        expenseType !== "" ||
        filters.from !== "" ||
        filters.to !== "" ||
        filters.establishment !== "" ||
        filters.sort !== defaultMovementFilters.sort;

    return (
        <ExpenseDialog
            expense={expenseToEdit}
            onCloseEdit={() => setExpenseToEdit(null)}
        >
            <TableViewLayout
                condition={
                    expenses.length > 0 || hasFilters || isError || isFetching
                }
                markerContent="Gastos"

                search={search}
                onSearch={setSearch}
                rows={expenses}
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
                        <TableSkeleton columns={["Descrição", "Estabelecimento", "Valor", "Parcelas", "Tipo", "Classificação", "Data", ""]} />
                    ) : null
                }
                filterKey={JSON.stringify([
                    search,
                    filters,
                    classification,
                    expenseType,
                ])}
                onClear={clearFilters}
                onFiltersOpen={() => setDraft({ filters, classification, expenseType })}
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
                            label="Classificação"
                            value={draft.classification}
                            onChange={classification => setDraft({ ...draft, classification })}
                            options={[
                                { value: "", label: "Todas" },
                                ...Object.entries(expenseClassifications).map(
                                    ([value, { label }]) => ({ value, label }),
                                ),
                            ]}
                        />
                        <LedgerCombobox
                            label="Tipo de gasto"
                            value={draft.expenseType}
                            onChange={expenseType => setDraft({ ...draft, expenseType })}
                            options={[
                                { value: "", label: "Todos" },
                                ...expenseTypes.map(({ id, name }) => ({
                                    value: String(id),
                                    label: name,
                                })),
                            ]}
                        />
                    </MovementTableFilters>
                }
                emptyStateTitle="Nenhum gasto por aqui ainda..."
                emptyStateDescription="Inclua os seus gastos para ver onde o seu dinheiro está indo."
                addAction={
                    <Button
                        size="xl"
                        onClick={() => navigate("/gastos/adicionar")}
                    >
                        <Plus /> Incluir gasto
                    </Button>
                }
            >
                {(items) => (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Descrição</TableHead>
                                <TableHead>Estabelecimento</TableHead>
                                <TableHead>Valor</TableHead>
                                <TableHead>Parcelas</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead>Classificação</TableHead>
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
                                        data-label="Valor"
                                        className={
                                            expenseClassifications[
                                                item.classification
                                            ].valueColor
                                        }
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
                                        data-label="Parcelas"
                                        className="text-gray-400"
                                    >
                                        {item.installmentCount ?? "-"}
                                    </TableCell>
                                    <TableCell
                                        data-label="Tipo"
                                        className="capitalize"
                                    >
                                        <Badge
                                            variant="outline"
                                            className="text-gray-300"
                                            style={{
                                                backgroundColor:
                                                    `color-mix(in oklch, ${expenseTypeColor(
                                                        item.expenseType.name,
                                                    )} 10%, transparent)`,
                                                borderColor:
                                                    `color-mix(in oklch, ${expenseTypeColor(
                                                        item.expenseType.name,
                                                    )} 40%, transparent)`,
                                            }}
                                        >
                                            {item.expenseType.name}
                                        </Badge>
                                    </TableCell>
                                    <TableCell data-label="Classificação">
                                        <ExpenseClassificationBadge
                                            classification={item.classification}
                                        />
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
                                                        setExpenseToEdit(item)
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
            {selected && (
                <DeleteDialog
                    title="Excluir gasto?"
                    description={`Excluir o gasto de ${Number(selected.amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} de ${new Date(selected.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })} (${selected.description || selected.expenseType.name})?`}
                    isPending={isDeleting}
                    onClose={() => setSelected(null)}
                    onConfirm={() =>
                        remove(selected.id, {
                            onSuccess: () => setSelected(null),
                        })
                    }
                />
            )}
        </ExpenseDialog>
    );
}

export default Expenses;
