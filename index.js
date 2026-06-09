/**
 * JSON Schema Validator
 * A lightweight validator for JSON Schema Draft 7
 */

function validate({ data, schema, strict = false }) {
  const errors = [];
  const warnings = [];
  let propertiesChecked = 0;

  function addError(message, path = '') {
    errors.push({ message, path });
  }

  function addWarning(message, path = '') {
    warnings.push({ message, path });
  }

  function validateType(value, expectedType, path) {
    const actualType = Array.isArray(value) ? 'array' : typeof value === 'object' && value !== null ? 'object' : typeof value;
    
    if (expectedType === 'integer') {
      if (typeof value !== 'number' || !Number.isInteger(value)) {
        addError(`Expected integer at ${path}, got ${actualType}`, path);
        return false;
      }
    } else if (expectedType === 'number') {
      if (typeof value !== 'number') {
        addError(`Expected number at ${path}, got ${actualType}`, path);
        return false;
      }
    } else if (actualType !== expectedType) {
      addError(`Expected ${expectedType} at ${path}, got ${actualType}`, path);
      return false;
    }
    
    return true;
  }

  function validateProperty(value, propSchema, path) {
    propertiesChecked++;

    // Type validation
    if (propSchema.type) {
      if (!validateType(value, propSchema.type, path)) {
        return false;
      }
    }

    // String validations
    if (propSchema.type === 'string') {
      if (propSchema.minLength !== undefined && value.length < propSchema.minLength) {
        addError(`String at ${path} is too short (minimum: ${propSchema.minLength})`, path);
        return false;
      }
      if (propSchema.maxLength !== undefined && value.length > propSchema.maxLength) {
        addError(`String at ${path} is too long (maximum: ${propSchema.maxLength})`, path);
        return false;
      }
      if (propSchema.pattern) {
        const regex = new RegExp(propSchema.pattern);
        if (!regex.test(value)) {
          addError(`String at ${path} does not match pattern: ${propSchema.pattern}`, path);
          return false;
        }
      }
      if (propSchema.format === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          addError(`Invalid email format at ${path}`, path);
          return false;
        }
      }
      if (propSchema.format === 'uri') {
        try {
          new URL(value);
        } catch {
          addError(`Invalid URI format at ${path}`, path);
          return false;
        }
      }
    }

    // Number validations
    if (propSchema.type === 'number' || propSchema.type === 'integer') {
      if (propSchema.minimum !== undefined && value < propSchema.minimum) {
        addError(`Number at ${path} is below minimum (${propSchema.minimum})`, path);
        return false;
      }
      if (propSchema.maximum !== undefined && value > propSchema.maximum) {
        addError(`Number at ${path} exceeds maximum (${propSchema.maximum})`, path);
        return false;
      }
      if (propSchema.multipleOf !== undefined && value % propSchema.multipleOf !== 0) {
        addError(`Number at ${path} is not a multiple of ${propSchema.multipleOf}`, path);
        return false;
      }
    }

    // Array validations
    if (propSchema.type === 'array') {
      if (propSchema.minItems !== undefined && value.length < propSchema.minItems) {
        addError(`Array at ${path} has too few items (minimum: ${propSchema.minItems})`, path);
        return false;
      }
      if (propSchema.maxItems !== undefined && value.length > propSchema.maxItems) {
        addError(`Array at ${path} has too many items (maximum: ${propSchema.maxItems})`, path);
        return false;
      }
      if (propSchema.items) {
        value.forEach((item, index) => {
          validateProperty(item, propSchema.items, `${path}[${index}]`);
        });
      }
    }

    // Object validations
    if (propSchema.type === 'object' && propSchema.properties) {
      Object.keys(propSchema.properties).forEach(key => {
        if (value[key] !== undefined) {
          validateProperty(value[key], propSchema.properties[key], `${path}.${key}`);
        }
      });
    }

    // Enum validation
    if (propSchema.enum) {
      if (!propSchema.enum.includes(value)) {
        addError(`Value at ${path} must be one of: ${propSchema.enum.join(', ')}`, path);
        return false;
      }
    }

    return true;
  }

  // Check required properties
  if (schema.required) {
    schema.required.forEach(requiredProp => {
      if (data[requiredProp] === undefined) {
        addError(`Missing required property: ${requiredProp}`, requiredProp);
      }
    });
  }

  // Validate root type
  if (schema.type && !validateType(data, schema.type, 'root')) {
    return { valid: false, errors, warnings, propertiesChecked };
  }

  // Validate properties
  if (schema.properties) {
    Object.keys(data).forEach(key => {
      if (schema.properties[key]) {
        validateProperty(data[key], schema.properties[key], key);
      } else if (schema.additionalProperties === false) {
        addWarning(`Unexpected property: ${key}`, key);
      }
    });
  }

  const valid = errors.length === 0 && (!strict || warnings.length === 0);

  return {
    valid,
    errors,
    warnings,
    propertiesChecked
  };
}

module.exports = { validate };
