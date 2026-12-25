import type { SubmitEvent } from "react";

export async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    console.log("Hello World!")
}