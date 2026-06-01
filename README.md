# JSON Schema Validator CLI

A lightweight command-line tool for validating JSON files against JSON Schema specifications.

## Features

- ✅ Validate JSON files against JSON Schema (Draft 7)
- 📝 Clear, human-readable error messages
- 🚀 Fast validation with detailed output
- 📦 Zero dependencies (uses Python's built-in jsonschema)

## Installation

```bash
pip install jsonschema
```

## Usage

```bash
python validator.py <json-file> <schema-file>
```

### Example

```bash
# Validate a user profile against a schema
python validator.py user.json user-schema.json
```

## Example Files

### user.json
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

### user-schema.json
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "name": {"type": "string"},
    "email": {"type": "string", "format": "email"},
    "age": {"type": "integer", "minimum": 0}
  },
  "required": ["name", "email"]
}
```

## Output

✅ **Valid JSON**: Displays success message with validation details
❌ **Invalid JSON**: Shows specific validation errors with paths and reasons

## Use Cases

- API request/response validation
- Configuration file validation
- Data quality checks
- CI/CD pipeline validation steps
- Development workflow automation

## License

MIT
