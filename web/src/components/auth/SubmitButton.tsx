import { Button } from "../ui/button"

function SubmitButton({ isPending, text }: { isPending: boolean, text: string }) {
    return (
        <Button className="w-full mt-8" type="submit" disabled={isPending}>
            {isPending ? "Carregando..." : text}
        </Button>
    )
}

export default SubmitButton