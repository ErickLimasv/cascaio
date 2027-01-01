import type { ReactNode } from "react"
import { Toaster } from "@/components/ui/toast"

function AuthFormWrap(
    { children, handleSubmit }: { children: ReactNode, handleSubmit: any}
) {
    return (
        <form onSubmit={handleSubmit} noValidate className="animate-fade-slide-in">
            {children}

            <Toaster />
        </form >
    )
}

export default AuthFormWrap
