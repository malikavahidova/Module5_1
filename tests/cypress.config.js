const { defineConfig } = require('cypress');

module.exports = defineConfig({
    reporter: 'cypress-multi-reporters',

    reporterOptions: {
        reporterEnabled: 'spec, mochawesome',

        mochawesomeReporterOptions: {
            reporterDir: 'reports/cypress',
            overwrite: false,
            html: true,
            json: false,
        },
    },
    e2e: {
        baseUrl: 'https://practicesoftwaretesting.com',
        specPattern: 'tests/specs/**/*.cy.js',
        supportFile: false,
        defaultCommandTimeout: 1000,
        viewportWidth: 1280,
        viewportHeight: 720,
        video: false,
        screenshotOnRunFailure: true,
    },
});
