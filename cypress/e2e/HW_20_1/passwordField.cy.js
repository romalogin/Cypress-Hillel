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

describe("Password field", () => {
  describe("Password field BVA length", () => {
    it("Validation error when entering 7 symbols", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwerty5")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback").should(
        "have.text",
        "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
      );
    });

    it("Entering 8 valid symbols with capital and small symbols with numbers", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwertyq1")
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Entering 15 valid symbols with capital and small symbols with numbers", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwertyuioash6gt")
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Validation error when entering 16 symbols", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwertyuioash6gt3")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback").should(
        "have.text",
        "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
      );
    });
  });

  it("validation error when entering password without numbers", () => {
    cy.get("#signupPassword")
      .focus()
      .type(generateRandomLetters(10))
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should(
      "have.text",
      "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
    );
  });

  it("validation error when entering password without capital letters", () => {
    cy.get("#signupPassword")
      .focus()
      .type("asdfghywu7")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should(
      "have.text",
      "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
    );
  });

  it("validation error when entering password without small letters", () => {
    cy.get("#signupPassword")
      .focus()
      .type("ASDHVBHYS9")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should(
      "have.text",
      "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
    );
  });

  it.only("validation error password is required with empty password field", () => {
    cy.get("#signupPassword")
      .focus()
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should("have.text", "Password required");
  });
});
