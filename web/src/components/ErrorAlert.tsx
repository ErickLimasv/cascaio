import { AlertCircleIcon } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "./ui/alert"

function ErrorAlert({message}: {message: string}) {
    return (
        <Alert variant="destructive" className="max-w-md">
            <AlertCircleIcon />
            <AlertTitle>Erro</AlertTitle>
            <AlertDescription>
                {message}
            </AlertDescription>
        </Alert>
    )
}

export default ErrorAlert