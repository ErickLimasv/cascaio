import { Badge } from "@/components/ui/badge";
import { incomeTypes } from "@/lib/incomeTypes";
import type { IncomeType } from "@/services/incomes";

function IncomeTypeBadge({ type }: { type: IncomeType }) {
    const { label, icon: Icon, tone } = incomeTypes[type];
    return (
        <Badge variant="outline" className={tone} data-classification={type}>
            <Icon aria-hidden="true" />
            {label}
        </Badge>
    );
}

export default IncomeTypeBadge;
