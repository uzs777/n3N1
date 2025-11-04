function calculateTax(amount, taxRate = 10) {
    return amount * (taxRate / 100);
}

function calculateDiscount(amount, discount = 0) {
    return amount * (discount / 100);
}

module.exports = {
    calculateTax,
    calculateDiscount
};
