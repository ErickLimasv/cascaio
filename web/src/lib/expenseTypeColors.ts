const colors: Record<string, string> = {
    "gasto pessoal": "var(--color-finance-negative)",
    mercado: "var(--color-finance-positive)",
    conta: "var(--color-finance-reserve)",
    mensalidade: "var(--color-expense-subscription)",
    alimentação: "var(--color-expense-food)",
    transporte: "var(--color-expense-transport)",
    saúde: "var(--color-expense-health)",
    reserva: "var(--color-finance-reserve)",
    outros: "var(--color-expense-other)",
};

export function expenseTypeColor(name: string) {
    return colors[name.trim().toLowerCase()] ?? colors.outros;
}
