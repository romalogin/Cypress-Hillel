const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://guest:welcome2qauto@qauto.forstudy.space",
    env: {
      userEmail: "Romanroman@gmail.com",
      userPassword: "Romanlogin1",
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
