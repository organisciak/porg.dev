import { expect, test } from "@playwright/test";
import projects from "../src/lib/generated/projects.json" with { type: "json" };

const linksOf = (project) => [project.try, project.code, project.writeup].filter(Boolean);

test("projects page lists every project, newest first, with its links", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));

  const response = await page.goto("/projects");
  expect(response.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText("Projects");

  const dates = projects.map((project) => project.date);
  expect(dates).toEqual([...dates].sort().reverse());
  await expect(page.locator("article h2")).toHaveText(projects.map((project) => project.title));

  for (const project of projects) {
    const card = page.locator(`article#${project.slug}`);
    await expect(card).toContainText(project.description);
    const hrefs = await card
      .locator("a")
      .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    expect(hrefs).toEqual(linksOf(project));
  }

  expect(errors).toEqual([]);
});

test("project images and on-site links resolve", async ({ request }) => {
  for (const project of projects) {
    const local = [project.image, ...linksOf(project)].filter((url) => url.startsWith("/"));
    for (const url of local) {
      const response = await request.get(url);
      expect(response.ok(), url).toBeTruthy();
    }
  }
});

test("front page shows the three newest projects", async ({ page }) => {
  await page.goto("/");
  const widget = page.locator(".projects-section");
  await expect(widget.locator(".project-title")).toHaveText(
    projects.slice(0, 3).map((project) => project.title),
  );

  // Enter must follow the focused link, not the front page menu's selected item.
  await page.waitForSelector(".star", { state: "attached" });
  await widget.locator(".all-link").press("Enter");
  await expect(page).toHaveURL(/\/projects$/);
});

test("header, sitemap and llms.txt include projects", async ({ page, request }) => {
  await page.goto("/projects");
  await expect(page.locator('.site-header li.active a[href="/projects"]')).toBeVisible();

  expect(await (await request.get("/sitemap.xml")).text()).toContain("/projects/");

  const llms = await (await request.get("/llms.txt")).text();
  for (const project of projects) expect(llms).toContain(project.title);
});
