import { useEffect, type ReactNode } from "react"
import { toast, Toaster } from "@/components/ui/toast"
import getErrorMessage from "@/lib/getErrorMessage";

function AuthFormWrap(
    { errors, handleSubmit, children }: { errors: Error | null, handleSubmit: Function, children: ReactNode }
) {
    const errorMessage = getErrorMessage(errors);

    useEffect(() => {
        if (errorMessage && errorMessage?.length > 0) {
            const message = errorMessage.flat().join("\n")

            toast.add({
                type: "error",
                description: message,
                priority: "high",
                timeout: 2000 * errorMessage.length
            })
        }
    }, [errorMessage])

    return (
        <form className="animate-fade-slide-in" onSubmit={(e) => handleSubmit(e)} noValidate>
            {children}

            <Toaster />
        </form >
    )
}

export default AuthFormWrap