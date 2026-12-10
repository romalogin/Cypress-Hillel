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

describe("email field", () => {
  it("Field email is required", () => {
    cy.get("#signupEmail")
      .focus()
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Email required");
  });

  describe("Standard email validation", () => {
    it("Validation error Email without '@'", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogingmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Email address containing a subdomain", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`Romalogin@${generateRandomLetters(1)}.com`)
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
    });

    it("Email address containing a long subdomain", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`Romalogin@${generateRandomLetters(64)}.com`)
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
    });

    it("Validation error when email starts with dot '.'", () => {
      cy.get("#signupEmail")
        .focus()
        .type(".Romalogin@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error with double dot '..'", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogin@gmail..com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Email address containing dot '.' in username", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`Roma.login@gmail.com`)
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
    });

    it("Validation error without domain", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogin@.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error without username", () => {
      cy.get("#signupEmail")
        .focus()
        .type("@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error without dot", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogin@gmailcom")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error with space in username", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Roma Login@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error with cyrillic symbols", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Романлогин@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error (RFC 5321) max limit 64 symbols username", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`${generateRandomLetters(65)}@gmail.com`)
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error (RFC 5321) max limit 254 symbols of length email", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`${generateRandomLetters(60)}@${generateRandomLetters(190)}.com`) //here 155 symbols expect a validation error
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });
  });

  it("Email field use trim to delete spaces", () => {
    cy.get("#signupEmail")
      .focus()
      .type(`Roma.login@gmail.com `)
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
  });
});
