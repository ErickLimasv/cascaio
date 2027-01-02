import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type TablePaginationProps = {
    disabled?: boolean;
    current: number;
    pages: number;
    onChange: (page: number) => void;
    top?: boolean;
};

function TablePagination({
    current,
    pages,
    onChange,
    top = false,
    disabled = false,
}: TablePaginationProps) {
    return (
        <nav
            aria-label={top ? "Paginação superior" : "Paginação inferior"}
            className="flex items-center justify-end gap-2 text-sm"
        >
            <span
                aria-live={top ? "off" : "polite"}
                className="text-muted-foreground"
            >
                Página {current} de {pages}
            </span>
            <Button
                variant="outline"
                type="button"
                size="icon"
                aria-label="Página anterior"
                disabled={disabled || current === 1}
                onClick={() => onChange(current - 1)}
            >
                <ChevronLeft />
            </Button>
            <Button
                variant="outline"
                type="button"
                size="icon"
                aria-label="Próxima página"
                disabled={disabled || current === pages}
                onClick={() => onChange(current + 1)}
            >
                <ChevronRight />
            </Button>
        </nav>
    );
}

export default TablePagination;
