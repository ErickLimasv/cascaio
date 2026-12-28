import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useExpenses } from "@/hooks/useExpenses"
import { Ellipsis, Plus, Receipt, SquarePen, Trash } from "lucide-react";
import sem_gastos from "@/assets/sem-gastos.svg"
import LoadingPage from "@/components/LoadingPage";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

function Expenses() {
    const { data: expenses, isPending } = useExpenses();

    if (isPending || !expenses) return <LoadingPage />;

    return (
        <Card className="p-4 py-6 gap-4 animate-fade-slide-in">
            <CardHeader>
                <Marker variant="separator" className="mb-3">
                    <MarkerContent className="flex flex-row gap-3 items-center uppercase text-lg text-mist-300">
                        <Receipt className="size-5 stroke-2" /> Gastos
                    </MarkerContent>
                </Marker>
            </CardHeader>

            {(expenses?.length > 0) ? (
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
                                        <TableCell className="capitalize text-mist-400">{item.description}</TableCell>
                                        <TableCell className="text-white">{Number(item.amount).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</TableCell>
                                        <TableCell className="text-mist-400">{item.installmentCount ?? '-'}</TableCell>
                                        <TableCell className="capitalize text-mist-400">{String(new Date(item.date).toLocaleDateString("PT-BR"))}</TableCell>
                                        <TableCell className="uppercase text-xs">{item.establishment?.name}</TableCell>
                                        <TableCell className="capitalize text-mist-400">{
                                            item.classification === "ESSENTIAL" ? <Badge className="bg-green-900">Essencial</Badge> :
                                                item.classification === "NON_ESSENTIAL" ? <Badge className="bg-[#6e1212]">Não Essencial</Badge> :
                                                    item.classification === "RESERVE" && <Badge className="bg-blue-900">Reserva</Badge>
                                        }</TableCell>
                                        <TableCell className="capitalize"><Badge className="bg-mist-700">{item.expenseType.name}</Badge></TableCell>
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
                    <Dialog>
                        <DialogTrigger className="w-auto self-start">
                            <Button className="capitalize px-5">
                                Incluir gasto
                                <Plus />
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-sm">
                            <DialogHeader>
                                <DialogTitle>Incluir Gasto</DialogTitle>
                            </DialogHeader>
                            <form noValidate>
                                <FieldGroup className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                                    <Field>
                                        <Label htmlFor="description">Descrição</Label>
                                        <Input type="text" name="description" placeholder="Descrição da compra"/>
                                    </Field>
                                    <Field>
                                        <Label htmlFor="amount">Valor</Label>
                                        <Input type="text" inputMode="decimal" name="amount" placeholder="R$ 90,00" required/>
                                    </Field>
                                    <Field>
                                        <Label htmlFor="date">Data</Label>
                                        <Input type="date" name="date" required/>
                                    </Field>
                                    <Field>
                                        <Label htmlFor="classification">Classificação</Label>
                                        
                                    </Field>
                                    <Field>
                                        <Label htmlFor="installmentCount">Parcelas</Label>
                                        <Input type="number" name="installmentCount"/>
                                    </Field>
                                    <Field>
                                        <Label htmlFor="expenseType">Tipo</Label>
                                    </Field>
                                    <Field>
                                        <Label htmlFor="establishment">Estabelecimento</Label>
                                    </Field>
                                </FieldGroup>
                                <DialogFooter>
                                    <DialogClose render={<Button variant="outline">Cancel</Button>} />
                                    <Button type="submit">Save changes</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>

                </div>
            ) : (
                <h3>
                    <Empty className="p-4">
                        <EmptyHeader>
                            <EmptyMedia>
                                <img className="w-full" src={sem_gastos} />
                            </EmptyMedia>
                        </EmptyHeader>
                        <EmptyTitle>
                            Nenhum gasto por aqui ainda...
                        </EmptyTitle>
                        <EmptyDescription>
                            Inclua os seus gastos para ver onde o seu dinheiro está indo.
                        </EmptyDescription>
                        <EmptyContent>
                            <Button className="px-3">
                                Incluir Gastos
                                <Plus />
                            </Button>
                        </EmptyContent>
                    </Empty>
                </h3>
            )}
        </Card>
    )
}

export default Expenses