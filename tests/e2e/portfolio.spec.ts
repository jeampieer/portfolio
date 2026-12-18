import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("redirects to Spanish, renders the eight sections and has no runtime errors", async ({
    page,
}, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Ideas que tomanforma en código."
    );
    await expect(page.locator("main > section")).toHaveCount(8);
    const experiences = page.locator("#experiences");
    await expect(experiences.locator("article")).toHaveCount(2);
    await expect(experiences).toContainText("Egresados UTP");
    await expect(experiences).toContainText("IGH · Inveritas Global Holdings");
    await expect(experiences.getByRole("heading", { level: 2 })).toHaveText(
        "Experiencias que suman."
    );
    // An empty images directory must render useful content without broken image requests.
    for (const card of await experiences.locator("article").all()) {
        const image = card.locator("img");
        if ((await image.count()) === 0) {
            await expect(card.getByText("Captura pendiente", { exact: true })).toBeAttached();
            await expect(card.locator("a")).toHaveCount(0);
        } else {
            await image.scrollIntoViewIfNeeded();
            await expect(image).toHaveJSProperty("complete", true);
            expect(
                await image.evaluate((element: HTMLImageElement) => element.naturalWidth)
            ).toBeGreaterThan(0);
            await expect(image).toHaveCSS("object-fit", "contain");
            await expect(card.locator("figcaption .original-image-link")).toHaveAttribute(
                "href",
                /^\/images\/experiences\//
            );
        }
    }
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: testInfo.outputPath("desktop.png"), animations: "disabled" });
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(experiences.getByRole("heading", { level: 2 })).toHaveText(
        "Experiences that shape my journey."
    );
    await expect(experiences).toContainText("Published on LinkedIn by");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("to life in code.");
    expect(errors).toEqual([]);
});

test("education and languages preserve confirmed dates and academic status in both locales", async ({
    page,
}) => {
    await page.goto("/es#education");
    const section = page.locator("#education");
    const cards = section.locator("article");
    await expect(cards).toHaveCount(2);
    await expect(section.getByRole("heading", { level: 2 })).toHaveText("Mi educación");
    await expect(cards.nth(0)).toContainText("Universidad Tecnológica del Perú (UTP)");
    await expect(cards.nth(0).getByRole("heading")).toHaveText("Ingeniería de Software");
    await expect(cards.nth(0)).toContainText("2026 – Actualidad");
    await expect(cards.nth(0).locator(".education-status")).toHaveText("En curso");
    await expect(cards.nth(1)).toContainText("IDAT – Instituto de Educación Superior");
    await expect(cards.nth(1).getByRole("heading")).toHaveText(
        "Desarrollo de Sistemas de Información"
    );
    await expect(cards.nth(1).locator(".education-period")).toHaveText("2023");
    await expect(cards.nth(1).locator(".education-status")).toHaveText("Egresado");
    await expect(section.locator(".education-location")).toHaveText(["Lima, Perú", "Lima, Perú"]);
    await expect(section.locator("dt")).toHaveText(["Español", "Inglés", "Italiano"]);
    await expect(section.locator(".language-level")).toHaveText(["Nativo", "Intermedio", "Básico"]);
    await expect(section.locator(".language-description")).toHaveText(
        "Lectura técnica y comunicación oral/escrita"
    );
    expect(
        await page.locator("main > section").evaluateAll((elements) => elements.map((el) => el.id))
    ).toEqual([
        "hero",
        "projects",
        "about",
        "education",
        "stack",
        "experiences",
        "labs",
        "contact",
    ]);
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(section.getByRole("heading", { level: 2 })).toHaveText("My education");
    await expect(cards.nth(0).getByRole("heading")).toHaveText("Software Engineering");
    await expect(cards.nth(0)).toContainText("2026 – Present");
    await expect(cards.nth(0).locator(".education-status")).toHaveText("In progress");
    await expect(cards.nth(1).getByRole("heading")).toHaveText("Information Systems Development");
    await expect(cards.nth(1).locator(".education-status")).toHaveText("Graduate");
    await expect(section.locator("dt")).toHaveText(["Spanish", "English", "Italian"]);
    await expect(section.locator(".language-level")).toHaveText([
        "Native",
        "Intermediate",
        "Basic",
    ]);
    await expect(section.locator(".language-description")).toHaveText(
        "Technical reading and spoken/written communication"
    );
});

test("every document starts dark despite saved or system preferences and allows a manual toggle", async ({
    page,
    request,
}) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.addInitScript(() => localStorage.setItem("theme", "light"));
    await page.goto("/es");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(await (await request.get("/es")).text()).toMatch(/<html[^>]*data-theme="dark"/);
    await page.getByRole("button", { name: "Activar tema claro" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page
        .locator("#projects article")
        .first()
        .getByRole("link", { name: "Explorar proyecto", exact: true })
        .click();
    await expect(page).toHaveURL(/\/es\/projects\/plenaris$/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Activar tema claro" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByRole("button", { name: "Switch to dark theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("archive order, direct detail and language switch preserve the project", async ({ page }) => {
    await page.goto("/es");
    const archive = page.locator("#projects");
    await expect(archive.locator("article")).toHaveCount(4);
    await expect(archive.locator("article h3")).toHaveText([
        "Plenaris — Software para centros de terapia",
        "GM Social — Gestión de estudios y trabajo de campo",
        "IPERC Antapaccay — Gestión de riesgos y permisos de trabajo",
        "Servicio MFA para plataformas empresariales",
    ]);
    await expect(archive.getByRole("button", { name: "Proyecto siguiente" })).toBeVisible();
    await expect(archive.getByRole("heading", { name: "Orbital Signal" })).toHaveCount(0);
    await expect(archive.locator(".contribution-summary")).toHaveCount(4);
    const response = await page.goto("/es/projects/orbital-signal");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "La arquitectura" })).toBeVisible();
    await expect(page.locator("header .desktop-navigation a[aria-current]")).toHaveText(
        "Proyectos"
    );
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en\/projects\/orbital-signal$/);
    await expect(page.getByRole("heading", { name: "The architecture" })).toBeVisible();
    await page.getByRole("link", { name: "Back to projects" }).first().click();
    await expect(page).toHaveURL(/\/en#projects$/);
    await expect(archive.locator("article")).toHaveCount(4);
});

test("IPERC case preserves verified scope, mobile attribution and simulated gallery context", async ({
    page,
    request,
}) => {
    await page.goto("/es#projects");
    const card = page.locator("#projects article").filter({
        has: page.getByRole("heading", { name: /^IPERC Antapaccay/ }),
    });
    await page.getByRole("button", { name: /^Mostrar proyecto: IPERC Antapaccay/ }).click();
    await expect(card.locator(".contribution-summary")).toContainText("otros integrantes");
    await card.getByRole("link", { name: "Explorar proyecto", exact: true }).click();
    await expect(page).toHaveURL(/\/es\/projects\/iperc-antapaccay$/);
    await expect(page).toHaveTitle(/IPERC Antapaccay — Gestión de riesgos/);
    await expect(page.locator(".project-detail-header .eyebrow")).toHaveText(
        "04 / FULL STACK EMPRESARIAL · PROYECTO PRIVADO"
    );
    await expect(page.locator(".project-external-links a, .project-artwork")).toHaveCount(0);
    await expect(page.locator("#case-participation")).toContainText(
        "La aplicación móvil fue desarrollada por otros integrantes"
    );
    await expect(page.locator(".project-features h3")).toHaveCount(6);
    await expect(page.locator(".project-features")).toContainText(
        "no crea ni firma documentos IPERC/PETAR"
    );
    await expect(page.locator(".project-features")).toContainText("trabajo en altura e izaje");
    await expect(page.locator("#case-impact")).toContainText(
        "no verifican la integración con el backend"
    );
    await expect(page.locator(".project-cover figcaption")).toContainText(
        "respuestas de API simuladas"
    );
    await expect(page.locator(".project-gallery-notice")).toContainText("datos sintéticos");
    const images = page.locator(".project-cover img, .project-gallery img");
    await expect(images).toHaveCount(4);
    for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty("naturalWidth", 1920);
        await expect(image).toHaveJSProperty("naturalHeight", 1080);
    }
    const originals = page.locator(".project-gallery figcaption .original-image-link");
    await expect(originals).toHaveCount(3);
    for (const link of await originals.all()) {
        const href = await link.getAttribute("href");
        expect(href).toMatch(/^\/images\/projects\/iperc-antapaccay\//);
        const response = await request.get(href!);
        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toContain("image/png");
    }
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en\/projects\/iperc-antapaccay$/);
    await expect(page).toHaveTitle(/IPERC Antapaccay — Risk assessment/);
    await expect(page.locator("#case-participation")).toContainText("Other team members");
    await expect(page.locator(".project-gallery-notice")).toContainText("simulated API responses");
    await expect(page.locator(".project-features")).toContainText(
        "work at height and lifting operations"
    );
    await page.getByRole("link", { name: "Back to projects" }).first().click();
    await expect(page).toHaveURL(/\/en#projects$/);
});

test("Plenaris case leads the archive with its public site, own authorship and demo captures", async ({
    page,
    request,
}) => {
    await page.goto("/es#projects");
    const card = page.locator("#projects article").first();
    await expect(card.getByRole("heading", { level: 3 })).toHaveText(
        "Plenaris — Software para centros de terapia"
    );
    await expect(card.locator(".contribution-summary")).toContainText("único desarrollador");
    await expect(card.locator(".contribution-summary")).toContainText("Claude Code y Codex");
    await card.getByRole("link", { name: "Explorar proyecto", exact: true }).click();
    await expect(page).toHaveURL(/\/es\/projects\/plenaris$/);
    await expect(page).toHaveTitle(/Plenaris — Software para centros de terapia/);
    await expect(page.locator(".project-detail-header .eyebrow")).toHaveText(
        "05 / SAAS PROPIO · EN PRODUCCIÓN / 2026"
    );
    const site = page.locator(".project-external-links a");
    await expect(site).toHaveCount(1);
    await expect(site).toHaveText("Visitar proyecto");
    await expect(site).toHaveAttribute("href", "https://plenaris.pe");
    await expect(site).toHaveAttribute("target", "_blank");
    await expect(site).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.locator("#case-decisions")).toContainText("seguridad a nivel de fila (RLS)");
    await expect(page.locator("#case-impact")).toContainText("5 de diciembre de 2026");
    await expect(page.locator(".project-features h3")).toHaveCount(6);
    await expect(page.locator(".project-cover figcaption")).toContainText("datos ficticios");
    await expect(page.locator(".project-gallery-notice")).toContainText("datos ficticios");
    const images = page.locator(".project-cover img, .project-gallery img");
    await expect(images).toHaveCount(5);
    for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty("complete", true);
        await expect(image).toHaveJSProperty("naturalWidth", 1280);
    }
    const originals = page.locator(".project-gallery figcaption .original-image-link");
    await expect(originals).toHaveCount(4);
    for (const link of await originals.all()) {
        const href = await link.getAttribute("href");
        expect(href).toMatch(/^\/images\/projects\/plenaris\/0[1-4]-[a-z-]+\.webp$/);
        const response = await request.get(href!);
        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toContain("image/webp");
    }
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en\/projects\/plenaris$/);
    await expect(page).toHaveTitle(/Plenaris — Software for therapy centers/);
    await expect(page.locator(".project-external-links a")).toHaveText("Visit project");
    await expect(page.locator("#case-participation")).toContainText("only developer");
    await expect(page.locator(".project-gallery-notice")).toContainText("fictitious data");
    await page.getByRole("link", { name: "Back to projects" }).first().click();
    await expect(page).toHaveURL(/\/en#projects$/);
});

test("full stack case has a working demo gallery, original images and bilingual navigation", async ({
    page,
    request,
}) => {
    await page.goto("/es");
    const archive = page.locator("#projects");
    await archive
        .locator("article")
        .filter({ has: page.getByRole("heading", { name: /^GM Social/ }) })
        .getByRole("link", { name: "Explorar proyecto", exact: true })
        .click();
    await expect(page).toHaveURL(/\/es\/projects\/plataforma-encuestas-gm$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "GM Social — Gestión de estudios y trabajo de campo"
    );
    await expect(page.locator(".project-detail-header .eyebrow")).toHaveText(
        "03 / FULL STACK EMPRESARIAL · PROYECTO PRIVADO"
    );
    await expect(page.locator(".project-external-links a")).toHaveCount(0);
    await expect(page.locator(".project-features h3")).toHaveCount(8);
    await expect(page.locator(".project-gallery-notice")).toContainText(
        "no representan resultados reales"
    );
    const images = page.locator(".project-gallery img");
    await expect(images).toHaveCount(8);
    for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty("complete", true);
        await expect(image).toHaveJSProperty("naturalWidth", 1920);
        await expect(image).toHaveJSProperty("naturalHeight", 1080);
        const ratio = await image.evaluate((element) => {
            const { width, height } = element.getBoundingClientRect();
            return width / height;
        });
        expect(ratio).toBeCloseTo(16 / 9, 2);
    }
    const originals = page.locator(".project-gallery figcaption .original-image-link");
    await expect(originals).toHaveCount(8);
    for (const link of await originals.all()) {
        const href = await link.getAttribute("href");
        expect(href).toMatch(/^\/images\/projects\/plataforma-encuestas-gm\//);
        const response = await request.get(href!);
        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toContain("image/png");
    }
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en\/projects\/plataforma-encuestas-gm$/);
    await expect(page).toHaveTitle(/GM Social — Social study and fieldwork management/);
    await expect(page.locator(".project-gallery-notice")).toContainText(
        "do not represent real study results"
    );
    await expect(page.getByRole("heading", { name: "Mobile integration contract" })).toBeVisible();
    await expect(
        page.getByRole("link", {
            name: "Open original screenshot: Fieldwork dashboard",
            exact: true,
        })
    ).toHaveAttribute("href", "/images/projects/plataforma-encuestas-gm/01-dashboard.png");
    await page.getByRole("link", { name: "Back to projects" }).first().click();
    await expect(page).toHaveURL(/\/en#projects$/);
});

test("orbital lab responds to keyboard, trajectory, pause and reset", async ({ page }) => {
    await page.goto("/es#labs");
    const speed = page.getByRole("slider", { name: "Velocidad orbital" });
    await speed.focus();
    await page.keyboard.press("ArrowRight");
    await expect(speed).toHaveValue("1.25");
    await expect(page.locator("output")).toHaveText("1.25×");
    await page.getByRole("button", { name: "Elíptica", exact: true }).click();
    await expect(page.getByRole("button", { name: "Elíptica", exact: true })).toHaveAttribute(
        "aria-pressed",
        "true"
    );
    await page.getByRole("button", { name: "Pausar animación" }).click();
    await expect(page.locator(".lab-orbiter")).toHaveCSS("animation-play-state", "paused");
    await page.getByRole("button", { name: "Restablecer" }).click();
    await expect(speed).toHaveValue("1");
    await expect(page.getByRole("button", { name: "Circular", exact: true })).toHaveAttribute(
        "aria-pressed",
        "true"
    );
    await expect(page.locator(".lab-orbiter")).toHaveCSS("animation-play-state", "running");
});

test("backend case has verified screenshots, locale navigation and deployment attribution", async ({
    page,
    request,
}) => {
    await page.goto("/es");
    const archive = page.locator("#projects article").filter({
        has: page.getByRole("heading", {
            name: "Servicio MFA para plataformas empresariales",
            exact: true,
        }),
    });
    await page.getByRole("button", { name: /^Mostrar proyecto: Servicio MFA/ }).click();
    await expect(archive).toHaveCount(1);
    await expect(archive.getByRole("heading", { name: "Orbital Signal" })).toHaveCount(0);
    await expect(archive.locator(".project-cover-link img")).toHaveAttribute(
        "src",
        "/images/projects/servicio-mfa/01-api-codigo-valido.png"
    );
    await archive.getByRole("link", { name: "Explorar proyecto", exact: true }).click();
    await expect(page).toHaveURL(/\/es\/projects\/servicio-mfa$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Servicio MFA para plataformas empresariales"
    );
    await expect(
        page.getByText(/Despliegue inicial realizado por otro integrante del equipo/)
    ).toBeVisible();
    await expect(page.locator(".project-detail-header .eyebrow")).toHaveText(
        "02 / BACKEND EMPRESARIAL · PROYECTO PRIVADO"
    );
    await expect(page.locator(".project-detail .project-artwork")).toHaveCount(0);
    await expect(page.locator(".project-cover figcaption")).toContainText("cliente de prueba");
    await expect(page.locator(".project-gallery-notice")).toContainText("datos sintéticos");
    const images = page.locator(".project-cover img, .project-gallery img");
    await expect(images).toHaveCount(5);
    for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty("complete", true);
        await expect(image).toHaveJSProperty("naturalWidth", 1920);
        await expect(image).toHaveJSProperty("naturalHeight", 1080);
        const ratio = await image.evaluate((element) => {
            const { width, height } = element.getBoundingClientRect();
            return width / height;
        });
        expect(ratio).toBeCloseTo(16 / 9, 2);
    }
    const originals = page.locator(".project-gallery figcaption .original-image-link");
    await expect(originals).toHaveCount(4);
    for (const link of await originals.all()) {
        await expect(link).toHaveAttribute("target", "_blank");
        const href = await link.getAttribute("href");
        expect(href).toMatch(/^\/images\/projects\/servicio-mfa\//);
        const response = await request.get(href!);
        expect(response.status()).toBe(200);
        expect(response.headers()["content-type"]).toContain("image/png");
    }
    await expect(page.locator(".project-external-links a")).toHaveCount(0);
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en\/projects\/servicio-mfa$/);
    await expect(page).toHaveTitle(/MFA service for enterprise platforms/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "MFA service for enterprise platforms"
    );
    await expect(
        page.getByText(/Initial deployment performed by another team member/)
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Engineering decisions" })).toBeVisible();
    await expect(page.locator(".project-gallery-notice")).toContainText("not a product interface");
    await expect(
        page.getByRole("link", {
            name: "Open original screenshot: Valid verification code",
            exact: true,
        })
    ).toHaveAttribute("href", "/images/projects/servicio-mfa/01-api-codigo-valido.png");
    await page.getByRole("link", { name: "Back to projects" }).first().click();
    await expect(page).toHaveURL(/\/en#projects$/);
});

test("reduced motion disables orbit animation and keeps content visible", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/es#labs");
    await expect(
        page.getByText("Movimiento reducido activo: la señal permanece estática.")
    ).toBeVisible();
    await expect(page.locator(".lab-orbiter")).toHaveCSS("animation-name", "none");
    await expect(page.getByRole("button", { name: "Reanudar animación" })).toBeDisabled();
    await expect(page.getByRole("heading", { name: "Orbital playground" })).toBeVisible();
});

test("mobile navigation closes on Escape and section selection", async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/es");
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: testInfo.outputPath("mobile.png"), animations: "disabled" });
    const menu = page.locator(".compact-menu > summary");
    await menu.click();
    await expect(page.locator("#compact-navigation")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(page.locator("#compact-navigation")).toBeHidden();
    await menu.click();
    await page.locator("#compact-navigation").getByRole("link", { name: "Proyectos" }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator("#compact-navigation")).toBeHidden();
});

for (const width of [360, 390, 768, 1280, 1920]) {
    test(`no horizontal overflow at ${width}px in either language`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        for (const locale of ["es", "en"]) {
            await page.goto(`/${locale}`);
            await page.evaluate(() => document.fonts.ready);
            const dimensions = await page.evaluate(() => ({
                scroll: document.documentElement.scrollWidth,
                viewport: document.documentElement.clientWidth,
            }));
            expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.viewport);
        }
    });
}

for (const locale of ["es", "en"]) {
    for (const theme of ["dark", "light"]) {
        test(`WCAG A/AA automated checks: ${locale}, ${theme}`, async ({ page }) => {
            await page.emulateMedia({ reducedMotion: "reduce" });
            await page.goto(`/${locale}`);
            if (theme === "light")
                await page
                    .getByRole("button", {
                        name: locale === "es" ? "Activar tema claro" : "Switch to light theme",
                    })
                    .click();
            const result = await new AxeBuilder({ page })
                .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
                .analyze();
            expect(result.violations).toEqual([]);
        });
    }
}

test("project detail passes automated accessibility checks", async ({ page }) => {
    for (const slug of [
        "orbital-signal",
        "plenaris",
        "servicio-mfa",
        "plataforma-encuestas-gm",
        "iperc-antapaccay",
    ]) {
        await page.goto(`/en/projects/${slug}`);
        const result = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze();
        expect(result.violations).toEqual([]);
    }
});

test("missing pages return 404 and local preview stays unindexed", async ({ request, page }) => {
    for (const path of [
        "/fr",
        "/fr-CA",
        "/fr.invalid",
        "/es/projects/missing.invalid",
        "/fr/projects/servicio-mfa",
        "/es/projects/missing",
        "/en/projects/missing",
        "/es/missing/path",
    ]) {
        const response = await request.get(path);
        expect(response.status()).toBe(404);
    }
    const cv = await request.get("/documents/Jeampieer-Limahuaya-CV.pdf");
    expect(cv.status()).toBe(200);
    expect(cv.headers()["content-type"]).toContain("application/pdf");
    expect((await request.get("/icon.svg")).status()).toBe(200);
    await page.goto("/fr");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta señal no llegó.");
    await page.goto("/en/projects/missing");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This signal didn't arrive.");
    await page.goto("/es");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex, nofollow"
    );
    expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
    await expect(page.locator('a[href=""], a[href="#"], a[href="mailto:"]')).toHaveCount(0);
});

test("content and project routes remain readable without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/es");
    await expect(page.getByRole("heading", { name: "Más allá del código." })).toBeVisible();
    await expect(page.locator("#experiences article")).toHaveCount(2);
    await expect(page.locator("#experiences")).toContainText("Egresados UTP");
    await expect(page.locator("#experiences")).toContainText("IGH · Inveritas Global Holdings");
    await expect(page.locator("#education article")).toHaveCount(2);
    await expect(page.locator("#education")).toContainText("Ingeniería de Software");
    await expect(page.locator("#education .education-status")).toHaveText(["En curso", "Egresado"]);
    await expect(page.locator("#education dt")).toHaveText(["Español", "Inglés", "Italiano"]);
    await expect(page.locator("#projects article")).toHaveCount(4);
    await expect(page.getByRole("heading", { name: "Orbital Signal", exact: true })).toHaveCount(0);
    await page.goto("http://127.0.0.1:3100/es/projects/orbital-signal");
    await expect(page.getByRole("heading", { name: "Orbital Signal", exact: true })).toBeVisible();
    await page.goto("http://127.0.0.1:3100/es");
    await page
        .locator("article")
        .filter({
            has: page.getByRole("heading", {
                name: "Servicio MFA para plataformas empresariales",
                exact: true,
            }),
        })
        .getByRole("link", { name: "Explorar proyecto", exact: true })
        .click();
    await expect(page).toHaveURL(/\/es\/projects\/servicio-mfa$/);
    await expect(page.getByRole("heading", { name: "Mi participación" })).toBeVisible();
    await expect(page.locator(".project-gallery figcaption .original-image-link")).toHaveCount(4);
    await expect(page.locator(".project-gallery-notice")).toContainText("datos sintéticos");
    await page.goto("http://127.0.0.1:3100/es");
    await page
        .locator("article")
        .filter({ has: page.getByRole("heading", { name: /^GM Social/ }) })
        .getByRole("link", { name: "Explorar proyecto", exact: true })
        .click();
    await expect(page).toHaveURL(/\/es\/projects\/plataforma-encuestas-gm$/);
    await expect(page.getByRole("heading", { name: "Funcionalidades principales" })).toBeVisible();
    await expect(page.locator(".project-gallery figcaption .original-image-link")).toHaveCount(8);
    await page.goto("http://127.0.0.1:3100/en");
    await page
        .locator("#projects article")
        .filter({ has: page.getByRole("heading", { name: /^IPERC Antapaccay/ }) })
        .getByRole("link", { name: "Explore project", exact: true })
        .click();
    await expect(page).toHaveURL(/\/en\/projects\/iperc-antapaccay$/);
    await expect(page.locator("#case-participation")).toContainText("Other team members");
    await expect(page.locator(".project-gallery-notice")).toContainText("simulated API responses");
    await expect(page.locator(".project-gallery figcaption .original-image-link")).toHaveCount(3);
    await context.close();
});

test("skip link is the first keyboard destination", async ({ page }) => {
    await page.goto("/es");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
});

test("header exposes education, secondary sections and mobile CV while preserving locale anchors", async ({
    page,
}) => {
    await page.goto("/es#education");
    const header = page.locator(".site-header");
    await expect(header.locator('.desktop-navigation a[aria-current="location"]')).toHaveText(
        "Educación"
    );
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en#education$/);
    await expect(header.locator('.desktop-navigation a[aria-current="location"]')).toHaveText(
        "Education"
    );
    await header.locator(".more-menu summary").click();
    await header.getByRole("link", { name: "Experiences & community", exact: true }).click();
    await expect(header.locator(".more-menu summary")).toHaveClass(/active/);
    await expect(header.locator(".more-menu")).not.toHaveAttribute("open");
    await page.setViewportSize({ width: 1024, height: 800 });
    await header.locator(".compact-menu summary").click();
    await expect(header.getByRole("link", { name: "Download CV" })).toBeVisible();
    await header.getByRole("link", { name: "Education", exact: true }).click();
    await expect(page).toHaveURL(/#education$/);
    await expect(header.locator(".compact-menu")).not.toHaveAttribute("open");
    await header.locator(".compact-menu summary").click();
    await page.locator(".education-card").first().click();
    await expect(header.locator(".compact-menu")).not.toHaveAttribute("open");
});

test("native disclosures and archive navigation work without JavaScript on mobile", async ({
    browser,
}) => {
    const context = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 360, height: 800 },
    });
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/es");
    await page.locator(".compact-menu summary").click();
    await expect(
        page.locator("#compact-navigation").getByRole("link", { name: "Descargar CV" })
    ).toBeVisible();
    await page
        .locator("#compact-navigation")
        .getByRole("link", { name: "Educación", exact: true })
        .click();
    await expect(page).toHaveURL(/#education$/);
    await expect(page.locator("#education")).toContainText("Ingeniería de Software");
    await context.close();
});

test("project CTA responds to direct hover and keyboard focus while preserving card interactions", async ({
    page,
}) => {
    await page.goto("/es#about");
    const identity = page.locator(".identity-card").first();
    await identity.scrollIntoViewIfNeeded();
    await expect(identity).toHaveCSS("transform", "none");
    await identity.hover();
    await expect(identity).toHaveCSS("transform", "none");
    const project = page.locator(".project-card").first();
    await project.scrollIntoViewIfNeeded();
    await project.hover({ position: { x: 8, y: 8 } });
    await expect(project).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -3)");
    const action = project.getByRole("link", { name: "Explorar proyecto", exact: true });
    const cta = action.locator(".project-card-cta");
    await expect(cta).toHaveCSS("transform", "none");
    const initialBackground = await cta.evaluate(
        (element) => getComputedStyle(element).backgroundColor
    );
    expect((await cta.boundingBox())!.height).toBeGreaterThanOrEqual(48);
    await cta.hover();
    await expect(cta).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -2)");
    expect(await cta.evaluate((element) => getComputedStyle(element).backgroundColor)).not.toBe(
        initialBackground
    );
    await page.mouse.move(0, 0);
    await action.focus();
    await expect(cta).toHaveCSS("outline-style", "solid");
    await expect(project).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, -3)");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await cta.hover();
    await expect(cta).toHaveCSS("transform", "none");
    await expect(project).toHaveCSS("transform", "none");
});

test("lab pauses outside the viewport and reduced motion hydrates without errors", async ({
    page,
}) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/es#labs");
    await expect(page.getByRole("button", { name: "Reanudar animación" })).toBeDisabled();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator(".lab-orbiter")).toHaveCSS("animation-play-state", "running");
    await page.locator("#about").scrollIntoViewIfNeeded();
    await expect(page.locator(".lab-orbiter")).toHaveCSS("animation-play-state", "paused");
    await page.locator("#labs").scrollIntoViewIfNeeded();
    await expect(page.locator(".lab-orbiter")).toHaveCSS("animation-play-state", "running");
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en#labs$/);
    await expect(page.getByRole("button", { name: "Pause animation", exact: true })).toBeEnabled();
    expect(errors).toEqual([]);
});

test("case index preserves its anchor across languages and keeps verified contribution before cover", async ({
    page,
}) => {
    await page.goto("/es/projects/servicio-mfa");
    const contribution = page.locator(".case-contribution");
    await expect(contribution).toContainText("Despliegue inicial a cargo de otro integrante");
    expect(
        await contribution.evaluate(
            (el) =>
                !!(
                    el.compareDocumentPosition(document.querySelector(".project-cover")!) &
                    Node.DOCUMENT_POSITION_FOLLOWING
                )
        )
    ).toBe(true);
    await page
        .getByRole("navigation", { name: "En este caso" })
        .getByRole("link", { name: "Mi participación" })
        .click();
    await expect(page).toHaveURL(/#case-participation$/);
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page).toHaveURL(/\/en\/projects\/servicio-mfa#case-participation$/);
    await expect(page.locator("#case-participation h2")).toHaveText("My contribution");
});

test("project viewer traps focus, navigates, fits, scrolls originals and restores focus and page scroll", async ({
    page,
}, testInfo) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/es/projects/plataforma-encuestas-gm#case-gallery");
    const trigger = page.locator(".viewer-trigger").first();
    await trigger.scrollIntoViewIfNeeded();
    const scroll = await page.evaluate(() => window.scrollY);
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Cerrar visor" })).toBeFocused();
    await expect(dialog.getByRole("button", { name: "Captura anterior" })).toBeDisabled();
    await expect(dialog).toContainText("no representan resultados reales");
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
    await page.keyboard.press("Shift+Tab");
    expect(await page.evaluate(() => document.activeElement?.closest("dialog") !== null)).toBe(
        true
    );
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByRole("status")).toHaveText("2 de 8");
    await dialog.getByRole("button", { name: "Tamaño original" }).click();
    await expect(dialog.locator("img")).toHaveCSS("width", "1920px");
    const imageRegion = dialog.getByRole("region");
    await imageRegion.focus();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => imageRegion.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
    await dialog.getByRole("button", { name: "Ajustar a pantalla" }).click();
    await expect(dialog.locator(".viewer-viewport")).not.toHaveClass(/viewer-original-size/);
    const fit = await imageRegion.evaluate((el) => ({
        width: el.clientWidth,
        scroll: el.scrollWidth,
        height: el.clientHeight,
        scrollHeight: el.scrollHeight,
    }));
    expect(fit.scroll).toBeLessThanOrEqual(fit.width);
    expect(fit.scrollHeight).toBeLessThanOrEqual(fit.height);
    const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
    expect(axe.violations).toEqual([]);
    await page.screenshot({
        path: testInfo.outputPath("viewer-desktop.png"),
        animations: "disabled",
    });
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBeCloseTo(scroll, 0);
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("touch viewer shares community captures and preserves publishers", async ({
    browser,
}, testInfo) => {
    const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
        reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/en#experiences");
    const trigger = page.locator(".experience-capture").first();
    await trigger.tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Published on LinkedIn by Egresados UTP");
    await dialog.getByRole("button", { name: "Next screenshot" }).tap();
    await expect(dialog).toContainText("IGH · Inveritas Global Holdings");
    await expect(dialog.getByRole("status")).toHaveText("2 of 2");
    await dialog.getByRole("button", { name: "Original size" }).tap();
    await expect(dialog.locator("img")).toHaveCSS("width", "2052px");
    await page.screenshot({
        path: testInfo.outputPath("viewer-mobile-original.png"),
        animations: "disabled",
    });
    await dialog.getByRole("button", { name: "Close viewer" }).tap();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await context.close();
});

test("404 recovery starts dark and uses brand, loaded fonts and separate localized actions", async ({
    page,
}) => {
    await page.goto("/es");
    await page.getByRole("button", { name: "Activar tema claro" }).click();
    await page.goto("/fr");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator(".not-found .brand")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.fonts.check('16px "Space Grotesk Variable"'))).toBe(
        true
    );
    await page.getByRole("link", { name: "Go to home in English" }).click();
    await expect(page).toHaveURL(/\/en$/);
    await page.goto("/en/projects/missing");
    await page.locator(".not-found").getByRole("link", { name: "Explore projects" }).click();
    await expect(page).toHaveURL(/\/en#projects$/);
});

test("viewer links and both 404 variants remain usable without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/es/projects/servicio-mfa#case-gallery");
    const link = page.locator(".viewer-trigger").first();
    const href = await link.getAttribute("href");
    const popupPromise = page.waitForEvent("popup");
    await link.press("Enter");
    const original = await popupPromise;
    await expect(original).toHaveURL(`http://127.0.0.1:3100${href}`);
    await original.close();
    for (const path of ["/fr", "/en/projects/missing", "/es/missing/path"]) {
        const response = await page.goto(`http://127.0.0.1:3100${path}`);
        expect(response?.status()).toBe(404);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await expect(page.locator(".not-found-actions a")).toHaveCount(2);
    }
    await context.close();
});

test("brand returns to the top repeatedly and from a project detail in both locales", async ({
    page,
}) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const locale of ["es", "en"]) {
        await page.goto(`/${locale}#education`);
        const brand = page.locator(".site-header .brand");
        await brand.click();
        await expect(page).toHaveURL(new RegExp(`/${locale}#top$`));
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
        // Scroll without changing the hash, then click the same brand destination again.
        await page.locator("#contact").scrollIntoViewIfNeeded();
        await brand.click();
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
        await page.goto(`/${locale}/projects/servicio-mfa`);
        await brand.click();
        await expect(page).toHaveURL(new RegExp(`/${locale}#top$`));
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    }
});

test("project cards open from their summary, empty padding and keyboard with one link per card", async ({
    page,
}) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/es#projects");
    const cards = page.locator("#projects article");
    for (const card of await cards.all()) {
        await expect(card.getByRole("link")).toHaveCount(1);
    }
    const summary = await cards.nth(0).locator(".contribution-summary").boundingBox();
    const card = await cards.nth(0).boundingBox();
    await cards.nth(0).click({
        position: {
            x: summary!.x - card!.x + summary!.width / 2,
            y: summary!.y - card!.y + summary!.height / 2,
        },
    });
    await expect(page).toHaveURL(/\/es\/projects\/plenaris$/);
    await page.goto("/es#projects");
    await page.getByRole("button", { name: /^Mostrar proyecto: Servicio MFA/ }).click();
    await cards
        .filter({ has: page.getByRole("heading", { name: /^Servicio MFA/ }) })
        .click({ position: { x: 8, y: 8 } });
    await expect(page).toHaveURL(/\/es\/projects\/servicio-mfa$/);
    await page.goto("/en#projects");
    const action = cards.nth(0).getByRole("link", { name: "Explore project", exact: true });
    await action.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/en\/projects\/plenaris$/);
});

test("greeting repeats writing and erasing while reduced motion keeps the full text static", async ({
    page,
}) => {
    await page.goto("/es");
    const greeting = page.locator(".typewriter");
    await expect(greeting).toHaveText("Hola, soy Jeampieer.");
    // Sample the browser animation at representative points, without waiting a whole cycle.
    const samples = await greeting.evaluate((el) => {
        const animation = el.getAnimations()[0];
        animation.pause();
        return [0, 3000, 5500, 6000, 9000].map((time) => {
            animation.currentTime = time;
            return el.getBoundingClientRect().width;
        });
    });
    expect(samples[0]).toBe(0);
    expect(samples[1]).toBeGreaterThan(100);
    expect(samples[2]).toBeLessThan(samples[1]);
    expect(samples[3]).toBe(0);
    expect(samples[4]).toBeCloseTo(samples[1], 1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(greeting).toHaveCSS("animation-name", "none");
    await expect(greeting).toHaveCSS("max-width", "none");
    await expect(page.locator(".typing-cursor")).toHaveCSS("animation-name", "none");
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(greeting).toHaveText("Hi, I'm Jeampieer.");
});

test("portrait signal follows its orbit, pause works with keyboard and halo keeps the photo stable", async ({
    page,
}, testInfo) => {
    for (const [locale, theme] of [
        ["es", "dark"],
        ["en", "light"],
    ]) {
        await page.goto(`/${locale}`);
        if (theme === "light")
            await page.getByRole("button", { name: "Switch to light theme", exact: true }).click();
        const orbit = page.locator(".hero-orbiter");
        const halo = page.locator(".orbit-halo");
        const portrait = page.locator(".portrait");
        await expect(orbit).toHaveCSS("animation-play-state", "running");
        await expect(orbit).toHaveCSS("animation-duration", "28s");
        const pause = page.getByRole("button", {
            name: locale === "es" ? "Pausar animaciones" : "Pause animations",
            exact: true,
        });
        await pause.focus();
        await page.keyboard.press("Enter");
        await expect(orbit).toHaveCSS("animation-play-state", "paused");
        await expect(page.locator(".typewriter")).toHaveCSS("animation-name", "none");
        const positions = await orbit.evaluate((el) => {
            const animation = el.getAnimations()[0];
            return [0, 7000, 14000, 21000].map((time) => {
                animation.currentTime = time;
                const point = el.querySelector(".satellite-one")!.getBoundingClientRect();
                const core = document.querySelector(".orbital-core")!.getBoundingClientRect();
                return {
                    x: point.x + point.width / 2 - core.x - core.width / 2,
                    y: point.y + point.height / 2 - core.y - core.height / 2,
                };
            });
        });
        const radii = positions.map(({ x, y }) => Math.hypot(x, y));
        expect(Math.max(...radii) - Math.min(...radii)).toBeLessThan(1);
        expect(positions[0].x).toBeGreaterThan(0);
        expect(positions[1].y).toBeGreaterThan(0);
        expect(positions[2].x).toBeLessThan(0);
        expect(positions[3].y).toBeLessThan(0);
        await page.mouse.move(0, 0);
        const before = await portrait.boundingBox();
        const opacity = await halo.evaluate((el) => Number(getComputedStyle(el).opacity));
        await page.locator(".orbital-art").hover();
        await expect(halo).toHaveCSS("opacity", theme === "dark" ? "1" : "0.85");
        expect(Number(await halo.evaluate((el) => getComputedStyle(el).opacity))).toBeGreaterThan(
            opacity
        );
        expect(await portrait.boundingBox()).toEqual(before);
        await expect(portrait).toHaveCSS("transform", "none");
        await page.screenshot({ path: testInfo.outputPath(`portrait-desktop-${theme}.png`) });
        await page
            .getByRole("button", {
                name: locale === "es" ? "Reanudar animaciones" : "Resume animations",
                exact: true,
            })
            .click();
        await expect(orbit).toHaveCSS("animation-play-state", "running");
        await expect(page.locator(".typewriter")).toHaveCSS("animation-name", "type-in");
    }
});

test("portrait pauses offscreen and in a hidden document, and reduced motion hydrates without errors", async ({
    page,
}) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/es");
    const orbit = page.locator(".hero-orbiter");
    await expect(orbit).toHaveCSS("animation-name", "none");
    await expect(page.getByRole("button", { name: "Movimiento reducido activo" })).toBeDisabled();
    await expect(page.locator(".hero-orbit-trail")).toBeHidden();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(orbit).toHaveCSS("animation-play-state", "running");
    await page.locator("#education").scrollIntoViewIfNeeded();
    await expect(orbit).toHaveCSS("animation-play-state", "paused");
    await page.locator(".site-header .brand").click();
    await expect(orbit).toHaveCSS("animation-play-state", "running");
    // Simulate the document lifecycle event without relying on the test runner's tab focus.
    await page.evaluate(() => {
        Object.defineProperty(document, "hidden", { configurable: true, value: true });
        document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(orbit).toHaveCSS("animation-play-state", "paused");
    await expect(page.locator(".typewriter")).toHaveCSS("animation-play-state", "paused");
    await page.evaluate(() => {
        Reflect.deleteProperty(document, "hidden");
        document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(orbit).toHaveCSS("animation-play-state", "running");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.getByRole("link", { name: "Read in English" }).click();
    await expect(page.getByRole("button", { name: "Reduced motion enabled" })).toBeDisabled();
    await expect(orbit).toHaveCSS("animation-name", "none");
    expect(errors).toEqual([]);
});

test("portrait controls work on touch and the no-JavaScript hero stays static and readable", async ({
    browser,
}, testInfo) => {
    const touch = await browser.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
    });
    const page = await touch.newPage();
    await page.goto("/es");
    const orbit = page.locator(".hero-orbiter");
    await page.locator("#education").scrollIntoViewIfNeeded();
    await expect(orbit).toHaveCSS("animation-play-state", "paused");
    await page.locator(".orbital-art").scrollIntoViewIfNeeded();
    await expect(orbit).toHaveCSS("animation-play-state", "running");
    await expect
        .poll(async () => (await page.locator(".portrait").boundingBox())!.width)
        .toBeGreaterThan(150);
    await page.getByRole("button", { name: "Pausar animaciones", exact: true }).tap();
    await expect(orbit).toHaveCSS("animation-play-state", "paused");
    await page.screenshot({ path: testInfo.outputPath("portrait-mobile.png") });
    await page.getByRole("button", { name: "Reanudar animaciones", exact: true }).tap();
    await expect(orbit).toHaveCSS("animation-play-state", "running");
    await touch.close();
    const staticContext = await browser.newContext({ javaScriptEnabled: false });
    const staticPage = await staticContext.newPage();
    for (const locale of ["es", "en"]) {
        await staticPage.goto(`/${locale}`);
        await expect(staticPage.locator(".typewriter")).toHaveCSS("animation-name", "none");
        await expect(staticPage.locator(".typewriter")).toHaveCSS("max-width", "none");
        await expect(staticPage.locator(".hero-orbiter")).toHaveCSS("animation-name", "none");
        await expect(staticPage.locator(".portrait")).toBeVisible();
        await expect(staticPage.locator(".hero-motion-toggle")).toBeHidden();
    }
    await staticContext.close();
});
