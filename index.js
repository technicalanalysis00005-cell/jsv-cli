const Ajv = require('ajv');

/**
 * Validate JSON data against a JSON Schema
 * @param {Object} data - The JSON data to validate
 * @param {Object} schema - The JSON Schema to validate against
 * @returns {Object} - Validation result with 'valid' boolean and 'errors' array
 */
function validateJSON(data, schema) {
  const ajv = new Ajv({ allErrors: true, verbose: true });
  const validate = ajv.compile(schema);
  const valid = validate(data);
  
  return {
    valid,
    errors: validate.errors || []
  };
}

/**
 * Validate multiple JSON files against a schema
 * @param {Array} dataArray - Array of JSON data objects
 * @param {Object} schema - The JSON Schema to validate against
 * @returns {Array} - Array of validation results
 */
function validateMultiple(dataArray, schema) {
  return dataArray.map(data => validateJSON(data, schema));
}

module.exports = {
  validateJSON,
  validateMultiple
};
