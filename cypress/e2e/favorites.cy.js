describe('Favorites Test', () => {

    it('Signed-in customer adds a product to favorites', () => {

        // Given
        cy.visit('/');

        cy.get('[data-test="nav-sign-in"]').click();

        cy.get('[data-test="email"]')
            .type('customer@gmail.com');

        cy.get('[data-test="password"]')
            .type('Usermade_12_12', { log: false });

        cy.get('[data-test="login-submit"]').click();

        cy.url().should('include', '/account');

        // Open product catalog
        cy.visit('/');

        cy.contains('Combination Pliers').click();

        // When
        cy.get('[data-test="add-to-favorites"]').click();

        cy.contains(/added to your favorites/i)
            .should('be.visible');

        // Then
        cy.visit('/account/favorites');

        cy.contains('Combination Pliers')
            .should('be.visible');

        // Verify persistence after reloading
        cy.reload();

        cy.contains('Combination Pliers')
            .should('be.visible');
    });
});
