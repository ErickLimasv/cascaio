import { Button } from "./ui/button"

function SubmitButton({ isPending }: { isPending: boolean }) {

    return (
        <Button className="w-full mt-2" type="submit" disabled={isPending}>
            {isPending ? "Carregando..." : "Enviar"}
        </Button>
    )
}

export default SubmitButton