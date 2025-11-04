export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}

export function divide(a, b) {
    if (b == 0) {
        return "Xato: 0 ga bo'lish mumkin emas";
    }
    return a / b;
}
