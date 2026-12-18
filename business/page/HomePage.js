import BasePage from '../../core/BasePage.js';

class HomePage extends BasePage {

    open() {
        return this.visit('/');
    }

    selectProduct(productName) {
        return cy.contains(productName).click();
    }

    changeLanguageToFrench() {
        this.click('[data-test="language-select"]');
        return this.click('[data-test="lang-fr"]');
    }

    getSignInLink() {
        return this.getElement('[data-test="nav-sign-in"]');
    }
}

export default new HomePage();