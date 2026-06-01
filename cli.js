#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { validateJSON } = require('./index');
const chalk = require('chalk');

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    files: [],
    schema: null,
    verbose: false,
    quiet: false,
    strict: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    if (arg === '--schema' || arg === '-s') {
      options.schema = args[++i];
    } else if (arg === '--verbose' || arg === '-v') {
      options.verbose = true;
    } else if (arg === '--quiet' || arg === '-q') {
      options.quiet = true;
    } else if (arg === '--strict') {
      options.strict = true;
    } else if (arg === 'validate') {
      continue;
    } else if (!arg.startsWith('-')) {
      options.files.push(arg);
    }
  }

  return options;
}

function printUsage() {
  console.log(chalk.bold('\nJSON Schema Validator CLI\n'));
  console.log('Usage: json-schema-validator validate <files...> --schema <schema.json> [options]\n');
  console.log('Options:');
  console.log('  --schema, -s    Path to JSON Schema file (required)');
  console.log('  --verbose, -v   Show detailed validation errors');
  console.log('  --quiet, -q     Only show summary');
  console.log('  --strict        Fail on warnings\n');
  console.log('Example:');
  console.log('  json-schema-validator validate data.json --schema schema.json --verbose\n');
}

async function main() {
  const options = parseArgs();

  if (!options.schema || options.files.length === 0) {
    printUsage();
    process.exit(1);
  }

  // Load schema
  let schema;
  try {
    const schemaContent = fs.readFileSync(options.schema, 'utf8');
    schema = JSON.parse(schemaContent);
  } catch (error) {
    console.error(chalk.red(`Error loading schema: ${error.message}`));
    process.exit(1);
  }

  let totalFiles = 0;
  let validFiles = 0;
  let invalidFiles = 0;

  // Validate each file
  for (const file of options.files) {
    totalFiles++;
    
    try {
      const content = fs.readFileSync(file, 'utf8');
      const data = JSON.parse(content);
      
      const result = validateJSON(data, schema);
      
      if (result.valid) {
        validFiles++;
        if (!options.quiet) {
          console.log(chalk.green(`✓ ${file} - Valid`));
        }
      } else {
        invalidFiles++;
        if (!options.quiet) {
          console.log(chalk.red(`✗ ${file} - Invalid`));
          
          if (options.verbose && result.errors) {
            result.errors.forEach(error => {
              console.log(chalk.yellow(`  ${error.instancePath || '/'}: ${error.message}`));
            });
          }
        }
      }
    } catch (error) {
      invalidFiles++;
      if (!options.quiet) {
        console.log(chalk.red(`✗ ${file} - Error: ${error.message}`));
      }
    }
  }

  // Print summary
  console.log(chalk.bold('\nSummary:'));
  console.log(`Total files: ${totalFiles}`);
  console.log(chalk.green(`Valid: ${validFiles}`));
  console.log(chalk.red(`Invalid: ${invalidFiles}`));

  // Exit with appropriate code
  if (invalidFiles > 0) {
    process.exit(1);
  }
}

main().catch(error => {
  console.error(chalk.red(`Fatal error: ${error.message}`));
  process.exit(1);
});
