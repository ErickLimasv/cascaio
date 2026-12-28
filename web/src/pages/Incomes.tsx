import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Ellipsis, HandCoins, Plus, SquarePen, Trash } from "lucide-react";
import sem_ganhos from "@/assets/sem-ganhos.svg"
import LoadingPage from "@/components/LoadingPage";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { useIncomes } from "@/hooks/useIncomes";

function Incomes() {
    const { data: incomes, isPending } = useIncomes();

    if (isPending || !incomes) return <LoadingPage />;

    return (
        <Card className="p-4 py-6 gap-4 animate-fade-slide-in">
            <CardHeader>
                <Marker variant="separator" className="mb-3">
                    <MarkerContent className="flex flex-row gap-3 items-center uppercase text-lg text-mist-300">
                        <HandCoins className="size-5 stroke-2" /> Ganhos
                    </MarkerContent>
                </Marker>
            </CardHeader>

            {(incomes?.length > 0) ? (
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
                                        <TableCell className="capitalize text-mist-300">{item.description}</TableCell>
                                        <TableCell className="uppercase text-xs">{item.establishment?.name}</TableCell>
                                        <TableCell className="capitalize text-green-300">{Number(item.amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</TableCell>
                                        <TableCell className="capitalize text-mist-300">{String(new Date(item.date).toLocaleDateString("PT-BR"))}</TableCell>
                                        <TableCell className="capitalize text-mist-300">{
                                            item.incomeType === "SALARY" ? <Badge className="bg-teal-900">Salário</Badge> :
                                                item.incomeType === "EXTRA_INCOME" ? <Badge className="bg-indigo-800">Renda Extra</Badge> :
                                                    item.incomeType === "OTHER" && <Badge className="bg-olive-700">Outros</Badge>
                                        }</TableCell>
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
                        Incluir ganho
                        <Plus />
                    </Button>
                </div>
            ) : (
                <h3>
                    <Empty className="p-4">
                        <EmptyHeader>
                            <EmptyMedia>
                                <img className="w-full" src={sem_ganhos} />
                            </EmptyMedia>
                        </EmptyHeader>
                        <EmptyTitle>
                            Nenhum ganho por aqui ainda...
                        </EmptyTitle>
                        <EmptyDescription>
                            Inclua os seus ganhos para acompanhar o dinheiro que está entrando.
                        </EmptyDescription>
                        <EmptyContent>
                            <Button className="capitalize px-3">
                                Incluir ganhos
                                <Plus />
                            </Button>
                        </EmptyContent>
                    </Empty>
                </h3>
            )}
        </Card>
    )
}

export default Incomes