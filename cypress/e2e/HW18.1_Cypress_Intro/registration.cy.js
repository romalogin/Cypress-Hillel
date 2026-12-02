/// <reference types="cypress" />

describe("registration", () => {
  before(() => {
    cy.intercept("https://www.youtube.com/**", {
      statusCode: 204,
      body: "",
      log: false,
    });
    cy.intercept("https://googleads.g.doubleclick.net/**", {
      statusCode: 204,
      body: "",
      log: false,
    });

    cy.visit("https://qauto.forstudy.space", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });
  });

  it("Registration", () => {
    // create user
    cy.get("button.hero-descriptor_btn.btn.btn-primary").click();
    cy.get("#signupName").type("Roman");
    cy.get("#signupLastName").type("Porfiriev");
    cy.get("#signupEmail").type("1Cypresstest@example.com");
    cy.get("#signupPassword").type("Password123");
    cy.get("#signupRepeatPassword").type("Password123");
    cy.get("div.modal-footer > button.btn.btn-primary").click();

    //delete user
    cy.get('a[routerlink="settings"]').click();
    cy.contains("div.user-settings_form", "Remove account")
      .find("button.btn-danger-bg")
      .click();
    cy.get(
      "div.modal-footer.d-flex.justify-content-end > button.btn.btn-danger",
    ).click();
  });
});
