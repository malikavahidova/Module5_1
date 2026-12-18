export default class BasePage {
    visit(path = '/') {
        return cy.visit(path);
    }

    getElement(selector) {
        return cy.get(selector);
    }

    click(selector) {
        return this.getElement(selector).click();
    }

    type(selector, value) {
        return this.getElement(selector).type(value);
    }
}
