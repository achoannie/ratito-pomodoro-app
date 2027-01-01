const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8081',
    // a phone-sized window (iPhone 12-ish)
    viewportWidth: 390,
    viewportHeight: 844,
    setupNodeEvents(on, config) {},
  },
});
