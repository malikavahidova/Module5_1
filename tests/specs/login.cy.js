import LoginPage from '../../business/page/LoginPage';
import AccountPage from '../../business/page/AccountPage';

describe('Login Test', () => {

    it('Customer with valid credentials logs in to the system', () => {

        cy.env(['email', 'password']).then(({ email, password }) => {

            expect(email, 'Email is configured').to.be.a('string').and.not.be.empty;
            expect(Boolean(password), 'Password is configured').to.be.true;

            // Given
            LoginPage.open();

            // When
            LoginPage.login(email, password);

            // Then
            cy.url().should('include', '/account');

            AccountPage.getHeading()
                .should('be.visible')
                .and('contain.text', 'My account');
        });
    });
});