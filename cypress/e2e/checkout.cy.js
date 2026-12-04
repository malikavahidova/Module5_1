describe('Checkout Test', () => {

    it('Customer completes checkout process with valid order details', () => {

        //gven
        cy.visit('/');

        cy.get('[data-test="nav-sign-in"]').click();

        cy.get('[data-test="email"]')
            .type('customer@gmail.com');

        cy.get('[data-test="password"]')
            .type('Usermade_12_12', { log: false });

        cy.get('[data-test="login-submit"]').click();

        cy.url().should('include', '/account');

        // Add product to the basket
        cy.visit('/');

        cy.contains('Combination Pliers').click();

        cy.get('[data-test="add-to-cart"]').click();

        cy.get('[data-test="cart-quantity"]')
            .should('have.text', '1');

        cy.get('[data-test="nav-cart"]').click();

        cy.contains('Combination Pliers')
            .should('be.visible');

        //when
        cy.get('[data-test="proceed-1"]').click();

        // Sign-in confirmation
        cy.get('[data-test="proceed-2"]').click();

        // Billing address
        cy.pause();

        cy.get('[data-test="proceed-3"]')
            .should('be.enabled')
            .click();

        // Select payment method
        cy.get('[data-test="payment-method"]')
            .select('Cash on Delivery');

        // Confirm payment
        cy.get('[data-test="finish"]').click();

        cy.get('[data-test="payment-success-message"]')
            .should('be.visible');

        cy.get('[data-test="finish"]').click();

        //then
        cy.contains(/Thanks for your order/i)
            .should('be.visible');

        cy.contains(/invoice number/i)
            .should('be.visible');
    });
});
