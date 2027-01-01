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
import { Ellipsis, Plus, SquarePen, Trash } from "lucide-react";
import LedgerSkeleton from "@/components/loading/LedgerSkeleton";
import TableViewLayout from "@/layout/TableViewLayout";
import LedgerDatePicker from "@/components/LedgerDatePicker";
import LedgerCombobox from "@/components/LedgerCombobox";
import { matchesSearch } from "@/lib/ledgerFilters";

import { useState } from "react";
import { useMatch, useNavigate, useParams } from "react-router-dom";
import DeleteDialog from "@/components/DeleteDialog";
import EstablishmentDialog from "./EstablishmentDialog";
import { useDeleteEstablishment, useEstablishmentsInfo } from "@/hooks/useEstablishments";
import type { EstablishmentResponse } from "@/services/establishments";

function Establishments() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  // O navegador envia anos parciais como 0002 e 0020 durante a digitação.
  const incomplete = [from, to].some(date => date && !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(date));
  const inverted = !!from && !!to && from > to;
  const { data: establishments = [], isPending, isPlaceholderData, isError, refetch } =
    useEstablishmentsInfo(from, to, !incomplete && !inverted);
  const { mutate: remove, isPending: isDeleting } = useDeleteEstablishment();
  const [selected, setSelected] = useState<EstablishmentResponse | null>(null);
  const navigate = useNavigate();
  const adding = useMatch("/estabelecimentos/adicionar");
  const { id } = useParams();
  const editing = establishments?.find((item) => item.id === Number(id));

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  if (isPending && !from && !to) return <LedgerSkeleton title="Estabelecimentos" />;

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

  const hasFilters = search !== "" || sort !== "name" || !!from || !!to;
  function clearFilters() {
    setFrom("");
    setTo("");
    setSearch("");
    setSort("name");
  }

  return (
    <>
      <TableViewLayout
        condition={establishments.length > 0 || isError || !!from || !!to}
        markerContent="Estabelecimentos"

        search={search}
        onSearch={setSearch}
        rows={inverted ? [] : filtered}
        status={incomplete ? (
          <p role="status" className="py-4 text-sm text-muted-foreground">Complete o ano com quatro dígitos.</p>
        ) : isError ? (
          <div role="alert" className="flex flex-wrap items-center gap-3 py-4 text-sm">
            Não foi possível carregar os estabelecimentos.
            <Button variant="outline" onClick={() => refetch()}>Tentar novamente</Button>
          </div>
        ) : isPlaceholderData || (isPending && !inverted) ? (
          <p role="status" className="py-4 text-sm text-muted-foreground">Atualizando totais…</p>
        ) : null}
        filterKey={JSON.stringify([search, sort, from, to])}
        onClear={hasFilters ? clearFilters : undefined}
        filters={
          <>
            <LedgerDatePicker from={from} to={to} onChange={(start, end) => { setFrom(start); setTo(end); }} />
            <LedgerCombobox label="Ordenar por" value={sort} onChange={setSort} options={[
              { value: "name", label: "Nome (A–Z)" },
              { value: "name-desc", label: "Nome (Z–A)" },
              { value: "largest-expense", label: "Maior total de gastos" },
              { value: "smallest-expense", label: "Menor total de gastos" },
              { value: "largest-income", label: "Maior total de ganhos" },
              { value: "smallest-income", label: "Menor total de ganhos" },
            ]} />
          </>
        }
        emptyStateImage={emptyStateImage}
        emptyStateTitle="Nenhum estabelecimento por aqui ainda..."
        emptyStateDescription="Inclua os estabelecimentos que você mais compra ou recebe dinheiro para ter um controle melhor das finanças."
        addAction={<Button size="xl" onClick={() => navigate("/estabelecimentos/adicionar")}><Plus /> Adicionar estabelecimento</Button>}
      >
        {items => (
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
                  <TableCell data-label="Nome" className="uppercase text-white text-xs">
                    {item.name}
                  </TableCell>
                  <TableCell data-label="Total de Gastos"
                    className={
                      item.totalExpenses > 0 ? "text-rose-300" : "text-gray-500"
                    }
                  >
                    {item.totalExpenses.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </TableCell>
                  <TableCell data-label="Total de Ganhos"
                    className={
                      item.totalIncomes > 0 ? "text-green-300" : "text-gray-500"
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
        )}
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
