import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectsDirectory = path.join(__dirname, "../src/projects");
const outputFile = path.join(__dirname, "../src/lib/generated/projects.json");

function generateProjectList() {
  console.log("Generating project list...");

  const projects = fs
    .readdirSync(projectsDirectory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((filename) => {
      const content = fs.readFileSync(path.join(projectsDirectory, filename), "utf-8");
      const frontmatterMatch = content.match(/---\r?\n([\s\S]*?)\r?\n---/);
      if (!frontmatterMatch) return null;

      const metadata = {};
      frontmatterMatch[1].split(/\r?\n/).forEach((line) => {
        const [key, ...valueParts] = line.split(":");
        if (!key || !valueParts.length) return;
        metadata[key.trim()] = valueParts
          .join(":")
          .trim()
          .replace(/^(['"])(.*)\1$/, "$2");
      });

      return { ...metadata, slug: filename.replace(/\.md$/, "") };
    })
    .filter(Boolean)
    // Newest first
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, JSON.stringify(projects, null, 2));
  console.log(`Generated project list with ${projects.length} projects`);
}

generateProjectList();
