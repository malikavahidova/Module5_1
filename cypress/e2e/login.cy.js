
describe('Login Test', () => {

    it('Customer with valid credentials logs in to the system', () => {

        // Given
        cy.visit('/');

        cy.get('[data-test="nav-sign-in"]').click();

        // When
        cy.get('[data-test="email"]')
            .type('customer@gmail.com');

        cy.get('[data-test="password"]')
            .type('Usermade_12_12', { log: false });

        cy.get('[data-test="login-submit"]').click();

        // Then
        cy.url().should('include', '/account');

        cy.contains('h1', 'My account')
            .should('be.visible');
    });
});
