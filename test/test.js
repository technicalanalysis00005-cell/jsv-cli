const { validate } = require('../index.js');
const assert = require('assert');

console.log('Running tests...\n');

// Test 1: Valid data
console.log('Test 1: Valid data');
const schema1 = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    age: { type: 'number', minimum: 0 }
  },
  required: ['name']
};

const data1 = {
  name: 'Alice',
  age: 30
};

const result1 = validate({ data: data1, schema: schema1 });
assert.strictEqual(result1.valid, true, 'Should be valid');
assert.strictEqual(result1.errors.length, 0, 'Should have no errors');
console.log('✓ Passed\n');

// Test 2: Missing required property
console.log('Test 2: Missing required property');
const data2 = {
  age: 30
};

const result2 = validate({ data: data2, schema: schema1 });
assert.strictEqual(result2.valid, false, 'Should be invalid');
assert.strictEqual(result2.errors.length, 1, 'Should have 1 error');
assert.strictEqual(result2.errors[0].message.includes('Missing required property'), true);
console.log('✓ Passed\n');

// Test 3: Wrong type
console.log('Test 3: Wrong type');
const data3 = {
  name: 'Bob',
  age: 'thirty'
};

const result3 = validate({ data: data3, schema: schema1 });
assert.strictEqual(result3.valid, false, 'Should be invalid');
assert.strictEqual(result3.errors.length, 1, 'Should have 1 error');
assert.strictEqual(result3.errors[0].message.includes('Expected number'), true);
console.log('✓ Passed\n');

// Test 4: Email format validation
console.log('Test 4: Email format validation');
const schema4 = {
  type: 'object',
  properties: {
    email: { type: 'string', format: 'email' }
  }
};

const data4a = { email: 'test@example.com' };
const result4a = validate({ data: data4a, schema: schema4 });
assert.strictEqual(result4a.valid, true, 'Valid email should pass');

const data4b = { email: 'invalid-email' };
const result4b = validate({ data: data4b, schema: schema4 });
assert.strictEqual(result4b.valid, false, 'Invalid email should fail');
console.log('✓ Passed\n');

// Test 5: Number constraints
console.log('Test 5: Number constraints');
const schema5 = {
  type: 'object',
  properties: {
    score: { type: 'number', minimum: 0, maximum: 100 }
  }
};

const data5a = { score: 50 };
const result5a = validate({ data: data5a, schema: schema5 });
assert.strictEqual(result5a.valid, true, 'Score within range should pass');

const data5b = { score: 150 };
const result5b = validate({ data: data5b, schema: schema5 });
assert.strictEqual(result5b.valid, false, 'Score above maximum should fail');

const data5c = { score: -10 };
const result5c = validate({ data: data5c, schema: schema5 });
assert.strictEqual(result5c.valid, false, 'Score below minimum should fail');
console.log('✓ Passed\n');

// Test 6: Array validation
console.log('Test 6: Array validation');
const schema6 = {
  type: 'object',
  properties: {
    tags: {
      type: 'array',
      items: { type: 'string' },
      minItems: 1,
      maxItems: 5
    }
  }
};

const data6a = { tags: ['javascript', 'nodejs'] };
const result6a = validate({ data: data6a, schema: schema6 });
assert.strictEqual(result6a.valid, true, 'Valid array should pass');

const data6b = { tags: [] };
const result6b = validate({ data: data6b, schema: schema6 });
assert.strictEqual(result6b.valid, false, 'Empty array should fail minItems');
console.log('✓ Passed\n');

// Test 7: Enum validation
console.log('Test 7: Enum validation');
const schema7 = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['active', 'inactive', 'pending'] }
  }
};

const data7a = { status: 'active' };
const result7a = validate({ data: data7a, schema: schema7 });
assert.strictEqual(result7a.valid, true, 'Valid enum value should pass');

const data7b = { status: 'unknown' };
const result7b = validate({ data: data7b, schema: schema7 });
assert.strictEqual(result7b.valid, false, 'Invalid enum value should fail');
console.log('✓ Passed\n');

console.log('All tests passed! ✓');
