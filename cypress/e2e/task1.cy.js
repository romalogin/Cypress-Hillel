/// <reference types="cypress" />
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

it("Add car", () => {
  cy.request({
    method: "POST",
    url: "/api/cars",
    headers: {
      Cookie: `sid=${token}`,
    },
    body: {
      carBrandId: 1,
      carModelId: 1,
      mileage: 100,
    },
  }).then((response) => {
    expect(response.status).to.eq(201);
  });
});

it("List of users cars", () => {
  cy.request({
    method: "GET",
    url: "/api/cars",
    headers: {
      Cookie: `sid=${token}`,
    },
  }).then((response) => {
    cy.log(
      JSON.stringify(response.body.data),
      expect(response.status).to.eq(200),
    );
  });
});

it("Delete all cars", () => {
  cy.request({
    method: "GET",
    url: "/api/cars",
    headers: {
      Cookie: `sid=${token}`,
    },
  }).then((response) => {
    const cars = response.body.data;

    cars.forEach((car) => {
      cy.request({
        method: "DELETE",
        url: `/api/cars/${car.id}`,
        headers: { Cookie: `sid=${token}` },
      }).then((requestDelete) => {
        expect(requestDelete.status).to.eq(200);
      });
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
      name: "John",
      lastName: "Sigal",
    },
  }).then((response) => {
    expect(response.status).to.eq(200);
  });
});
