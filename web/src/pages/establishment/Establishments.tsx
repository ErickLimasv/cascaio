import emptyStateImage from "@/assets/sem-estabelecimentos.svg";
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
import { Ellipsis, Plus, SquarePen, Store, Trash } from "lucide-react";
import LedgerSkeleton from "@/components/loading/LedgerSkeleton";
import TableViewLayout from "@/layout/TableViewLayout";
import LedgerCombobox from "@/components/LedgerCombobox";
import { matchesSearch } from "@/lib/ledgerFilters";

import { useState } from "react";
import { useMatch, useNavigate, useParams } from "react-router-dom";
import DeleteDialog from "@/components/DeleteDialog";
import EstablishmentDialog from "./EstablishmentDialog";
import { useDeleteEstablishment, useEstablishmentsInfo } from "@/hooks/useEstablishments";
import type { EstablishmentResponse } from "@/services/establishments";

function Establishments() {
  const { data: establishments, isPending } = useEstablishmentsInfo();
  const { mutate: remove, isPending: isDeleting } = useDeleteEstablishment();
  const [selected, setSelected] = useState<EstablishmentResponse | null>(null);
  const navigate = useNavigate();
  const adding = useMatch("/estabelecimentos/adicionar");
  const { id } = useParams();
  const editing = establishments?.find((item) => item.id === Number(id));

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  if (isPending) return <LedgerSkeleton title="Estabelecimentos" />;
  if (!establishments) return <p role="alert">Não foi possível carregar os estabelecimentos.</p>;

  const filtered = establishments.filter(item => matchesSearch(search, item.name)).sort((a, b) => {
    const byName = a.name.localeCompare(b.name, "pt-BR");
    switch (sort) {
      case "name-desc": return -byName;
      case "largest-expense": return b.totalExpenses - a.totalExpenses || byName;
      case "smallest-expense": return a.totalExpenses - b.totalExpenses || byName;
      case "largest-income": return b.totalIncomes - a.totalIncomes || byName;
      case "smallest-income": return a.totalIncomes - b.totalIncomes || byName;
      default: return byName;
    }
  });

  const hasFilters = search !== "" || sort !== "name";
  function clearFilters() {
    setSearch("");
    setSort("name");
  }

  return (
    <>
      <TableViewLayout
        condition={establishments.length > 0}
        markerContent={
          <>
            <Store className="size-5 stroke-2" /> Estabelecimentos
          </>
        }

        search={search}
        onSearch={setSearch}
        count={filtered.length}
        onClear={hasFilters ? clearFilters : undefined}
        filters={
          <LedgerCombobox label="Ordenar por" value={sort} onChange={setSort} options={[
            { value: "name", label: "Nome (A–Z)" },
            { value: "name-desc", label: "Nome (Z–A)" },
            { value: "largest-expense", label: "Maior total de gastos" },
            { value: "smallest-expense", label: "Menor total de gastos" },
            { value: "largest-income", label: "Maior total de ganhos" },
            { value: "smallest-income", label: "Menor total de ganhos" },
          ]} />
        }
        emptyStateImage={emptyStateImage}
        emptyStateTitle="Nenhum estabelecimento por aqui ainda..."
        emptyStateDescription="Inclua os estabelecimentos que você mais compra ou recebe dinheiro para ter um controle melhor das finanças."
        addAction={<Button className="px-5" onClick={() => navigate("/estabelecimentos/adicionar")}>Adicionar estabelecimento <Plus /></Button>}
      >
        <div className="flex flex-col gap-4">
          <div className="ledger-table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-center">Nome</TableHead>
                  <TableHead className="text-center">Total de Gastos</TableHead>
                  <TableHead className="text-center">Total de Ganhos</TableHead>
                  <TableHead className="text-center"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id} className="text-center">
                    <TableCell data-label="Nome" className="uppercase text-white text-xs">
                      {item.name}
                    </TableCell>
                    <TableCell data-label="Total de Gastos"
                      className={
                        item.totalExpenses > 0 ? "text-rose-300" : "text-mist-500"
                      }
                    >
                      {item.totalExpenses.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </TableCell>
                    <TableCell data-label="Total de Ganhos"
                      className={
                        item.totalIncomes > 0 ? "text-green-300" : "text-mist-500"
                      }
                    >
                      {Number(item.totalIncomes).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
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
                          <DropdownMenuItem onClick={() => navigate(`/estabelecimentos/editar/${item.id}`)}>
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
        <EstablishmentDialog
          establishment={editing}
          onClose={() => navigate("/estabelecimentos", { replace: true })}
        />
      )}
      {selected && (
        <DeleteDialog
          title="Excluir estabelecimento?"
          description={`Ao excluir “${selected.name}”, os gastos e ganhos vinculados serão mantidos sem estabelecimento.`}
          isPending={isDeleting}
          onClose={() => setSelected(null)}
          onConfirm={() => remove(selected.id, { onSuccess: () => setSelected(null) })}
        />
      )}
    </>
  );
}

export default Establishments;
