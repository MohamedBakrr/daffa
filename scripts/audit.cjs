const fs = require("fs");
const path = require("path");

const srcDir = path.resolve("daffa/src");
const indexHtml = path.resolve("daffa/index.html");

const unsplashUrls = new Map();
const localRefs = new Map();

function inspectFile(full) {
    const content = fs.readFileSync(full, "utf8");
    const lines = content.split("\n");
    lines.forEach((line, idx) => {
        // Unsplash regex
        const unsplashRegex = /(https:\/\/images\.unsplash\.com\/[^\s'"`]+)/g;
        let match;
        while ((match = unsplashRegex.exec(line)) !== null) {
            const url = match[1];
            if (!unsplashUrls.has(url)) unsplashUrls.set(url, []);
            unsplashUrls.get(url).push({
                file: path.relative(path.resolve("daffa"), full),
                line: idx + 1,
            });
        }

        // Local video or image references
        const localRegex = /(["'](\/(images|videos)\/[^"']+)["'])/g;
        while ((match = localRegex.exec(line)) !== null) {
            const ref = match[2];
            if (!localRefs.has(ref)) localRefs.set(ref, []);
            localRefs.get(ref).push({
                file: path.relative(path.resolve("daffa"), full),
                line: idx + 1,
            });
        }
    });
}

function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const item of fs.readdirSync(dir)) {
        const full = path.join(dir, item);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
            walk(full);
        } else if (/\.(jsx?|css|html)$/.test(item)) {
            inspectFile(full);
        }
    }
}

walk(srcDir);
if (fs.existsSync(indexHtml)) inspectFile(indexHtml);

console.log("=== AUDIT RESULTS ===");
console.log("Total unique Unsplash URLs found:", unsplashUrls.size);
for (const [url, refs] of unsplashUrls.entries()) {
    console.log("\nURL:", url);
    refs.forEach((r) => console.log(`  -> ${r.file}:${r.line}`));
}

console.log("\n=== LOCAL PUBLIC REFERENCES ===");
console.log("Total unique local refs found:", localRefs.size);
for (const [ref, refs] of localRefs.entries()) {
    console.log("\nRef:", ref);
    refs.forEach((r) => console.log(`  -> ${r.file}:${r.line}`));
}
