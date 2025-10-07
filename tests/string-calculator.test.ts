import { add } from '../src/string-calculator';

describe('String Calculator', () => {
  describe('add', () => {
    it('should return 0 for empty string', () => {
      expect(add('')).toBe(0);
    });

    it('should return the number itself for single number', () => {
      expect(add('1')).toBe(1);
    });

    it('should return sum for two numbers', () => {
      expect(add('1,5')).toBe(6);
    });

    it('should return sum for multiple numbers', () => {
      expect(add('1,2,3,4,5')).toBe(15);
    });

    it('should handle newline as delimiter', () => {
      expect(add('1\n2,3')).toBe(6);
    });

    it('should support custom delimiter', () => {
      expect(add('//;\n1;2')).toBe(3);
    });

    it('should throw error for negative numbers', () => {
      expect(() => add('-1')).toThrow('negative numbers not allowed -1');
    });

    it('should show all negative numbers in error message', () => {
      expect(() => add('2,-4,3,-5')).toThrow('negative numbers not allowed -4,-5');
    });
  });
});
