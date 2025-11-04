class Cart {
    constructor() {
        this.items = [];
    }

    addProduct(product) {
        this.items.push(product);
    }

    removeProduct(productName) {
        this.items = this.items.filter(item => item.getName() !== productName);
    }

    getTotal() {
        return this.items.reduce((total, item) => {
            const discountPrice = item.getPrice() * (1 - item.getDiscount() / 100);
            return total + discountPrice;
        }, 0);
    }

    getItemCount() {
        return this.items.length;
    }
}

module.exports = Cart;
