import emptyStateImage from "@/assets/sem-ganhos.svg";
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
import { Ellipsis, HandCoins, Plus, SquarePen, Trash } from "lucide-react";
import LedgerSkeleton from "@/components/loading/LedgerSkeleton";
import TableViewLayout from "@/layout/TableViewLayout";
import LedgerCombobox from "@/components/LedgerCombobox";
import MovementTableFilters from "@/components/MovementTableFilters";
import { defaultMovementFilters, establishmentOptions, filterMovements, matchesSearch } from "@/lib/ledgerFilters";

import { useState } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import DeleteDialog from "@/components/DeleteDialog";
import IncomeDialog from "./IncomeDialog";
import { useDeleteIncome, useIncomes } from "@/hooks/useIncomes";
import type { IncomeResponse } from "@/services/incomes";

function Incomes() {
  const { data: incomes, isPending } = useIncomes();
  const { mutate: remove, isPending: isDeleting } = useDeleteIncome();
  const [selected, setSelected] = useState<IncomeResponse | null>(null);
  const navigate = useNavigate();
  const adding = useMatch("/ganhos/adicionar");
  const [editing, setEditing] = useState<IncomeResponse>();

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultMovementFilters);
  const [incomeType, setIncomeType] = useState("");
  if (isPending) return <LedgerSkeleton title="Ganhos" />;
  if (!incomes) return <p role="alert">Não foi possível carregar os ganhos.</p>;

  const filtered = filterMovements(incomes, filters).filter(item =>
    matchesSearch(search, item.description, item.establishment?.name, item.amount, item.date, incomeTypes[item.incomeType].label)
    && (!incomeType || item.incomeType === incomeType)
  );

  function clearFilters() {
    setSearch("");
    setFilters(defaultMovementFilters);
    setIncomeType("");
  }

  const hasFilters = search !== "" || incomeType !== ""
    || filters.from !== "" || filters.to !== "" || filters.establishment !== "" || filters.sort !== defaultMovementFilters.sort;

  return (
    <>
      <TableViewLayout
        condition={incomes?.length > 0}
        markerContent={<><HandCoins className="size-5 stroke-2" /> Ganhos</>}

        search={search}
        onSearch={setSearch}
        count={filtered.length}
        onClear={hasFilters ? clearFilters : undefined}
        filters={
          <MovementTableFilters filters={filters} onChange={setFilters} establishments={establishmentOptions(incomes)}>
            <LedgerCombobox label="Tipo de ganho" value={incomeType} onChange={setIncomeType} options={[
              { value: "", label: "Todos" },
              ...Object.entries(incomeTypes).map(([value, { label }]) => ({ value, label })),
            ]} />
          </MovementTableFilters>
        }
        emptyStateImage={emptyStateImage}
        emptyStateTitle="Nenhum ganho por aqui ainda..."
        emptyStateDescription="Inclua os seus ganhos para acompanhar o dinheiro que está entrando."
        addAction={<Button className="px-5" onClick={() => navigate("/ganhos/adicionar")}>Incluir ganho <Plus /></Button>}
      >
        <div className="flex flex-col gap-4">
          <div className="ledger-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-center">Descrição</TableHead>
                  <TableHead className="text-center">Estabelecimento</TableHead>
                  <TableHead className="text-center">Valor</TableHead>
                  <TableHead className="text-center">Data</TableHead>
                  <TableHead className="text-center">Tipo</TableHead>
                  <TableHead className="text-center"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id} className="text-center">
                    <TableCell data-label="Descrição" className="capitalize text-mist-400">
                      {item.description || "—"}
                    </TableCell>
                    <TableCell data-label="Estabelecimento" className="uppercase text-xs">
                      {item.establishment?.name || "—"}
                    </TableCell>
                    <TableCell data-label="Valor" className="capitalize text-green-300">
                      {Number(item.amount).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </TableCell>
                    <TableCell data-label="Data" className="capitalize text-mist-400">
                      {new Date(item.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}
                    </TableCell>
                    <TableCell data-label="Tipo" className="capitalize">
                      <IncomeTypeBadge type={item.incomeType} />
                    </TableCell>
                    <TableCell data-label="">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button variant="ghost" className="size-8">
                              <Ellipsis />
                              <span className="sr-only">Mais opções</span>
                            </Button>
                          }
                        />
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setEditing(item)}>
                            <SquarePen />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive" onClick={() => setSelected(item)}>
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
          </div>
        </div>
      </TableViewLayout>
      {(adding || editing) && (
        <IncomeDialog
          income={editing}
          onClose={() => editing ? setEditing(undefined) : navigate("/ganhos", { replace: true })}
        />
      )}
      {selected && (
        <DeleteDialog
          title="Excluir ganho?"
          description={`Excluir o ganho de ${Number(selected.amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} de ${new Date(selected.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}${selected.description ? ` (${selected.description})` : ""}?`}
          isPending={isDeleting}
          onClose={() => setSelected(null)}
          onConfirm={() => remove(selected.id, { onSuccess: () => setSelected(null) })}
        />
      )}
    </>
  );
}

export default Incomes;
