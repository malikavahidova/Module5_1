const { defineConfig } = require('cypress');

module.exports = defineConfig({
    e2e: {
        baseUrl: 'https://practicesoftwaretesting.com',
        specPattern: 'tests/specs/**/*.cy.js',
        supportFile: false,
        defaultCommandTimeout: 10000,
        viewportWidth: 1280,
        viewportHeight: 720,
        video: false,
        screenshotOnRunFailure: true
    }
});