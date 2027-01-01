import test from "node:test";
import assert from "node:assert/strict";
import { financialPeriod, budgetLimits } from "../src/lib/financialPeriod.ts";

const january = new Date(2027, 0, 1);
const bill = {
    date: "2027-01-01",
    classification: "ESSENTIAL",
    expenseType: { name: "Conta" },
    establishment: { id: 1, name: "Loja" },
    amount: "100.00",
};

test("renda extra não altera os limites do salário", () => {
    const incomes = ["2200", "800"].map(amount => ({ date: bill.date, amount }));
    assert.equal(financialPeriod(january, [], incomes).income, 300000);
    assert.deepEqual(budgetLimits(220000), { essential: 132000, optional: 66000, reserve: 22000 });
});

test("parcelas na virada do ano preservam todos os centavos", () => {
    const expenses = [{ ...bill, date: "2026-12-31", installmentCount: 3 }];
    const december = financialPeriod(new Date(2026, 11, 1), expenses, []);
    const annual = financialPeriod(january, expenses, [], true);
    assert.equal(december.expense, 3334);
    assert.equal(annual.expense, 6666);
    assert.deepEqual(annual.months.slice(0, 3).map(row => row.expense), [3333, 3333, 0]);
    assert.equal(annual.groups.get("Conta"), 6666);
    assert.equal(annual.ranking[0].essential, 6666);
});

test("reserva fica fora dos gastos e contas se agrupam por estabelecimento", () => {
    const annual = financialPeriod(january, [
        bill,
        { ...bill, classification: "RESERVE" },
        { ...bill, classification: "NON_ESSENTIAL", expenseType: { name: "Mensalidade" } },
        { ...bill, establishment: null },
    ], [], true);
    assert.equal(annual.reserve, 10000);
    assert.equal(annual.expense, 30000);
    assert.equal(annual.months[0].bills.get("Loja"), 20000);
    assert.equal(annual.months[0].bills.get("Sem estabelecimento"), 10000);
    assert.deepEqual(annual.ranking, [{ label: "Loja", essential: 10000, optional: 10000 }]);
});

test("ranking inclui apenas os dez maiores totais", () => {
    const expenses = Array.from({ length: 12 }, (_, id) => ({
        ...bill, amount: String(id + 1), establishment: { id, name: String(id) },
    }));
    const { ranking } = financialPeriod(january, expenses, [], true);
    assert.equal(ranking.length, 10);
    assert.equal(ranking[0].essential, 1200);
    assert.equal(ranking[9].essential, 300);
});
