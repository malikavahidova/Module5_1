import BasePage from '../../core/BasePage.js';

class ProductPage extends BasePage {

    addToFavorites() {
        return this.click('[data-test="add-to-favorites"]');
    }

    getFavoritesMessage() {
        return cy.contains(/added to your favorites/i);
    }

    addToCart() {
        return this.click('[data-test="add-to-cart"]');
    }

    getCartQuantity() {
        return this.getElement('[data-test="cart-quantity"]');
    }

    openCart() {
        return this.click('[data-test="nav-cart"]');
    }
}

export default new ProductPage();