import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"

function SubmitButton({ isPending, text }: { isPending: boolean, text: string }) {
    return (
        <Button className="w-full flex flex-row flex-nowrap gap-2 mt-8 py-5" type="submit" disabled={isPending}>
            {isPending ? (<><Spinner /> <p>Carregando...</p></>) : text}
        </Button>
    )
}

export default SubmitButton