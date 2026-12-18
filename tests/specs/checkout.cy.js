import HomePage from '../../business/page/HomePage';
import LoginPage from '../../business/page/LoginPage';
import ProductPage from '../../business/page/ProductPage';
import CheckoutPage from '../../business/page/CheckoutPage';

describe('Checkout Test', () => {

    it('Customer completes checkout process with valid order details', () => {

        const productName = 'Combination Pliers';
        const paymentMethod = 'Cash on Delivery';

        cy.env(['email', 'password']).then(({ email, password }) => {

            // Given
            LoginPage.open();
            LoginPage.login(email, password);

            cy.url().should('include', '/account');

            // Add product to the basket
            HomePage.open();
            HomePage.selectProduct(productName);

            ProductPage.addToCart();

            ProductPage.getCartQuantity()
                .should('have.text', '1');

            ProductPage.openCart();

            CheckoutPage.getCartProduct(productName)
                .should('be.visible');

            // When
            CheckoutPage.proceedToSignIn();
            CheckoutPage.proceedToBilling();

            // Billing address
            CheckoutPage.getProceedToPaymentButton()
                .should('be.enabled')
                .click();

            // Payment
            CheckoutPage.selectPaymentMethod(paymentMethod);
            CheckoutPage.finishOrder();

            CheckoutPage.getSuccessMessage()
                .should('be.visible');

            CheckoutPage.finishOrder();

            // Then
            CheckoutPage.getOrderConfirmation()
                .should('be.visible');

            CheckoutPage.getInvoiceNumber()
                .should('be.visible');
        });
    });
});