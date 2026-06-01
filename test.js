const { validateJSON, validateMultiple } = require('./index');

// Test schema
const schema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    age: { type: 'number', minimum: 0 },
    email: { type: 'string', format: 'email' }
  },
  required: ['name', 'age']
};

// Test cases
const validData = {
  name: 'John Doe',
  age: 30,
  email: 'john@example.com'
};

const invalidData = {
  name: 'Jane Doe',
  age: -5,  // Invalid: negative age
  email: 'not-an-email'
};

const missingRequired = {
  email: 'test@example.com'
  // Missing required 'name' and 'age'
};

console.log('Running tests...\n');

// Test 1: Valid data
const result1 = validateJSON(validData, schema);
console.log('Test 1 - Valid data:', result1.valid ? 'PASS' : 'FAIL');
if (!result1.valid) console.log('Errors:', result1.errors);

// Test 2: Invalid data (negative age)
const result2 = validateJSON(invalidData, schema);
console.log('Test 2 - Invalid data:', !result2.valid ? 'PASS' : 'FAIL');
if (!result2.valid) console.log('Expected errors found:', result2.errors.length > 0);

// Test 3: Missing required fields
const result3 = validateJSON(missingRequired, schema);
console.log('Test 3 - Missing required:', !result3.valid ? 'PASS' : 'FAIL');
if (!result3.valid) console.log('Expected errors found:', result3.errors.length > 0);

// Test 4: Multiple validation
const results = validateMultiple([validData, invalidData, missingRequired], schema);
console.log('Test 4 - Multiple validation:', results.length === 3 ? 'PASS' : 'FAIL');
console.log('  Valid count:', results.filter(r => r.valid).length);
console.log('  Invalid count:', results.filter(r => !r.valid).length);

console.log('\nAll tests completed!');
