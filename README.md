# JSON Schema Validator CLI

A lightweight, zero-dependency command-line tool for validating JSON files against JSON Schema specifications with beautiful, human-readable output.

## Features

- ✅ Full JSON Schema Draft 7 support
- 🎨 Colorful, formatted validation error messages
- 📁 Validate single files or entire directories
- 🚀 Fast and lightweight
- 📊 Summary statistics for batch validation
- 💾 Export validation reports to JSON/HTML

## Installation

```bash
npm install -g json-schema-validator-cli
```

Or use directly with npx:

```bash
npx json-schema-validator-cli validate data.json --schema schema.json
```

## Usage

### Basic Validation

```bash
jsv validate data.json --schema schema.json
```

### Validate Multiple Files

```bash
jsv validate data/ --schema schema.json --recursive
```

### Generate HTML Report

```bash
jsv validate data.json --schema schema.json --report report.html
```

### Strict Mode

```bash
jsv validate data.json --schema schema.json --strict
```

## Example

**schema.json:**
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "age": { "type": "number", "minimum": 0 },
    "email": { "type": "string", "format": "email" }
  },
  "required": ["name", "email"]
}
```

**data.json:**
```json
{
  "name": "Alice",
  "age": 30,
  "email": "alice@example.com"
}
```

**Command:**
```bash
jsv validate data.json --schema schema.json
```

**Output:**
```
✓ data.json is valid
  - All required properties present
  - 3/3 properties validated
  - 0 warnings
```

## Options

| Option | Description |
|--------|-------------|
| `-s, --schema <file>` | Path to JSON Schema file (required) |
| `-r, --recursive` | Validate all JSON files in directory |
| `-o, --output <file>` | Save validation report |
| `--strict` | Fail on warnings |
| `--format <type>` | Output format: text, json, html (default: text) |
| `-q, --quiet` | Only show errors |
| `-v, --verbose` | Show detailed validation steps |

## API Usage

```javascript
const { validate } = require('json-schema-validator-cli');

const result = validate({
  data: { name: 'Bob', email: 'bob@test.com' },
  schema: schemaObject,
  strict: true
});

if (result.valid) {
  console.log('Valid!');
} else {
  console.error(result.errors);
}
```

## Development

```bash
# Clone repository
git clone https://github.com/technicalanalysis00005-cell/json-schema-validator.git

# Install dependencies
npm install

# Run tests
npm test

# Build
npm run build
```

## License

MIT License - see LICENSE file for details

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## Roadmap

- [ ] JSON Schema Draft 2020-12 support
- [ ] Custom validation rules
- [ ] Web UI for interactive validation
- [ ] VS Code extension
- [ ] CI/CD integration examples
