/// <reference types="cypress" />

describe("Visit qa auto page", () => {
  beforeEach(() => {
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

  it("Display Logo", () => {
    cy.get("a.header_logo")
      .should("be.visible")
      .should("have.attr", "href", "/");

    cy.get("a.header_logo svg").should("be.visible");
  });

  it("Check nav bar", () => {
    cy.get("nav.header_nav")
      .should("be.visible")
      .within(() => {
        cy.get("a").should("have.length", 1).and("have.text", "Home");
        cy.get("button").should("have.length", 2);
        cy.get('[appscrollto="aboutSection"]')
          .should("be.visible")
          .and("have.text", "About");
        cy.get('[appscrollto="contactsSection"]')
          .should("be.visible")
          .and("have.text", "Contacts");
      });
  });
});
