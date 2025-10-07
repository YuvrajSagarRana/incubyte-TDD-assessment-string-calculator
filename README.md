# String Calculator TDD Kata

A TypeScript implementation of the String Calculator TDD Kata following Test-Driven Development principles.

## 🎯 Objective

This project demonstrates Test-Driven Development (TDD) by implementing a simple String Calculator that can add numbers from a string input. The implementation follows the "Red → Green → Refactor" cycle with frequent commits showing progressive evolution.

## 🚀 Features

The String Calculator supports the following functionality:

1. **Empty String**: Returns 0 for empty input
2. **Single Number**: Returns the number itself
3. **Multiple Numbers**: Handles comma-separated numbers
4. **Newline Delimiters**: Supports `\n` as delimiter alongside commas
5. **Custom Delimiters**: Supports custom delimiters in format `//[delimiter]\n[numbers...]`
6. **Negative Number Validation**: Throws descriptive errors for negative numbers

## 📋 Requirements

- Node.js (v14 or higher)
- npm

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd string-calculator-tdd
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Running the Application

Run the demo application:
```bash
npm start
```

This will compile the TypeScript code and run a demonstration of all the string calculator features.

## 🧪 Running Tests

Run all tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with coverage:
```bash
npm run test:coverage
```

## 🏗️ Building

Build the TypeScript code:
```bash
npm run build
```

## 📝 Usage Examples

### Basic Usage

```typescript
import { add } from './src/string-calculator';

// Empty string
add(''); // Returns: 0

// Single number
add('1'); // Returns: 1

// Two numbers
add('1,5'); // Returns: 6

// Multiple numbers
add('1,2,3,4,5'); // Returns: 15
```

### Advanced Usage

```typescript
// Newline delimiters
add('1\n2,3'); // Returns: 6

// Custom delimiter
add('//;\n1;2'); // Returns: 3

// Error handling for negative numbers
add('-1'); // Throws: Error("negative numbers not allowed -1")
add('2,-4,3,-5'); // Throws: Error("negative numbers not allowed -4,-5")
```

## 🧩 TDD Implementation Steps

The implementation was built following these TDD steps:

1. ✅ **Empty string returns 0** - `""` → `0`
2. ✅ **Single number returns itself** - `"1"` → `1`
3. ✅ **Two numbers return sum** - `"1,5"` → `6`
4. ✅ **Handle multiple numbers** - `"1,2,3,4"` → `10`
5. ✅ **Handle new lines as delimiters** - `"1\n2,3"` → `6`
6. ✅ **Support custom delimiter** - `"//;\n1;2"` → `3`
7. ✅ **Throw error for negative numbers** - `"-1"` → `Error("negative numbers not allowed -1")`
8. ✅ **Show all negative numbers in error message** - `"2,-4,3,-5"` → `Error("negative numbers not allowed -4,-5")`
9. ✅ **Refactor for readability and clean code**

## 📁 Project Structure

```
string-calculator-tdd/
├── src/
│   └── string-calculator.ts    # Main implementation
├── tests/
│   └── string-calculator.test.ts # Test suite
├── package.json                # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── jest.config.js             # Jest configuration
└── README.md                  # This file
```

## 🏗️ Architecture

The implementation follows clean code principles with separated concerns:

- `add()`: Main function that orchestrates the calculation
- `extractDelimiterAndNumbers()`: Handles custom delimiter extraction
- `parseNumbers()`: Parses and normalizes number strings
- `validateNoNegativeNumbers()`: Validates and handles negative numbers

## 🧪 Test Coverage

The test suite covers all functional requirements with 8 test cases:

- Empty string handling
- Single number processing
- Multiple number addition
- Newline delimiter support
- Custom delimiter functionality
- Negative number error handling
- Multiple negative number error messages

## 📚 Technologies Used

- **TypeScript**: Type-safe JavaScript
- **Jest**: Testing framework
- **ts-jest**: TypeScript support for Jest

## 🤝 Contributing

This is a TDD kata implementation. Feel free to fork and experiment with different approaches or additional features.

## 📄 License

MIT License - see LICENSE file for details.
# incubyte-TDD-assessment-string-calculator
