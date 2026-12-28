import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEstablishments } from "@/hooks/useEstablishments";
import { useExpensesTypes } from "@/hooks/useExpenses";
import type { Classification } from "@/services/expenses";
import { Plus, Trash } from "lucide-react";

function AddExpense() {
    const { data: expensesTypes } = useExpensesTypes()
    const { data: establishments } = useEstablishments()

    return (
        <Card className="flex flex-col p-4 py-6 gap-4 animate-fade-slide-in">
            <CardHeader className="px-0 mb-4">
                <h1 className="text-lg font-medium uppercase">Incluir Gasto</h1>
            </CardHeader>
            <form noValidate className="flex-1 gap-4">
                <FieldGroup>
                    <div className="flex flex-row flex-wrap gap-4">
                        <FieldSet>
                            <Label htmlFor="description">Descrição</Label>
                            <Input type="text" name="description" placeholder="Descrição" autoComplete="off" />
                        </FieldSet>

                        <FieldSet>
                            <Label htmlFor="amount">Valor <span className="text-destructive">*</span></Label>
                            <Input type="text" name="amount" placeholder="R$ 99,90" required autoComplete="off" />
                        </FieldSet>

                        <FieldSet>
                            <Label htmlFor="installmentCount">Parcelas</Label>
                            <Input type="number" name="installmentCount" placeholder="Número de parcelas" required autoComplete="off" />
                        </FieldSet>
                    </div>

                    <div className="flex flex-row flex-wrap gap-4">
                        <FieldSet>
                            <Label htmlFor="date">Data <span className="text-destructive">*</span></Label>
                            <Input type="date" name="date" autoComplete="off" required />
                        </FieldSet>

                        <div className="flex flex-col gap-6">
                            <Label htmlFor="category">Classificação <span className="text-destructive">*</span></Label>
                            
                        </div>
                    </div>

                    <div className="flex flex-row flex-wrap gap-4">
                        <div className="flex flex-col gap-6">
                            <Label htmlFor="category">Tipo de Gasto <span className="text-destructive">*</span></Label>
                            <Combobox items={expensesTypes?.map((type) => type.name) || []}>
                                <ComboboxInput />
                                <ComboboxContent>
                                    <ComboboxEmpty>Nenhum item encontrado.</ComboboxEmpty>
                                    <ComboboxList>
                                        {expensesTypes?.map((item) => (
                                            <ComboboxItem key={item.id} value={item.name}>
                                                {item.name}
                                            </ComboboxItem>
                                        ))}
                                    </ComboboxList>
                                </ComboboxContent>
                            </Combobox>
                        </div>

                        <div className="flex flex-col gap-6">
                            <Label htmlFor="category">Estabelecimento <span className="text-destructive">*</span></Label>
                            <Combobox items={establishments?.map((est) => est.name) || []}>
                                <ComboboxInput />
                                <ComboboxContent>
                                    <ComboboxEmpty>Nenhum item encontrado.</ComboboxEmpty>
                                    <ComboboxList>
                                        {establishments?.map((item) => (
                                            <ComboboxItem key={item.id} value={item.name.toUpperCase()}>
                                                {item.name.toUpperCase()}
                                            </ComboboxItem>
                                        ))}
                                    </ComboboxList>
                                </ComboboxContent>
                            </Combobox>
                        </div>
                    </div>

                    <div className="flex flex-row self-start gap-2">
                        <Button type="reset" variant="outline" className="px-4 gap-2">
                            Limpar <Trash />
                        </Button>
                        <Button type="submit" className="px-4 gap-2">Incluir <Plus /></Button>
                    </div>
                </FieldGroup>
            </form>
        </Card>
    );
}

export default AddExpense;
