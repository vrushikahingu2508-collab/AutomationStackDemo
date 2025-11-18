const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    screenshotOnRunFailure:true,
    screenshotsFolder:'cypress/screenshots',
    video:true,
    videosFolder:'cypress/videos',
    trashAssetsBeforeRuns:true
  },
  env:{
    URL:'https://bstackdemo.com/'
  }
});
