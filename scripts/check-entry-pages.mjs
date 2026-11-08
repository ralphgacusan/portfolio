import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom", configFile: false });
try {
  const { default: EntryDetails } = await server.ssrLoadModule("/src/pages/EntryDetails/EntryDetails.jsx");
  const { default: ProjectDetails } = await server.ssrLoadModule("/src/pages/ProjectDetails/ProjectDetails.jsx");
  const { projects } = await server.ssrLoadModule("/src/data/projects.js");
  const data = await server.ssrLoadModule("/src/data/experience.js");
  const render = (category, id) => renderToStaticMarkup(h(MemoryRouter, {
    initialEntries: [`/${category}/${id}`],
  }, h(Routes, null, h(Route, {
    path: `/${category}/:${category === "projects" ? "projectId" : "entryId"}`,
    element: category === "projects" ? h(ProjectDetails) : h(EntryDetails, { category }),
  }))));

  for (const category of ["experience", "education", "achievements", "certifications"]) {
    const ids = new Set();
    for (const entry of data[category]) {
      assert.ok(entry.id && !ids.has(entry.id), "Entry URLs must be unique within each category");
      ids.add(entry.id);
      assert.ok(entry.longDescription?.length > 80, "Each entry needs a detailed introduction");
      assert.ok(entry.story?.length >= 2, "Each entry needs developed story sections");
      const html = render(category, entry.id);
      assert.ok(html.includes(`href="/#${category}"`), "Back link must return to the correct home section");
      assert.ok(html.includes("<h1>"));
      assert.ok(!html.includes("Entry not found"));
      if (entry.verifyUrl) assert.ok(html.includes(`href="${entry.verifyUrl}"`));
      for (const src of [entry.image, entry.badge].filter(Boolean)) {
        assert.ok(src.startsWith("/") && existsSync(`public${src}`), `Missing cover image: ${src}`);
      }
    }
    assert.ok(render(category, "missing-entry").includes("Entry not found"));
  }

  const { default: Home } = await server.ssrLoadModule("/src/pages/Home/Home.jsx");
  const homepage = renderToStaticMarkup(h(MemoryRouter, null, h(Home)));
  assert.ok(!homepage.includes('aria-label="Enlarge image:'), "Homepage thumbnails must remain static");
  for (const certification of data.certifications) {
    assert.ok(!homepage.includes(certification.longDescription), "Certification descriptions belong on their detail pages");
    if (certification.verifyUrl) {
      assert.ok(homepage.includes(`href="${certification.verifyUrl}" target="_blank" rel="noopener noreferrer"`), "Homepage credentials must retain external verification links");
    }
  }

  assert.ok(render("achievements", "hack-it-up-2026").includes("FinSight"));
  assert.ok(render("achievements", "egovph-hackathon").includes("eBuhay"));

  const entry = data.experience[0];
  entry.story = [{ heading: "Lessons learned", paragraphs: ["First paragraph.", "<script>escaped</script>"] }];
  entry.images = [{ src: "/achievements/hack-it-up.jpg", alt: "Team photo", caption: "At the event" }];
  const html = render("experience", entry.id);
  assert.ok(html.includes("Lessons learned") && html.includes("First paragraph."));
  assert.ok(html.includes("&lt;script&gt;escaped&lt;/script&gt;"), "Essay text must be rendered safely");
  assert.ok(html.includes('alt="Team photo"') && html.includes("<figcaption>At the event</figcaption>"));
  assert.ok(html.includes('aria-label="Enlarge image: Team photo"'), "Gallery photos must open the image viewer");

  for (const [category, items] of Object.entries({ ...data, projects })) {
    if (!Array.isArray(items)) continue;
    for (const [index, item] of items.entries()) {
      const page = render(category, item.id);
      const navigation = page.match(/<nav class="entry-navigation"[\s\S]*?<\/nav>/)?.[0] || "";
      assert.equal(navigation.includes('rel="prev"'), index > 0, `${category} previous boundary`);
      assert.equal(navigation.includes('rel="next"'), index < items.length - 1, `${category} next boundary`);
      if (index > 0) assert.ok(navigation.includes(`href="/${category}/${items[index - 1].id}"`));
      if (index < items.length - 1) assert.ok(navigation.includes(`href="/${category}/${items[index + 1].id}"`));
    }
  }
  console.log("Checked all entry and project pages, navigation boundaries, missing entries, essays, image buttons, and verification links.");
} finally {
  await server.close();
}
