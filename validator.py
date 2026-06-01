#!/usr/bin/env python3
"""
JSON Schema Validator CLI
A simple command-line tool for validating JSON files against JSON Schema specifications.
"""

import json
import sys
from pathlib import Path

try:
    from jsonschema import validate, ValidationError, Draft7Validator
    from jsonschema.exceptions import SchemaError
except ImportError:
    print("❌ Error: jsonschema library not found.")
    print("Install it with: pip install jsonschema")
    sys.exit(1)


def load_json_file(filepath):
    """Load and parse a JSON file."""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"❌ Error: File not found: {filepath}")
        sys.exit(1)
    except json.JSONDecodeError as e:
        print(f"❌ Error: Invalid JSON in {filepath}")
        print(f"   {e}")
        sys.exit(1)


def validate_json(data, schema):
    """Validate JSON data against a schema."""
    try:
        # Create validator
        validator = Draft7Validator(schema)
        
        # Check if schema itself is valid
        validator.check_schema(schema)
        
        # Validate the data
        errors = list(validator.iter_errors(data))
        
        if errors:
            print(f"❌ Validation failed with {len(errors)} error(s):\n")
            for i, error in enumerate(errors, 1):
                path = " → ".join(str(p) for p in error.path) if error.path else "root"
                print(f"{i}. Path: {path}")
                print(f"   Error: {error.message}")
                if error.validator:
                    print(f"   Validator: {error.validator}")
                print()
            return False
        else:
            print("✅ Validation successful!")
            print(f"   JSON data conforms to the schema.")
            return True
            
    except SchemaError as e:
        print(f"❌ Error: Invalid schema")
        print(f"   {e}")
        sys.exit(1)


def main():
    """Main entry point."""
    if len(sys.argv) != 3:
        print("Usage: python validator.py <json-file> <schema-file>")
        print("\nExample:")
        print("  python validator.py user.json user-schema.json")
        sys.exit(1)
    
    json_file = sys.argv[1]
    schema_file = sys.argv[2]
    
    print(f"📄 Loading JSON file: {json_file}")
    data = load_json_file(json_file)
    
    print(f"📋 Loading schema file: {schema_file}")
    schema = load_json_file(schema_file)
    
    print(f"\n🔍 Validating...\n")
    
    success = validate_json(data, schema)
    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
