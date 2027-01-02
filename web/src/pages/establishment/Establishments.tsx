import { useTablePage } from "@/hooks/useTablePage";
import type { EstablishmentInfoResponse } from "@/services/establishments";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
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
import LedgerDatePicker from "@/components/LedgerDatePicker";
import LedgerCombobox from "@/components/LedgerCombobox";

import { lazy, Suspense, useState } from "react";
import { useMatch, useNavigate, useParams } from "react-router-dom";
import DeleteDialog from "@/components/DeleteDialog";
import {
    useEstablishmentById,
    useDeleteEstablishment,
} from "@/hooks/useEstablishments";
import type { EstablishmentResponse } from "@/services/establishments";

const EstablishmentDialog = lazy(() => import("./EstablishmentDialog"));

function Establishments() {
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    // O navegador envia anos parciais como 0002 e 0020 durante a digitação.
    const incomplete = [from, to].some(
        (date) => date && !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(date),
    );
    const inverted = !!from && !!to && from > to;
    const { mutate: remove, isPending: isDeleting } = useDeleteEstablishment();
    const [selected, setSelected] = useState<EstablishmentResponse | null>(
        null,
    );
    const navigate = useNavigate();
    const adding = useMatch("/estabelecimentos/adicionar");
    const closeDialog = () => navigate("/estabelecimentos", { replace: true });
    const { id } = useParams();

    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("name");
    const [draft, setDraft] = useState({ from, to, sort });
    const query = useTablePage<EstablishmentInfoResponse>(
        "establishmentsInfo",
        { from, to, search, sort },
        !incomplete && !inverted,
    );
    const { data, isPending, isPlaceholderData, isError, isFetching, refetch } =
        query;
    const establishments = data?.items ?? [];
    const { data: editing, isError: editFailed } = useEstablishmentById(Number(id), !!id);
    if (isPending && !from && !to)
        return <LedgerSkeleton title="Estabelecimentos" />;

    const hasFilters = search !== "" || sort !== "name" || !!from || !!to;
    function clearFilters() {
        setDraft({ from: "", to: "", sort: "name" });
    }
    function applyFilters() {
        setFrom(draft.from); setTo(draft.to); setSort(draft.sort);
        query.onPageChange(1);
    }


    return (
        <>
            {id && editFailed && (
                <div role="alert" className="mb-4 flex items-center gap-3">
                    Não foi possível abrir o estabelecimento.
                    <Button variant="outline" onClick={() => navigate("/estabelecimentos", { replace: true })}>
                        Voltar à lista
                    </Button>
                </div>
            )}
            <TableViewLayout
                condition={
                    establishments.length > 0 ||
                    hasFilters ||
                    isError ||
                    isFetching
                }
                markerContent="Estabelecimentos"

                search={search}
                onSearch={setSearch}
                rows={inverted ? [] : establishments}
                serverPagination={{
                    current: data?.page ?? 1,
                    pages: data?.pages ?? 1,
                    onChange: query.onPageChange,
                    disabled: isFetching || incomplete || inverted,
                }}
                status={
                    incomplete ? (
                        <p
                            role="status"
                            className="py-4 text-sm text-muted-foreground"
                        >
                            Complete o ano com quatro dígitos.
                        </p>
                    ) : isError ? (
                        <div
                            role="alert"
                            className="flex flex-wrap items-center gap-3 py-4 text-sm"
                        >
                            Não foi possível carregar os estabelecimentos.
                            <Button variant="outline" onClick={() => refetch()}>
                                Tentar novamente
                            </Button>
                        </div>
                    ) : isPlaceholderData || (isPending && !inverted) ? (
                        <TableSkeleton columns={["Nome", "Total de Gastos", "Total de Ganhos", ""]} />
                    ) : null
                }
                filterKey={JSON.stringify([search, sort, from, to])}
                onClear={clearFilters}
                onFiltersOpen={() => setDraft({ from, to, sort })}
                onApplyFilters={applyFilters}
                filters={
                    <>
                        <LedgerDatePicker
                            from={draft.from}
                            to={draft.to}
                            onChange={(start, end) => {
                                setDraft({ ...draft, from: start, to: end });
                            }}
                        />
                        <LedgerCombobox
                            label="Ordenar por"
                            value={draft.sort}
                            onChange={sort => setDraft({ ...draft, sort })}
                            options={[
                                { value: "name", label: "Nome (A–Z)" },
                                { value: "name-desc", label: "Nome (Z–A)" },
                                {
                                    value: "largest-expense",
                                    label: "Maior total de gastos",
                                },
                                {
                                    value: "smallest-expense",
                                    label: "Menor total de gastos",
                                },
                                {
                                    value: "largest-income",
                                    label: "Maior total de ganhos",
                                },
                                {
                                    value: "smallest-income",
                                    label: "Menor total de ganhos",
                                },
                            ]}
                        />
                    </>
                }
                emptyStateTitle="Nenhum estabelecimento por aqui ainda..."
                emptyStateDescription="Inclua os estabelecimentos que você mais compra ou recebe dinheiro para ter um controle melhor das finanças."
                addAction={
                    <Suspense
                        key={adding ? "adding" : "idle"}
                        fallback={
                            <Button size="xl" disabled aria-busy="true">
                                <Spinner aria-hidden="true" /> Carregando…
                            </Button>
                        }
                    >
                        <Button
                            size="xl"
                            onClick={() => navigate("/estabelecimentos/adicionar")}
                        >
                            <Plus /> Adicionar estabelecimento
                        </Button>
                        {adding && <EstablishmentDialog onClose={closeDialog} />}
                    </Suspense>
                }
            >
                {(items) => (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nome</TableHead>
                                <TableHead>Total de Gastos</TableHead>
                                <TableHead>Total de Ganhos</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {items.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell
                                        data-label="Nome"
                                        className="uppercase text-white text-xs"
                                    >
                                        {item.name}
                                    </TableCell>
                                    <TableCell
                                        data-label="Total de Gastos"
                                        className={
                                            item.totalExpenses > 0
                                                ? "text-table-negative"
                                                : "text-gray-500"
                                        }
                                    >
                                        {item.totalExpenses.toLocaleString(
                                            "pt-BR",
                                            {
                                                style: "currency",
                                                currency: "BRL",
                                            },
                                        )}
                                    </TableCell>
                                    <TableCell
                                        data-label="Total de Ganhos"
                                        className={
                                            item.totalIncomes > 0
                                                ? "text-table-positive"
                                                : "text-gray-500"
                                        }
                                    >
                                        {Number(
                                            item.totalIncomes,
                                        ).toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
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
                                                        navigate(
                                                            `/estabelecimentos/editar/${item.id}`,
                                                        )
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
            {editing && !editFailed && (
                <Suspense fallback={<p role="status">Carregando formulário…</p>}>
                    <EstablishmentDialog
                        establishment={editing}
                        onClose={closeDialog}
                    />
                </Suspense>
            )}
            {selected && (
                <DeleteDialog
                    title="Excluir estabelecimento?"
                    description={`Ao excluir “${selected.name}”, os gastos e ganhos vinculados serão mantidos sem estabelecimento.`}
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

export default Establishments;
