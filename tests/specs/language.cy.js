import HomePage from '../../business/page/HomePage';

describe('Language Test', () => {

    it('User changes language to French', () => {

        // Given
        HomePage.open();

        // When
        HomePage.changeLanguageToFrench();

        // Then
        HomePage.getSignInLink()
         .should('be.visible').and('contain.text', 'Se connecter');    });
});