import { capitalize } from "./script";  
import { reverseString } from "./script";
import { calculator } from "./script";
import { caesarCipher } from "./script";
import { analyzeArray } from "./script";

test('capitalize function capitalizes the first letter of a string', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('world')).toBe('World');
});

test('reverseString function reverses a string', () => {
    expect(reverseString('hello')).toBe('olleh');
    expect(reverseString('world')).toBe('dlrow');
});

test('calculator function performs basic arithmetic operations', () => {
    const calc = calculator(10, 5);
    expect(calc.add()).toBe(15);
    expect(calc.subtract()).toBe(5);
    expect(calc.multiply()).toBe(50);
    expect(calc.divide()).toBe(2);
});

test('caesarCipher function shifts letters by the specified amount', () => {
    expect(caesarCipher('hello', 3)).toBe('khoor');
    expect(caesarCipher('world', 3)).toBe('zruog');
});

test('analyzeArray function returns correct statistics', () => {
    const arr = [1, 2, 3, 4, 5];
    const result = analyzeArray(arr);
    expect(result.average).toBe(3);
    expect(result.min).toBe(1);
    expect(result.max).toBe(5);
    expect(result.length).toBe(5);
});

