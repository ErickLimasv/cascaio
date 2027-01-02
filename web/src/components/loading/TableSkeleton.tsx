import { Skeleton } from "@/components/ui/skeleton";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

function TableSkeleton({ columns, rows = 10 }: {
    columns: string[];
    rows?: number;
}) {
    return (
        <div role="status" aria-busy="true">
            <span className="sr-only">Carregando registros…</span>
            <Table aria-hidden="true">
                <TableHeader>
                    <TableRow>
                        {columns.map((label, index) => (
                            <TableHead key={index}>{label}</TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Array.from({ length: rows }, (_, row) => (
                        <TableRow key={row}>
                            {columns.map((label, column) => (
                                <TableCell key={column} data-label={label}>
                                    <Skeleton className={column === columns.length - 1
                                        ? "size-8"
                                        : column === 0 ? "h-4 w-36 max-w-full" : "h-4 w-24 max-w-full"}
                                    />
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default TableSkeleton;
