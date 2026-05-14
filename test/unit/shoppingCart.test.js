import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert';

// Mock DOM elements for unit testing
global.document = {
  getElementById: function(id) {
    return {
      textContent: '',
      innerHTML: '',
      style: {}
    };
  }
};

// Import the ShoppingCart class logic for unit testing
class ShoppingCart {
  constructor() {
    this.items = [];
    this.total = 0;
    this.taxRate = 8.25;
  }

  addItem(id, products) {
    const product = products.find((item) => item.id === id);
    if (product) {
      this.items.push(product);
      return true;
    }
    return false;
  }

  getCounts() {
    return this.items.length;
  }

  clearCart() {
    this.items = [];
    this.total = 0;
  }

  calculateTaxes(amount) {
    return parseFloat(((this.taxRate / 100) * amount).toFixed(2));
  }

  calculateTotal() {
    const subTotal = this.items.reduce((total, item) => total + item.price, 0);
    const tax = this.calculateTaxes(subTotal);
    this.total = subTotal + tax;
    return this.total;
  }
}

const mockProducts = [
  { id: 1, name: "Vanilla Cupcakes", price: 12.99, category: "Cupcake" },
  { id: 2, name: "French Macaron", price: 3.99, category: "Macaron" },
  { id: 3, name: "Chocolate Cupcake", price: 5.99, category: "Cupcake" }
];

describe('ShoppingCart Unit Tests', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  describe('Initialization', () => {
    it('should initialize with empty items array', () => {
      assert.ok(Array.isArray(cart.items));
      assert.strictEqual(cart.items.length, 0);
    });

    it('should initialize with total of 0', () => {
      assert.strictEqual(cart.total, 0);
    });

    it('should have tax rate of 8.25%', () => {
      assert.strictEqual(cart.taxRate, 8.25);
    });
  });

  describe('addItem()', () => {
    it('should add a product to the cart', () => {
      const result = cart.addItem(1, mockProducts);
      assert.strictEqual(result, true);
      assert.strictEqual(cart.items.length, 1);
      assert.strictEqual(cart.items[0].name, "Vanilla Cupcakes");
    });

    it('should add multiple products to the cart', () => {
      cart.addItem(1, mockProducts);
      cart.addItem(2, mockProducts);
      assert.strictEqual(cart.items.length, 2);
    });

    it('should allow adding the same product multiple times', () => {
      cart.addItem(1, mockProducts);
      cart.addItem(1, mockProducts);
      assert.strictEqual(cart.items.length, 2);
      assert.strictEqual(cart.items[0].id, cart.items[1].id);
    });

    it('should return false for non-existent product ID', () => {
      const result = cart.addItem(999, mockProducts);
      assert.strictEqual(result, false);
    });
  });

  describe('getCounts()', () => {
    it('should return 0 for empty cart', () => {
      assert.strictEqual(cart.getCounts(), 0);
    });

    it('should return correct count after adding items', () => {
      cart.addItem(1, mockProducts);
      cart.addItem(2, mockProducts);
      cart.addItem(1, mockProducts);
      assert.strictEqual(cart.getCounts(), 3);
    });
  });

  describe('calculateTaxes()', () => {
    it('should calculate 8.25% tax correctly', () => {
      const tax = cart.calculateTaxes(100);
      assert.strictEqual(tax, 8.25);
    });

    it('should round to 2 decimal places', () => {
      const tax = cart.calculateTaxes(33.33);
      assert.strictEqual(tax, 2.75);
    });

    it('should return 0 for zero amount', () => {
      const tax = cart.calculateTaxes(0);
      assert.strictEqual(tax, 0);
    });
  });

  describe('calculateTotal()', () => {
    it('should calculate correct total with single item', () => {
      cart.addItem(1, mockProducts); // $12.99
      const total = cart.calculateTotal();
      const expectedTotal = 12.99 + (12.99 * 0.0825);
      assert.ok(Math.abs(total - expectedTotal) < 0.01);
    });

    it('should calculate correct total with multiple items', () => {
      cart.addItem(1, mockProducts); // $12.99
      cart.addItem(2, mockProducts); // $3.99
      const total = cart.calculateTotal();
      const subtotal = 16.98;
      const expectedTotal = subtotal + (subtotal * 0.0825);
      assert.ok(Math.abs(total - expectedTotal) < 0.01);
    });

    it('should update cart.total property', () => {
      cart.addItem(1, mockProducts);
      cart.calculateTotal();
      assert.ok(cart.total > 0);
    });
  });

  describe('clearCart()', () => {
    it('should empty the items array', () => {
      cart.addItem(1, mockProducts);
      cart.addItem(2, mockProducts);
      cart.clearCart();
      assert.strictEqual(cart.items.length, 0);
    });

    it('should reset total to 0', () => {
      cart.addItem(1, mockProducts);
      cart.calculateTotal();
      cart.clearCart();
      assert.strictEqual(cart.total, 0);
    });

    it('should work when cart is already empty', () => {
      assert.doesNotThrow(() => cart.clearCart());
      assert.strictEqual(cart.items.length, 0);
    });
  });

  describe('Edge Cases', () => {
    it('should handle large quantities', () => {
      for (let i = 0; i < 100; i++) {
        cart.addItem(1, mockProducts);
      }
      assert.strictEqual(cart.getCounts(), 100);
    });

    it('should handle very small prices', () => {
      const smallPriceProduct = [{ id: 999, name: "Penny Candy", price: 0.01, category: "Candy" }];
      cart.addItem(999, smallPriceProduct);
      const total = cart.calculateTotal();
      assert.ok(total > 0);
    });

    it('should maintain precision with multiple calculations', () => {
      cart.addItem(1, mockProducts);
      const total1 = cart.calculateTotal();
      const total2 = cart.calculateTotal();
      assert.strictEqual(total1, total2);
    });
  });
});
