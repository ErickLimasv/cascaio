import { Button } from "./ui/button"

function SubmitButton({isPending}: {isPending: boolean}) {
    return (
        <Button type="submit" disabled={isPending}>
            {isPending ? "Carregando..." : "Enviar"}
        </Button>
    )
}

export default SubmitButton