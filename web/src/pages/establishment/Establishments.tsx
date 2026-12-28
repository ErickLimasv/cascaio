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
import sem_estabelecimento from "@/assets/sem-estabelecimentos.svg";
import LoadingPage from "@/components/LoadingPage";
import { useDeleteEstablishment, useEstablishmentsInfo } from "@/hooks/useEstablishments";
import TableViewLayout from "@/layout/TableViewLayout";
import { Link } from "react-router-dom";

function Establishments() {
  const { data: establishment, isPending } = useEstablishmentsInfo();

  const { mutate: deleteEstablishment } = useDeleteEstablishment();

  if (isPending || !establishment) return <LoadingPage />;

  return (
    <TableViewLayout
      condition={establishment?.length > 0}
      markerContent={
        <>
          <Store className="size-5 stroke-2" /> Estabelecimentos
        </>
      }
      emptyStateImage={sem_estabelecimento}
      emptyStateTitle="Nenhum estabelecimento por aqui ainda..."
      emptyStateDescription="Inclua os estabelecimentos que você mais compra ou recebe dinheiro para ter um controle melhor das finanças."
      addRoute={"/estabelecimentos/adicionar"}
      emptyStateContent={<>Adicionar estabelecimento <Plus /></>}
    >
      <div className="flex flex-col gap-4">
        <div className="border-1 rounded-lg py-4 bg-mist-800">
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
              {establishment.map((item) => (
                <TableRow key={item.id} className="text-center">
                  <TableCell className="uppercase text-white text-xs">
                    {item.name}
                  </TableCell>
                  <TableCell
                    className={
                      item.totalExpenses > 0 ? "text-white" : "text-mist-500"
                    }
                  >
                    {item.totalExpenses.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </TableCell>
                  <TableCell
                    className={
                      item.totalIncomes > 0 ? "text-green-300" : "text-mist-500"
                    }
                  >
                    {Number(item.totalIncomes).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button variant="ghost" className="size-8">
                            <Ellipsis />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <Link to={`/estabelecimentos/editar/${item.id}`}>
                          <DropdownMenuItem>
                            <SquarePen />
                            Editar
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onClick={() => deleteEstablishment(item.id)}>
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
  );
}

export default Establishments;
