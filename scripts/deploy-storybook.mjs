import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

execSync("storybook build", { stdio: "inherit" });
writeFileSync("storybook-static/.nojekyll", "");
execSync("gh-pages -d storybook-static -t", { stdio: "inherit" });
