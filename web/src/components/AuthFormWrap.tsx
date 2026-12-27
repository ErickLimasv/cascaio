import type { ReactNode } from "react"
import { Toaster } from "@/components/ui/toast"

function AuthFormWrap(
    { children, handleSubmit }: { children: ReactNode, handleSubmit: any}
) {
    return (
        <form className="animate-fade-slide-in" onSubmit={handleSubmit} noValidate>
            {children}

            <Toaster />
        </form >
    )
}

export default AuthFormWrap