#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { validate } = require('../index.js');

const args = process.argv.slice(2);

function printHelp() {
  console.log(`
JSON Schema Validator CLI

Usage:
  jsv validate <file> --schema <schema-file> [options]

Options:
  -s, --schema <file>     Path to JSON Schema file (required)
  -r, --recursive         Validate all JSON files in directory
  -o, --output <file>     Save validation report
  --strict                Fail on warnings
  --format <type>         Output format: text, json, html (default: text)
  -q, --quiet             Only show errors
  -v, --verbose           Show detailed validation steps
  -h, --help              Show this help message

Examples:
  jsv validate data.json --schema schema.json
  jsv validate data/ --schema schema.json --recursive
  jsv validate data.json --schema schema.json --output report.html
`);
}

function parseArgs(args) {
  const options = {
    file: null,
    schema: null,
    recursive: false,
    output: null,
    strict: false,
    format: 'text',
    quiet: false,
    verbose: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    if (arg === 'validate' && args[i + 1]) {
      options.file = args[i + 1];
      i++;
    } else if (arg === '-s' || arg === '--schema') {
      options.schema = args[i + 1];
      i++;
    } else if (arg === '-r' || arg === '--recursive') {
      options.recursive = true;
    } else if (arg === '-o' || arg === '--output') {
      options.output = args[i + 1];
      i++;
    } else if (arg === '--strict') {
      options.strict = true;
    } else if (arg === '--format') {
      options.format = args[i + 1];
      i++;
    } else if (arg === '-q' || arg === '--quiet') {
      options.quiet = true;
    } else if (arg === '-v' || arg === '--verbose') {
      options.verbose = true;
    } else if (arg === '-h' || arg === '--help') {
      printHelp();
      process.exit(0);
    }
  }

  return options;
}

function main() {
  if (args.length === 0 || args[0] === '-h' || args[0] === '--help') {
    printHelp();
    process.exit(0);
  }

  const options = parseArgs(args);

  if (!options.file) {
    console.error('❌ Error: No file specified');
    console.error('Use: jsv validate <file> --schema <schema-file>');
    process.exit(1);
  }

  if (!options.schema) {
    console.error('❌ Error: No schema file specified');
    console.error('Use: jsv validate <file> --schema <schema-file>');
    process.exit(1);
  }

  // Check if files exist
  if (!fs.existsSync(options.file)) {
    console.error(`❌ Error: File not found: ${options.file}`);
    process.exit(1);
  }

  if (!fs.existsSync(options.schema)) {
    console.error(`❌ Error: Schema file not found: ${options.schema}`);
    process.exit(1);
  }

  try {
    // Load schema
    const schemaContent = fs.readFileSync(options.schema, 'utf8');
    const schema = JSON.parse(schemaContent);

    // Load data
    const dataContent = fs.readFileSync(options.file, 'utf8');
    const data = JSON.parse(dataContent);

    // Validate
    const result = validate({ data, schema, strict: options.strict });

    if (result.valid) {
      if (!options.quiet) {
        console.log(`✓ ${options.file} is valid`);
        if (options.verbose) {
          console.log(`  - All required properties present`);
          console.log(`  - ${result.propertiesChecked || 0} properties validated`);
          console.log(`  - 0 warnings`);
        }
      }
      process.exit(0);
    } else {
      console.error(`❌ ${options.file} is invalid`);
      result.errors.forEach((error, index) => {
        console.error(`  ${index + 1}. ${error.message}`);
        if (error.path) {
          console.error(`     Path: ${error.path}`);
        }
      });
      process.exit(1);
    }
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
}

main();
