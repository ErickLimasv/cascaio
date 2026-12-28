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
import { useExpenses } from "@/hooks/useExpenses";
import {
  Ellipsis,
  Plus,
  Receipt,
  SquarePen,
  Trash,
} from "lucide-react";
import sem_gastos from "@/assets/sem-gastos.svg";
import LoadingPage from "@/components/LoadingPage";
import TableViewLayout from "@/layout/TableViewLayout";

function Expenses() {
  const { data: expenses, isPending } = useExpenses();

  if (isPending || !expenses) return <LoadingPage />;

  return (
    <TableViewLayout
      condition={expenses?.length > 0}
      markerContent={
        <>
          <Receipt className="size-5 stroke-2" /> Gastos
        </>
      }
      emptyStateImage={sem_gastos}
      emptyStateTitle="Nenhum gasto por aqui ainda..."
      emptyStateDescription="Inclua os seus gastos para ver onde o seu dinheiro está indo."
      addRoute={"/gastos/adicionar"}
      emptyStateContent={<>Incluir gasto <Plus /></>}
    >
      <div className="flex flex-col gap-4">
        <div className="border-1 rounded-lg py-4 bg-mist-800">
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
              {expenses.map((item) => (
                <TableRow key={item.id} className="text-center">
                  <TableCell className="capitalize text-mist-400">
                    {item.description}
                  </TableCell>
                  <TableCell className="text-white">
                    {Number(item.amount).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </TableCell>
                  <TableCell className="text-mist-400">
                    {item.installmentCount ?? "-"}
                  </TableCell>
                  <TableCell className="capitalize text-mist-400">
                    {String(new Date(item.date).toLocaleDateString("PT-BR"))}
                  </TableCell>
                  <TableCell className="uppercase text-xs">
                    {item.establishment?.name}
                  </TableCell>
                  <TableCell className="capitalize text-mist-400">
                    {item.classification === "ESSENTIAL" ? (
                      <Badge className="bg-green-900">Essencial</Badge>
                    ) : item.classification === "NON_ESSENTIAL" ? (
                      <Badge className="bg-[#6e1212]">Não Essencial</Badge>
                    ) : (
                      item.classification === "RESERVE" && (
                        <Badge className="bg-blue-900">Reserva</Badge>
                      )
                    )}
                  </TableCell>
                  <TableCell className="capitalize">
                    <Badge className="bg-mist-700">
                      {item.expenseType.name}
                    </Badge>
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
      </div>
    </TableViewLayout>
  );
}

export default Expenses;
