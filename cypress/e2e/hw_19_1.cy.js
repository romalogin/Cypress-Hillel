/// <reference types="cypress" />

describe("Find buttons and links", () => {
  beforeEach(() => {
    cy.visit("https://qauto.forstudy.space", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });
  });

  // header

  it("Find logo link", () => {
    cy.get("div.header_left a.header_logo").should("be.visible");
  });

  it("Find button 'Home'", () => {
    cy.get("nav a").should("be.visible");
  });

  it("Find button 'About'", () => {
    cy.get("nav button").first().should("be.visible");
  });

  it("Find button 'Contacts'", () => {
    cy.get("nav button").last().should("be.visible");
  });

  it("Find button 'Guest log in'", () => {
    cy.get("div.header_right").contains("Guest log in").should("be.visible");
  });

  it("Find button 'Sign in'", () => {
    cy.get("div.header_right button").eq(1).should("be.visible");
  });

  // footer

  it("Find Facebook link", () => {
    cy.get("div.contacts_socials a").first().should("be.visible");
  });

  it("find Telegram link", () => {
    cy.get("div.contacts_socials a").eq(1).should("be.visible");
  });

  it("Find YouTube link", () => {
    cy.get("div.contacts_socials a").eq(2).should("be.visible");
  });

  it("Find Instagram link", () => {
    cy.get("a[href*='instagram.com']");
  });

  it("Find LinkedIn link", () => {
    cy.get("div.contacts_socials a").last().should("be.visible");
  });

  it("Find link ithillel.ua", () => {
    cy.get("a.contacts_link.display-4").should(
      "have.attr",
      "href",
      "https://ithillel.ua",
    );
  });

  it("Find support link", () => {
    cy.get("div.align-items-md-end a")
      .last()
      .should("have.attr", "href", "mailto:developer@ithillel.ua")
      .and("be.visible");
  });
});
