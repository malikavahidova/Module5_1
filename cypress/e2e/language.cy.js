describe('Language Test', () => {

    it('Modification of application language by logged-in user', () => {

        // Given
        cy.visit('/', {
            onBeforeLoad(win) {
                win.localStorage.setItem('language', 'en');
            }
        });

        // Customer logs in
        cy.get('[data-test="nav-sign-in"]').click();

        cy.get('[data-test="email"]')
            .type('customer@gmail.com');

        cy.get('[data-test="password"]')
            .type('Usermade_12_12', { log: false });

        cy.get('[data-test="login-submit"]').click();

        cy.url().should('include', '/account');

        cy.contains('a', /^Home$/i)
            .should('be.visible');

        // When
        cy.get('[data-test="lang-fr"]')
            .closest('.dropdown-menu')
            .parent()
            .find('.dropdown-toggle')
            .should('be.visible')
            .click();

        cy.get('[data-test="lang-fr"]')
            .should('be.visible')
            .click();

        // Then
        cy.contains('a', /^Accueil$/i)
            .should('be.visible')
            .click();

        cy.contains(/Catégories/i)
            .should('be.visible');
    });
});
