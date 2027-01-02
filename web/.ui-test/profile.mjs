import { chromium } from "playwright-core";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { host: "127.0.0.1", port: 4193 } });
const origin = server.resolvedUrls.local[0];
const browser = await chromium.launch({ channel: "chrome", headless: true });
async function check(width) {
    const mobile = width < 600;
    const page = await browser.newPage({
        viewport: { width, height: 800 },
        isMobile: mobile,
        hasTouch: mobile,
        serviceWorkers: "block",
    });
    page.setDefaultTimeout(4500);
    const errors = [];
    let attempts = 0;
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", async (route) => {
        const req = route.request(),
            p = new URL(req.url()).pathname;
        if (/(ChangeNameDialog|SalaryDialog)-/.test(p))
            await new Promise((r) => setTimeout(r, 1100));
        if (
            req.url().startsWith(origin) &&
            !["xhr", "fetch"].includes(req.resourceType())
        )
            return route.continue();
        const headers = {
            "access-control-allow-origin": origin.slice(0, -1),
            "access-control-allow-credentials": "true",
            "access-control-allow-methods": "GET,POST,OPTIONS",
            "access-control-allow-headers": "content-type",
        };
        if (req.method() === "OPTIONS")
            return route.fulfill({ status: 204, headers });
        if (p.endsWith("/auth/logout")) {
            attempts++;
            await new Promise((r) => setTimeout(r, 1400));
            return route.fulfill({
                status: attempts === 1 ? 500 : 200,
                json: { message: "Falha simulada" },
                headers,
            });
        }
        if (p.endsWith("/auth"))
            return route.fulfill({
                json: {
                    name: "Teste",
                    email: "teste@example.org",
                    netSalary: "1000",
                },
                headers,
            });
        if (p.endsWith("/establishments/page"))
            return route.fulfill({
                json: { items: [], page: 1, total: 0, pages: 1, pageSize: 10 },
                headers,
            });
        errors.push(p);
        return route.abort();
    });
    const click = (l) => (mobile ? l.tap() : l.click());
    const account = page.getByRole("button", { name: /conta de teste/i });
    const item = (name) => page.getByRole("menuitem", { name });
    async function openMenu() {
        if (mobile && !(await account.isVisible()))
            await click(page.getByRole("button", { name: /alternar menu/i }));
        await click(account);
    }
    try {
        await page.goto(origin + "estabelecimentos");
        for (const name of [/mudar nome/i, /salário líquido/i]) {
            await openMenu();
            await click(item(name));
            const busy = item(/carregando/i);
            await busy.waitFor();
            assert.equal(await busy.getAttribute("aria-busy"), "true");
            assert.equal(
                await page.getByText(/Carregando formulário/i).count(),
                0,
            );
            const dialog = page.getByRole("dialog", { name });
            await dialog.waitFor();
            await click(dialog.getByRole("button", { name: "Cancelar" }));
            await dialog.waitFor({ state: "hidden" });
            console.log(width, name, "OK");
        }
        await openMenu();
        for (let n = 1; n <= 2; n++) {
            await click(item(/^Sair$/i));
            await item(/saindo/i).waitFor();
            await page.waitForTimeout(650);
            assert.ok(await item(/saindo/i).isVisible());
            assert.equal(attempts, n);
            if (n === 1) {
                await page
                    .getByText("Falha simulada", { exact: true })
                    .first()
                    .waitFor();
                await item(/^Sair$/i).waitFor();
            }
        }
        await page.waitForURL("**/login");
        await page.getByText("Boas-vindas").waitFor();
        assert.deepEqual(errors, []);
        console.log(width, "logout OK");
    } catch (e) {
        console.log(
            width,
            e.message.slice(0, 400),
            errors,
            (await page.locator("body").innerText()).slice(-300),
        );
        process.exitCode = 1;
    } finally {
        await page.close();
    }
}
try {
    await Promise.all([1366, 375].map(check));
} finally {
    await browser.close();
    await server.close();
}
