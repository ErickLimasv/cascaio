import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/buttonVariants";

function NotFound() {
    return (
        <main className="grid min-h-svh place-items-center p-6 text-center">
            <div className="flex max-w-md flex-col items-center motion-safe:animate-fade-slide-in">
                <title>Página não encontrada</title>
                <div aria-hidden="true" className="text-8xl leading-none font-bold text-primary sm:text-9xl">
                    404
                </div>
                <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
                    <span className="sr-only text-lg">Erro 404. </span>Página não encontrada
                </h1>
                <p className="mt-3 max-w-sm text-muted-foreground">
                    Confira o endereço da URL ou volte para a página inicial.
                </p>
                <Link to="/" replace className={buttonVariants({ size: "xl", className: "mt-7" })}>
                    <ArrowLeft /> Voltar ao início
                </Link>
            </div>
        </main>
    );
}

export default NotFound;
