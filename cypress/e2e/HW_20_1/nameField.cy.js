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

function generateRandomLetters(length) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  return result;
}

describe("Field name", () => {
  it("Field name is empty", () => {
    cy.get("#signupName").focus();
    cy.get("#signupName")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Name is required");
  });

  it("Field name validation error 'Name is invalid'", () => {
    cy.get("#signupName")
      .focus()
      .type("!@#")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Name is invalid");
  });

  describe("Name field length BVA", () => {
    it("Name field BVA min negative", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(1))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Name has to be from 2 to 20 characters long");
    });

    it("Name field BVA min positive", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(2))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Name field BVA max positive", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(20))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Name field BVA max negative", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(21))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Name has to be from 2 to 20 characters long");
    });
  });

  // Using test bellow we understand front-end don't trim spaces
  it("Name field ignore 'Space' using trim in frontend", () => {
    cy.get("#signupName")
      .focus()
      .type("A ")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Name has to be from 2 to 20 characters long");
  });
});
