export function add(numbers: string): number {
  if (numbers === '') {
    return 0;
  }
  
  // Replace newlines with commas to normalize delimiters
  const normalizedNumbers = numbers.replace(/\n/g, ',');
  const numberArray = normalizedNumbers.split(',').map(num => parseInt(num));
  return numberArray.reduce((sum, num) => sum + num, 0);
}
