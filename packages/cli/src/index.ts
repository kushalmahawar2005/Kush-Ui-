#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import fs from "fs-extra";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const registryPath = path.join(__dirname, "../registry/components.json");

const program = new Command();

program
  .name("kush-ui")
  .description("Add Kush UI components to your project (shadcn-style)")
  .version("0.1.0");

program
  .command("add")
  .argument("[components...]", "component names e.g. button spotlight-card")
  .option("--all", "add all registered components")
  .action(async (components: string[], options: { all?: boolean }) => {
    const registry = await fs.readJson(registryPath) as Record<string, { name: string; dependencies: string[] }>;
    const names = options.all ? Object.keys(registry) : components;

    if (!names.length) {
      console.log(chalk.yellow("Usage: npx kush-ui add <component>"));
      console.log(chalk.gray(`Available: ${Object.keys(registry).join(", ")}`));
      process.exit(1);
    }

    for (const name of names) {
      const entry = registry[name];
      if (!entry) {
        console.log(chalk.red(`Unknown component: ${name}`));
        continue;
      }
      console.log(chalk.green(`✓ Registered ${entry.name}`));
      console.log(chalk.gray(`  Install peers: ${entry.dependencies.join(", ")}`));
      console.log(chalk.gray("  Copy-to-src pipeline: wire component files in packages/cli/registry (beta)"));
    }

    console.log(chalk.cyan("\nTip: import from @kush-ui/core in monorepo, or wait for full file copy in next release."));
  });

program.parse();
