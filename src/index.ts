#!/usr/bin/env node

import fs from "fs";
import chalk from "chalk";
import { Command } from "commander";
import { explainFile } from "./explain.js";

const program = new Command();

program
  .name("explain")
  .description("Explain the content of my file.")
  .version("1.0.0");

program.argument("<file>", "File to explain");
program.action(async (file) => {
  try {
    if (!fs.existsSync(file)) {
      console.log(chalk.red("file not found"));
      process.exit(1);
    }

    console.log(chalk.greenBright("Reading file content..."));
    const explaination = await explainFile({filePath:file});

    console.log(chalk.blueBright("\nExplaination\n"));
    console.log(chalk.greenBright(explaination));
  } catch (error) {
    if (error instanceof Error) {
      console.log(chalk.red(`Error: ${error.message}`));
    }
  }
});

program.parse();
