import { mkdir, copyFile, rm } from "node:fs/promises";

await rm("public", { recursive: true, force: true });
await mkdir("public", { recursive: true });

await copyFile("index.html", "public/index.html");
await copyFile("_headers", "public/_headers");

console.log("Built public/index.html from root index.html");
