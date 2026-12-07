#!/usr/bin/env node

interface CliOptions {
  help: boolean;
  version: boolean;
  name: string;
}

const pkg = {
  name: "my-cli-tool",
  version: "0.1.0",
};

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    help: false,
    version: false,
    name: "world",
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg === "--version" || arg === "-v") {
      options.version = true;
    } else if (arg === "--name") {
      options.name = argv[++i] ?? options.name;
    }
  }

  return options;
}

function printHelp(): void {
  console.log(`
  ${pkg.name} v${pkg.version}

  Usage:
    my-cli [options]

  Options:
    -h, --help       Show help
    -v, --version    Show version number
        --name <n>   Name to greet (default: "world")
`);
}

function main(): void {
  const options = parseArgs(process.argv.slice(2));

  if (options.help) {
    printHelp();
    return;
  }

  if (options.version) {
    console.log(pkg.version);
    return;
  }

  console.log(`Hello, ${options.name}!`);
}

main();
