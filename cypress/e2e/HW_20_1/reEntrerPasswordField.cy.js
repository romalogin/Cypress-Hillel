/// <reference types="cypress" />

beforeEach(() => {
  cy.visit("https://qauto.forstudy.space", {
    auth: {
      username: "guest",
      password: "welcome2qauto",
    },
  });

  cy.get("div.hero-descriptor button.btn-primary").click();
});

describe("Re-enter password field", () => {
  it("Validation error when re-enter password field is empty", () => {
    cy.get("#signupRepeatPassword")
      .focus()
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Re-enter password required");
  });

  it("Validation error when password do not match", () => {
    cy.get("#signupPassword").type("Romalogin1");
    cy.get("#signupRepeatPassword")
      .focus()
      .type("Romalogin2")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Passwords do not match");
  });

  it("Entering same passwords in fields Password and Re-enter password", () => {
    cy.get("#signupPassword").type("Romalogin1");
    cy.get("#signupRepeatPassword")
      .focus()
      .type("Romalogin1")
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
    cy.get("div.invalid-feedback").should("not.exist");
  });
});
