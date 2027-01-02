import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 4192 } });
const origin = server.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: "chrome", headless: true });
const routes = {
    gastos: "expenses",
    ganhos: "incomes",
    estabelecimentos: "establishments",
};
async function check(width, path) {
    const mobile = width < 600;
    const page = await browser.newPage({
        viewport: { width, height: mobile ? 667 : 860 },
        isMobile: mobile,
        hasTouch: mobile,
        locale: "pt-BR",
        serviceWorkers: "block",
    });
    page.setDefaultTimeout(4000);
    const errors = [],
        writes = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const resource = routes[path],
        store = resource === "establishments";
    const field = store ? "name" : "description";
    const shop = { id: 9, name: "Loja exemplo" },
        type = { id: 3, name: "Mercado" };
    const item = {
        id: 17,
        description: "Compra original",
        name: "Loja original",
        totalExpenses: 45,
        totalIncomes: 22,
        amount: "123.45",
        date: "2026-12-15T00:00:00.000Z",
        classification: "ESSENTIAL",
        expenseType: type,
        installmentCount: 2,
        establishment: shop,
        incomeType: "OTHER",
    };
    const original = item[field],
        changed = "Registro alterado " + "a".repeat(125);
    let rows = [item],
        fail = false,
        stage = "lista";
    await page.route("**/*", async (route) => {
        const req = route.request(),
            url = new URL(req.url()),
            method = req.method();
        if (store && url.pathname.includes("/EstablishmentDialog-")) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
        }
        if (
            req.url().startsWith(origin) &&
            !["fetch", "xhr"].includes(req.resourceType())
        )
            return route.continue();
        const headers = {
            "access-control-allow-origin": origin.slice(0, -1),
            "access-control-allow-credentials": "true",
            "access-control-allow-methods": "GET,PATCH,DELETE,OPTIONS",
            "access-control-allow-headers": "content-type",
        };
        const reply = (json, status = 200) =>
            route.fulfill({ json, status, headers });
        const p = url.pathname;
        if (method === "OPTIONS")
            return route.fulfill({ status: 204, headers });
        if (method === "GET") {
            if (p.endsWith("/auth"))
                return reply({ name: "Teste", email: "teste@example.org" });
            if (p.endsWith("/" + resource + "/page"))
                return reply({
                    items: rows,
                    total: rows.length,
                    pageSize: 10,
                    page: 1,
                    pages: 1,
                    establishments: [shop],
                });
            if (p.endsWith("/expenses/types")) return reply([type]);
            if (p.endsWith("/establishments")) return reply([shop]);
            if (p.endsWith("/establishments/17")) return reply(item);
        }
        if (
            ["PATCH", "DELETE"].includes(method) &&
            p.endsWith("/" + resource + "/17")
        ) {
            const body = req.postDataJSON();
            writes.push({ method, body });
            await new Promise((r) => setTimeout(r, 180));
            if (fail) return reply({ message: "Falha simulada" }, 500);
            if (method === "PATCH") Object.assign(item, body);
            else rows = [];
            return reply({});
        }
        errors.push(method + " " + p);
        return route.abort();
    });
    const dialog = page.getByRole("dialog"),
        input = dialog.locator("#" + field);
    const click = async (l) => (mobile ? l.tap() : l.click());
    const action = async (name) => {
        await click(page.getByRole("button", { name: /mais opções/i }).first());
        await click(page.getByRole("menuitem", { name }));
        await dialog.waitFor();
    };
    const button = (name) => dialog.getByRole("button", { name, exact: true });
    const close = async () => dialog.waitFor({ state: "hidden" });
    const row = page.locator("tbody tr").first();
    try {
        await page.goto(origin + path);
        await row.waitFor();
        if (store) {
            stage = "carregamento do cadastro";
            const add = page.getByRole("button", { name: /adicionar estabelecimento/i });
            await click(add);
            const busy = page.getByRole("button", { name: /carregando/i });
            await busy.waitFor();
            assert.ok(await busy.isDisabled());
            assert.equal(await page.getByText(/carregando formulário/i).count(), 0);
            await dialog.waitFor();
            assert.equal(await busy.count(), 0);
            await click(button("Cancelar"));
            await close();
            await add.waitFor();
        }
        stage = "cancelar edição";
        await action("Editar");
        await page.waitForFunction(
            ([id, text]) => document.getElementById(id)?.value === text,
            [field, original],
        );
        await input.fill("Descartar");
        await click(button("Cancelar"));
        await close();
        assert.equal(writes.length, 0);
        stage = "validação";
        await action("Editar");
        await input.waitFor();
        assert.equal(await input.inputValue(), original);
        if (mobile && store) await page.setViewportSize({ width, height: 270 });
        await input.fill("x");
        await click(button("Salvar"));
        await dialog.locator("[aria-invalid=true]").first().waitFor();
        assert.equal(writes.length, 0);
        if (mobile && store) {
            const box = await dialog.boundingBox();
            assert.ok(box.y >= 0 && box.y + box.height <= 270);
            await page.setViewportSize({ width, height: 667 });
        }
        stage = "erro de edição";
        await input.fill(changed);
        if (!store) {
            await dialog.locator("#amount").fill("987,65");
            await dialog.locator("#date").fill("2026-11-14");
            if (path === "gastos")
                await dialog.locator("#installmentCount").fill("");
        }
        fail = true;
        await click(button("Salvar"));
        await page
            .getByText("Falha simulada", { exact: true })
            .first()
            .waitFor();
        assert.equal(await input.inputValue(), changed);
        stage = "salvar edição";
        fail = false;
        await click(button("Salvar"));
        await close();
        assert.deepEqual(
            writes.map((x) => x.method),
            ["PATCH", "PATCH"],
        );
        const body = writes.at(-1).body;
        assert.equal(body[field].toLowerCase(), changed.toLowerCase());
        if (!store) {
            assert.equal(body.amount, 987.65);
            assert.equal(body.date, "2026-11-14");
            assert.equal(body.establishmentId, 9);
            if (path === "gastos") {
                assert.equal(body.expenseTypeId, 3);
                assert.equal(body.installmentCount, null);
            }
        }
        await row.filter({ hasText: /registro alterado/i }).waitFor();
        stage = "reabrir edição";
        await action("Editar");
        await input.waitFor();
        assert.equal(
            (await input.inputValue()).toLowerCase(),
            changed.toLowerCase(),
        );
        if (!store) {
            assert.equal(
                await dialog.locator("#amount").inputValue(),
                "987,65",
            );
            assert.equal(
                await dialog.locator("#date").inputValue(),
                "2026-11-14",
            );
        }
        await click(button("Cancelar"));
        await close();
        await page.reload();
        await row.filter({ hasText: /registro alterado/i }).waitFor();
        if (mobile) await page.setViewportSize({ width: 375, height: 320 });
        stage = "cancelar exclusão";
        await action("Excluir");
        await page.waitForTimeout(220);
        const bounds = await dialog.boundingBox();
        const overflow = await dialog.evaluate(
            (el) => el.scrollWidth - el.clientWidth,
        );
        if (
            bounds.y < 0 ||
            bounds.y + bounds.height > page.viewportSize().height ||
            overflow > 1
        )
            errors.push({ bounds, overflow });
        assert.match(await dialog.textContent(), /registro alterado/i);
        await click(button("Cancelar"));
        await close();
        assert.equal(writes.length, 2);
        stage = "erro de exclusão";
        await action("Excluir");
        fail = true;
        await Promise.all([
            page.waitForResponse(
                (r) => r.request().method() === "DELETE" && r.status() === 500,
            ),
            click(button("Excluir")),
        ]);
        await button("Excluir").waitFor();
        assert.equal(rows.length, 1);
        stage = "confirmar exclusão";
        fail = false;
        await click(button("Excluir"));
        await close();
        await row.waitFor({ state: "hidden" });
        await page
            .getByText(/ainda|inclua|cadastre/i)
            .last()
            .waitFor();
        await page.reload();
        await page
            .getByText(/ainda|inclua|cadastre/i)
            .last()
            .waitFor();
        assert.equal(await row.count(), 0);
        assert.deepEqual(
            writes.map((x) => x.method),
            ["PATCH", "PATCH", "DELETE", "DELETE"],
        );
        assert.deepEqual(errors, []);
        console.log("OK", width, path);
    } catch (e) {
        console.log(
            "FALHA",
            width,
            path,
            stage,
            e.message.slice(0, 240),
            errors,
            writes.length,
            (await page.locator("body").innerText()).slice(-270),
        );
        process.exitCode = 1;
    } finally {
        await page.close();
    }
}
try {
    for (const width of [1366, 375])
        await Promise.all(Object.keys(routes).map((p) => check(width, p)));
} finally {
    await browser.close();
    await server.close();
}
