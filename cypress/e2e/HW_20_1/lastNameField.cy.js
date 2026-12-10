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

describe("Field last name", () => {
  it("Field last name is empty", () => {
    cy.get("#signupLastName").focus();
    cy.get("#signupLastName")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Last name is required");
  });

  it("Field last name validation error 'Last name is invalid'", () => {
    cy.get("#signupLastName")
      .focus()
      .type("!@#")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Last name is invalid");
  });

  describe("Last name field length BVA", () => {
    it("last Name field BVA min negative", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(1))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Last name has to be from 2 to 20 characters long");
    });

    it("Last name field BVA min positive", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(2))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Last name field BVA max positive", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(20))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Last name field BVA max negative", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(21))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Last name has to be from 2 to 20 characters long");
    });
  });

  // Using test bellow we understand front-end don't trim spaces
  it("Last name field ignore 'Space' using trim in frontend", () => {
    cy.get("#signupLastName")
      .focus()
      .type("A ")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Last name has to be from 2 to 20 characters long");
  });
});
