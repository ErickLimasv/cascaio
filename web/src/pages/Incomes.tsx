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
import { Ellipsis, HandCoins, Plus, SquarePen, Trash } from "lucide-react";
import sem_ganhos from "@/assets/sem-ganhos.svg";
import LoadingPage from "@/components/LoadingPage";
import { useIncomes } from "@/hooks/useIncomes";
import TableViewLayout from "@/layout/TableViewLayout";

function Incomes() {
  const { data: incomes, isPending } = useIncomes();

  if (isPending || !incomes) return <LoadingPage />;

  return (
    <TableViewLayout
      condition={incomes?.length > 0}
      markerContent={<><HandCoins className="size-5 stroke-2" /> Ganhos</>}
      emptyStateImage={sem_ganhos}
      emptyStateTitle="Nenhum ganho por aqui ainda..."
      emptyStateDescription="Inclua os seus ganhos para acompanhar o dinheiro que está entrando."
      addRoute={"/ganhos/adicionar"}
      emptyStateContent={<>Incluir ganhos <Plus /></>}
    >
      <div className="flex flex-col gap-4">
        <div className="border-1 rounded-lg py-4 bg-mist-800">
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
              {incomes.map((item) => (
                <TableRow key={item.id} className="text-center">
                  <TableCell className="capitalize text-mist-400">
                    {item.description}
                  </TableCell>
                  <TableCell className="uppercase text-xs">
                    {item.establishment?.name}
                  </TableCell>
                  <TableCell className="capitalize text-green-300">
                    {Number(item.amount).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </TableCell>
                  <TableCell className="capitalize text-mist-400">
                    {String(new Date(item.date).toLocaleDateString("PT-BR"))}
                  </TableCell>
                  <TableCell className="capitalize">
                    {item.incomeType === "SALARY" ? (
                      <Badge className="bg-teal-900">Salário</Badge>
                    ) : item.incomeType === "EXTRA_INCOME" ? (
                      <Badge className="bg-indigo-800">Renda Extra</Badge>
                    ) : (
                      item.incomeType === "OTHER" && (
                        <Badge className="bg-olive-700">Outros</Badge>
                      )
                    )}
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
                        <DropdownMenuItem>
                          <SquarePen />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">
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
        <Button className="self-start capitalize px-5">
          Incluir ganho
          <Plus />
        </Button>
      </div>
    </TableViewLayout>
  );
}

export default Incomes;
