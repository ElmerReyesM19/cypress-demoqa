const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false,
    baseUrl: "https://demoqa.com",
    supportFile: 'cypress/support/e2e.js',
  },
});
