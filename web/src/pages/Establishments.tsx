import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Ellipsis, Plus, SquarePen, Store, Trash } from "lucide-react";
import sem_estabelecimento from "@/assets/sem-estabelecimentos.svg"
import LoadingPage from "@/components/LoadingPage";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { useEstablishment } from "@/hooks/useEstablishments";

function Establishments() {
    const { data: establishment, isPending } = useEstablishment();

    if (isPending || !establishment) return <LoadingPage />;

    return (
        <Card className="p-4 py-6 gap-4 animate-fade-slide-in">
            <CardHeader>
                <Marker variant="separator" className="mb-3">
                    <MarkerContent className="flex flex-row gap-3 items-center uppercase text-lg text-mist-300">
                        <Store className="size-5 stroke-2" /> Estabelecimentos
                    </MarkerContent>
                </Marker>
            </CardHeader>

            {(establishment?.length > 0) ? (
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
                                        <TableCell className="uppercase text-white text-xs">{item.name}</TableCell>
                                        <TableCell className={item.totalExpenses > 0 ? "text-red-300" : "text-mist-300"}>{item.totalExpenses.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</TableCell>
                                        <TableCell className={item.totalIncomes > 0 ? "text-green-300" : "text-mist-300"}>{Number(item.totalIncomes).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger render={
                                                    <Button variant="ghost" className="size-8">
                                                        <Ellipsis />
                                                        <span className="sr-only">Open menu</span>
                                                    </Button>
                                                } />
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
                        Adicionar Estabelecimento
                        <Plus />
                    </Button>
                </div>
            ) : (
                <h3>
                    <Empty className="p-4">
                        <EmptyHeader>
                            <EmptyMedia>
                                <img className="w-full" src={sem_estabelecimento} />
                            </EmptyMedia>
                        </EmptyHeader>
                        <EmptyTitle>
                            Nenhum estabelecimento por aqui ainda...
                        </EmptyTitle>
                        <EmptyDescription>
                            Inclua os estabelecimentos que você mais compra ou recebe dinheiro para ter um controle melhor das finanças.
                        </EmptyDescription>
                        <EmptyContent>
                            <Button className="capitalize px-3">
                                Adicionar estabelecimento
                                <Plus />
                            </Button>
                        </EmptyContent>
                    </Empty>
                </h3>
            )}
        </Card>
    )
}

export default Establishments