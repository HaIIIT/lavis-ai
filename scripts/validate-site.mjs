import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const routePaths = new Set([
  "/", "/trang-chu", "/giai-phap", "/san-pham", "/cong-nghe",
  "/gioi-thieu", "/lien-he", "/chinh-sach-bao-mat", "/dieu-khoan",
]);
const htmlFiles = [
  "index.html",
  ...walk("html"),
  ...walk("component").filter((file) => file.endsWith(".html")),
];
const htmlSources = htmlFiles.map((file) => ({
  file,
  content: fs.readFileSync(path.join(root, file), "utf8"),
}));
const allIds = new Set();
for (const { content } of htmlSources) {
  for (const match of content.matchAll(/\\bid=["']([^"']+)["']/g)) {
    allIds.add(match[1]);
  }
}

const errors = [];
for (const { file, content } of htmlSources) {
  for (const match of content.matchAll(/\\b(?:src|href)=["'](\\/[^"'?#]+)(?:[?#][^"']*)?["']/g)) {
    const urlPath = match[1];
    if (!routePaths.has(urlPath) && !fs.existsSync(path.join(root, urlPath.slice(1)))) {
      errors.push(file + ": missing local asset " + urlPath);
    }
  }
  for (const match of content.matchAll(/\\bhref=["']#([^"']+)["']/g)) {
    if (!allIds.has(match[1])) errors.push(file + ": missing anchor #" + match[1]);
  }
}
for (const file of [...walk("css")]) {
  const content = fs.readFileSync(path.join(root, file), "utf8");
  for (const match of content.matchAll(/url\\(\\s*["']?(\\/[^)"']+)["']?\\s*\\)/g)) {
    const urlPath = match[1].split("?")[0].split("#")[0];
    if (!fs.existsSync(path.join(root, urlPath.slice(1)))) {
      errors.push(file + ": missing CSS asset " + urlPath);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\\n"));
  process.exit(1);
}
console.log("Site validation passed: local assets and in-page anchors are valid.");

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target.replaceAll(path.sep, "/")];
  });
}
