// formatter.js
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function formatDate(date) {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD format
}

module.exports = {
    formatPrice,
    formatDate
};
