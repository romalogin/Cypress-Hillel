/// <reference types="cypress" />

import Signin from "../pom/Signin";
import Profile from "../pom/Profile";

let token;
it("Sing in", () => {
  cy.env(["userEmail", "userPassword"]).then(({ userEmail, userPassword }) => {
    cy.request("POST", "/api/auth/signin", {
      email: userEmail,
      password: userPassword,
      remember: false,
    }).then((response) => {
      expect(response.status).to.eq(200);

      token = response.headers["set-cookie"][0].split(";")[0].split("=")[1];
      cy.log(JSON.stringify(token));
    });
  });
});

it("Change name of user", () => {
  cy.request({
    method: "PUT",
    url: "/api/users/profile",
    headers: {
      Cookie: `sid=${token}`,
    },
    body: {
      name: "Polar",
      lastName: "Bear",
    },
  }).then((response) => {
    expect(response.status).to.eq(200);
  });

  cy.visit("/");
  cy.env(["userEmail", "userPassword"]).then(({ userEmail, userPassword }) => {
    Signin.signIn(userEmail, userPassword);
  });
  Profile.userProfileButtonClick();
  Profile.userProfileName.should("have.text", "Polar Bear");
});
