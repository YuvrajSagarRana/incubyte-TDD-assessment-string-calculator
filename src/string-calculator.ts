export function add(numbers: string): number {
  if (numbers === '') {
    return 0;
  }
  
  let delimiter = ',';
  let numbersToProcess = numbers;
  
  // Check for custom delimiter
  if (numbers.startsWith('//')) {
    const delimiterEnd = numbers.indexOf('\n');
    delimiter = numbers.substring(2, delimiterEnd);
    numbersToProcess = numbers.substring(delimiterEnd + 1);
  }
  
  // Replace newlines with the current delimiter to normalize
  const normalizedNumbers = numbersToProcess.replace(/\n/g, delimiter);
  const numberArray = normalizedNumbers.split(delimiter).map(num => parseInt(num));
  return numberArray.reduce((sum, num) => sum + num, 0);
}
