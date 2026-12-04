const { defineConfig } = require('cypress');

module.exports = defineConfig({

    defaultCommandTimeout: 10000,
    screenshotOnRunFailure: true,
    video: false,

    e2e: {
        baseUrl: 'https://practicesoftwaretesting.com/',
        specPattern: 'cypress/e2e/**/*.cy.js',
        supportFile: false,
    },

});