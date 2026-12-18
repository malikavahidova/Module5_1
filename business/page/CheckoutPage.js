import BasePage from '../../core/BasePage.js';

class CheckoutPage extends BasePage {

    getCartProduct(productName) {
        return cy.contains(productName);
    }

    proceedToSignIn() {
        return this.click('[data-test="proceed-1"]');
    }

    proceedToBilling() {
        return this.click('[data-test="proceed-2"]');
    }

    getProceedToPaymentButton() {
        return this.getElement('[data-test="proceed-3"]');
    }

    selectPaymentMethod(method) {
        return this.getElement('[data-test="payment-method"]')
            .select(method);
    }

    finishOrder() {
        return this.click('[data-test="finish"]');
    }

    getSuccessMessage() {
        return this.getElement('[data-test="payment-success-message"]');
    }

    getOrderConfirmation() {
        return cy.contains(/Thanks for your order/i);
    }

    getInvoiceNumber() {
        return cy.contains(/invoice number/i);
    }
}

export default new CheckoutPage();