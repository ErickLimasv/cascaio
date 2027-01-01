import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

function SubmitButton({ isPending, text }: { isPending: boolean, text: string }) {
    return (
        <Button size="xl" className="mt-2 w-full" type="submit" disabled={isPending}>
            {isPending ? (<><Spinner /> <p>Carregando...</p></>) : text}
        </Button>
    )
}

export default SubmitButton