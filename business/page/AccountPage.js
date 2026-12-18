import BasePage from '../../core/BasePage.js';

class AccountPage extends BasePage {

    getHeading() {
        return this.getElement('h1');
    }

    openFavorites() {
        return this.visit('/account/favorites');
    }

    getFavoriteProduct(productName) {
        return cy.contains(productName);
    }
}

export default new AccountPage();