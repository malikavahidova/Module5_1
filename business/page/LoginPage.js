import BasePage from '../../core/BasePage.js';

class LoginPage extends BasePage {
    open() {
        this.visit('/');
        return this.click('[data-test="nav-sign-in"]');
    }
    login(email, password) {
        this.type('[data-test="email"]', email);

        this.getElement('[data-test="password"]').type(password, { log: false });
        return this.click('[data-test="login-submit"]');
    }
}
export default new LoginPage();
