import emptyStateImage from "@/assets/sem-gastos.svg";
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
import { useDeleteExpense, useExpenses } from "@/hooks/useExpenses";
import {
  Ellipsis,
  Plus,
  Receipt,
  SquarePen,
  Trash,
} from "lucide-react";
import LedgerSkeleton from "@/components/loading/LedgerSkeleton";
import TableViewLayout from "@/layout/TableViewLayout";
import LedgerCombobox from "@/components/LedgerCombobox";
import MovementTableFilters from "@/components/MovementTableFilters";
import { defaultMovementFilters, establishmentOptions, filterMovements, matchesSearch } from "@/lib/ledgerFilters";
import { useNavigate } from "react-router-dom";
import ExpenseDialog from "./ExpenseDialog";
import { useState } from "react";
import type { ExpenseResponse } from "@/services/expenses";

function Expenses() {
  const navigate = useNavigate();
  const { data: expenses, isPending } = useExpenses();
  const { mutate: remove, isPending: isDeleting } = useDeleteExpense();
  const [selected, setSelected] = useState<ExpenseResponse | null>(null);
  const [expenseToEdit, setExpenseToEdit] = useState<ExpenseResponse | null>(null);

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(defaultMovementFilters);
  const [classification, setClassification] = useState("");
  const [expenseType, setExpenseType] = useState("");
  if (isPending) return <LedgerSkeleton title="Gastos" />;
  if (!expenses) return <p role="alert">Não foi possível carregar os gastos.</p>;

  const filtered = filterMovements(expenses, filters).filter(item =>
    matchesSearch(search, item.description, item.establishment?.name, item.expenseType.name, item.amount, item.date, expenseClassifications[item.classification].label)
    && (!classification || item.classification === classification)
    && (!expenseType || String(item.expenseType.id) === expenseType)
  );
  const expenseTypes = [...new Map(expenses.map(item => [item.expenseType.id, item.expenseType.name]))]
    .sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));

  function clearFilters() {
    setSearch("");
    setFilters(defaultMovementFilters);
    setClassification("");
    setExpenseType("");
  }

  const hasFilters = search !== "" || classification !== "" || expenseType !== ""
    || filters.from !== "" || filters.to !== "" || filters.establishment !== "" || filters.sort !== defaultMovementFilters.sort;

  return (
    <ExpenseDialog expense={expenseToEdit} onCloseEdit={() => setExpenseToEdit(null)}>
      <TableViewLayout
        condition={expenses?.length > 0}
        markerContent={
          <>
            <Receipt className="size-5 stroke-2" /> Gastos
          </>
        }

        search={search}
        onSearch={setSearch}
        count={filtered.length}
        onClear={hasFilters ? clearFilters : undefined}
        filters={
          <MovementTableFilters filters={filters} onChange={setFilters} establishments={establishmentOptions(expenses)}>
            <LedgerCombobox label="Classificação" value={classification} onChange={setClassification} options={[
              { value: "", label: "Todas" },
              ...Object.entries(expenseClassifications).map(([value, { label }]) => ({ value, label })),
            ]} />
            <LedgerCombobox label="Tipo de gasto" value={expenseType} onChange={setExpenseType} options={[
              { value: "", label: "Todos" },
              ...expenseTypes.map(([id, label]) => ({ value: String(id), label })),
            ]} />
          </MovementTableFilters>
        }
        emptyStateImage={emptyStateImage}
        emptyStateTitle="Nenhum gasto por aqui ainda..."
        emptyStateDescription="Inclua os seus gastos para ver onde o seu dinheiro está indo."
        addAction={<Button className="px-5" onClick={() => navigate("/gastos/adicionar")}>Incluir gasto <Plus /></Button>}
      >
        <div className="flex flex-col gap-4">
          <div className="ledger-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-center">Descrição</TableHead>
                  <TableHead className="text-center">Valor</TableHead>
                  <TableHead className="text-center">Parcelas</TableHead>
                  <TableHead className="text-center">Data</TableHead>
                  <TableHead className="text-center">Estabelecimento</TableHead>
                  <TableHead className="text-center">Classificação</TableHead>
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
                    <TableCell data-label="Valor" className={expenseClassifications[item.classification].valueColor}>
                      {Number(item.amount).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </TableCell>
                    <TableCell data-label="Parcelas" className="text-mist-400">
                      {item.installmentCount ?? "-"}
                    </TableCell>
                    <TableCell data-label="Data" className="capitalize text-mist-400">
                      {new Date(item.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}
                    </TableCell>
                    <TableCell data-label="Estabelecimento" className="uppercase text-xs">
                      {item.establishment?.name || "—"}
                    </TableCell>
                    <TableCell data-label="Classificação">
                      <ExpenseClassificationBadge classification={item.classification} />
                    </TableCell>
                    <TableCell data-label="Tipo" className="capitalize">
                      <Badge variant="outline" className="bg-mist-800 border-mist-700">
                        {item.expenseType.name}
                      </Badge>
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
                          <DropdownMenuItem onClick={() => setExpenseToEdit(item)}>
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
      {selected && (
        <DeleteDialog
          title="Excluir gasto?"
          description={`Excluir o gasto de ${Number(selected.amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} de ${new Date(selected.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })} (${selected.description || selected.expenseType.name})?`}
          isPending={isDeleting}
          onClose={() => setSelected(null)}
          onConfirm={() => remove(selected.id, { onSuccess: () => setSelected(null) })}
        />
      )}
    </ExpenseDialog>
  );
}

export default Expenses;
