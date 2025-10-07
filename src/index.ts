import { add } from './string-calculator';

console.log('🧮 String Calculator TDD Kata Demo\n');

// Demo examples
const examples = [
  { input: '', description: 'Empty string' },
  { input: '1', description: 'Single number' },
  { input: '1,5', description: 'Two numbers' },
  { input: '1,2,3,4,5', description: 'Multiple numbers' },
  { input: '1\n2,3', description: 'Newline delimiters' },
  { input: '//;\n1;2', description: 'Custom delimiter' },
  { input: '2,-4,3,-5', description: 'Negative numbers (error)' }
];

console.log('📋 Running examples:\n');

examples.forEach((example, index) => {
  try {
    const result = add(example.input);
    console.log(`${index + 1}. ${example.description}: ${example.input} → ${result}`);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.log(`${index + 1}. ${example.description}: ${example.input} → Error: ${errorMessage}`);
  }
});

console.log('\n✅ Demo completed! Run `npm test` to see all tests.');
