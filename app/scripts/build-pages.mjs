// Builds the published site: the showcase becomes index.html and the app demo.html.
import { execSync } from "node:child_process";
import { renameSync } from "node:fs";

execSync("npm run build", { stdio: "inherit", env: { ...process.env, VITE_DEMO_URL: "demo.html" } });
renameSync("dist/index.html", "dist/demo.html");
renameSync("dist/showcase.html", "dist/index.html");
