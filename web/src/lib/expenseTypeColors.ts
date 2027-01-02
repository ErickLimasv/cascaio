const colors: Record<string, string> = {
    "gasto pessoal": "#f87171",
    mercado: "#4ade80",
    conta: "#60a5fa",
    mensalidade: "#2dd4bf",
    alimentação: "#fbbf24",
    transporte: "#fb923c",
    saúde: "#c084fc",
    reserva: "#80b9ff",
    outros: "#9ca3af",
};

export function expenseTypeColor(name: string) {
    return colors[name.trim().toLowerCase()] ?? colors.outros;
}
