export function capitalize(str){
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str){
    return str.split('').reverse().join('');
}

export function calculator(a, b){
    return {
        add: () => a + b,
        subtract: () => a - b,
        multiply: () => a * b,
        divide: () => a / b
    }
}

export function caesarCipher(str, shift){
    return str.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const base = code >= 65 && code <= 90 ? 65 : 97;
            return String.fromCharCode((code - base + shift) % 26 + base);
        }
        return char;
    }).join('');
}

export function analyzeArray(arr){
    const average = arr.reduce((a, b) => a + b, 0) / arr.length;
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const length = arr.length;
    return { average, min, max, length };
}

