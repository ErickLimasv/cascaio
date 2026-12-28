import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useCreateEstablishment } from "@/hooks/useEstablishments";
import { establishmentSchema, type EstablishmentSchema } from "@/lib/schemas/establishmentSchema";
import { zodResolver } from "@hookform/resolvers/zod/dist/zod.js";
import { Plus, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

function CreateEstablishment() {
    const { mutate, error, isPending } = useCreateEstablishment();

    const { register, handleSubmit, formState: { errors } } = useForm<EstablishmentSchema>({
        resolver: zodResolver(establishmentSchema)
    })

    function submitHandler(data: EstablishmentSchema) {        
        mutate(data)
    }

    return (
        <Card className="flex flex-col p-4 py-6 gap-4 animate-fade-slide-in">
            <CardHeader className="px-0 mb-4">
                <h1 className="text-lg font-medium uppercase">Adicionar Estabelecimento</h1>
            </CardHeader>
            <form noValidate className="max-w-lg flex-1 gap-4" onSubmit={handleSubmit(submitHandler)}>
                <FieldGroup>
                    <FieldSet className="max-w-md">
                        <Label>Nome <span className="text-destructive">*</span></Label>
                        <Input autoFocus {...register("name")} type="text" placeholder="Nome do estabelecimento" required autoComplete="off" />
                    </FieldSet>

                    <Link to="/estabelecimentos" className="flex flex-row self-start gap-2">
                        <Button type="reset" variant="outline" className="px-4 gap-2">
                            Cancelar <X />
                        </Button>
                        <Button type="submit" className="px-4 gap-2">
                            {isPending ? (<><Spinner /> Carregando...</>) : (<>Adicionar <Plus /></>)}
                        </Button>
                    </Link>
                </FieldGroup>
            </form>
        </Card>
    );
}

export default CreateEstablishment;
