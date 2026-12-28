// Writes the rendered page into dist/index.html, so the content is there for
// search engines, link previews and visitors without JavaScript.
import { readFileSync, writeFileSync } from "node:fs";
import { render } from "../dist-ssr/entry-server.js";

const page = readFileSync("dist/index.html", "utf8");
const slot = '<div id="root"></div>';
if (!page.includes(slot)) throw new Error("Could not find the root element in dist/index.html");
writeFileSync("dist/index.html", page.replace(slot, () => `<div id="root">${render()}</div>`));
console.log("Prerendered dist/index.html");
