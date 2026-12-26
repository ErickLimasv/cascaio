import ErrorAlert from "@/components/ErrorAlert"
import { type ReactNode } from "react"

function AuthFormWrap(
    { errorMessage, handleSubmit, children }: { errorMessage: string[] | undefined | null, handleSubmit: Function, children: ReactNode }
) {
    return (
        <form onSubmit={(e) => handleSubmit(e)} noValidate>

            {errorMessage?.map((data: string, index: number) => {
                return <ErrorAlert key={index} message={data} />
            })}

            {
                children
            }
        </form >
    )
}

export default AuthFormWrap