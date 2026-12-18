import LoginPage from '../../business/page/LoginPage';
import HomePage from '../../business/page/HomePage';
import ProductPage from '../../business/page/ProductPage';
import AccountPage from '../../business/page/AccountPage';

describe('Favorites Test', () => {

    it('Signed-in customer adds a product to favorites', () => {

        const productName = 'Combination Pliers';

        cy.env(['email', 'password']).then(({ email, password }) => {

            // Given
            LoginPage.open();
            LoginPage.login(email, password);
            cy.url().should('include', '/account');

            HomePage.open();
            HomePage.selectProduct(productName);

            // When
            ProductPage.addToFavorites();

            ProductPage.getFavoritesMessage()
                .should('be.visible');

            // Then
            AccountPage.openFavorites();

            AccountPage.getFavoriteProduct(productName)
                .should('be.visible');

            // Verify persistence
            cy.reload();

            AccountPage.getFavoriteProduct(productName)
                .should('be.visible');
        });
    });
});