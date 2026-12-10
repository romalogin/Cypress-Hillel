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

describe("Button register enabled", () => {
  it.only("Button register enabled when all field are filled with correct data", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.enabled");
  });
});

describe("Button register disabled", () => {
  it("Button register disabled by default", () => {
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field name is empty", () => {
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field name is incorrect", () => {
    cy.get("#signupName").type("ROma%@");
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field last name is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field last name is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type("ROmasd#$@");
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when Email is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field Email is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`.${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field password is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field password is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty1");
    cy.get("#signupRepeatPassword").type("Qwerty1");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field Re-enter password is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field Re-enter password is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty1");
    cy.get("div.modal-footer button").should("be.disabled");
  });
});
