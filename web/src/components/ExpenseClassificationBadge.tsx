import { Badge } from "@/components/ui/badge";
import { expenseClassifications } from "@/lib/expenseClassifications";
import type { Classification } from "@/services/expenses";

function ExpenseClassificationBadge({ classification }: { classification: Classification }) {
    const { label, icon: Icon, tone } = expenseClassifications[classification];

    return (
        <Badge variant="outline" className={tone} data-classification={classification}>
            <Icon aria-hidden="true" />
            {label}
        </Badge>
    );
}

export default ExpenseClassificationBadge;
