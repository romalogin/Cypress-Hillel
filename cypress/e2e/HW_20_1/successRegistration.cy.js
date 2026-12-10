/// <reference types="cypress" />

describe("SuccessRegistration", () => {
  beforeEach(() => {
    cy.visit("https://qauto.forstudy.space", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });
  });

  it("Registration", () => {
    let email = Date.now();
    cy.get("div.hero-descriptor button.btn-primary").click();
    cy.get("#signupName")
      .type("Roman")
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
    cy.get("#signupLastName")
      .type("Login")
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
    cy.get("#signupEmail")
      .type(`Romalogin+${email}@gmail.com`)
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
    cy.get("#signupPassword")
      .type("Password123")
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
    cy.get("#signupRepeatPassword")
      .type("Password123")
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");

    cy.get("div.modal-footer button.btn-primary").click();
    cy.get("a.sidebar_btn.text-danger").should("be.visible");
    cy.get("button#userNavDropdown").should("be.visible");
  });
});
