export function add(numbers: string): number {
  if (numbers === '') {
    return 0;
  }
  
  const { delimiter, numbersToProcess } = extractDelimiterAndNumbers(numbers);
  const numberArray = parseNumbers(numbersToProcess, delimiter);
  validateNoNegativeNumbers(numberArray);
  
  return numberArray.reduce((sum, num) => sum + num, 0);
}

function extractDelimiterAndNumbers(input: string): { delimiter: string; numbersToProcess: string } {
  const defaultDelimiter = ',';
  
  if (!input.startsWith('//')) {
    return { delimiter: defaultDelimiter, numbersToProcess: input };
  }
  
  const delimiterEnd = input.indexOf('\n');
  const customDelimiter = input.substring(2, delimiterEnd);
  const numbersToProcess = input.substring(delimiterEnd + 1);
  
  return { delimiter: customDelimiter, numbersToProcess };
}

function parseNumbers(numbersToProcess: string, delimiter: string): number[] {
  const normalizedNumbers = numbersToProcess.replace(/\n/g, delimiter);
  return normalizedNumbers.split(delimiter).map(num => parseInt(num));
}

function validateNoNegativeNumbers(numbers: number[]): void {
  const negativeNumbers = numbers.filter(num => num < 0);
  if (negativeNumbers.length > 0) {
    throw new Error(`negative numbers not allowed ${negativeNumbers.join(',')}`);
  }
}
