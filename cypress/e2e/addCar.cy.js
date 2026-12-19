/// <reference types="cypress" />
import Signin from "../pom/Signin";
import Garage from "../pom/Garage";

beforeEach(() => {
  cy.visit("/");

  cy.env(["userEmail", "userPassword"]).then(({ userEmail, userPassword }) => {
    Signin.login(userEmail, userPassword);
  });
});

after(() => {
  Garage.deleteAllCars();
});

describe("Add cars", () => {
  const baseUrl = new URL(Cypress.config("baseUrl")).origin;

  it("Add audi TT", () => {
    Garage.addCar("Audi", "TT", 1);
    Garage.lastAddedCarName.should("have.text", "Audi TT");
    Garage.lastAddedCarMileage.should("have.value", "1");
    Garage.lastAddedCarIcon.should(
      "have.attr",
      "src",
      `${baseUrl}/public/images/brands/audi.png`,
    );
  });

  it("Add Audi A8", () => {
    Garage.addCar("Audi", "A8", 999999);
    Garage.lastAddedCarName.should("have.text", "Audi A8");
    Garage.lastAddedCarMileage.should("have.value", "999999");
    Garage.lastAddedCarIcon.should(
      "have.attr",
      "src",
      `${baseUrl}/public/images/brands/audi.png`,
    );
  });

  it("Add Ford Fiesta", () => {
    Garage.addCar("Ford", "Fiesta", 500000);
    Garage.lastAddedCarName.should("have.text", "Ford Fiesta");
    Garage.lastAddedCarMileage.should("have.value", "500000");
    Garage.lastAddedCarIcon.should(
      "have.attr",
      "src",
      `${baseUrl}/public/images/brands/ford.png`,
    );
  });

  it("Add Ford Sierra", () => {
    Garage.addCar("Ford", "Sierra", 2);
    Garage.lastAddedCarName.should("have.text", "Ford Sierra");
    Garage.lastAddedCarMileage.should("have.value", "2");
    Garage.lastAddedCarIcon.should(
      "have.attr",
      "src",
      `${baseUrl}/public/images/brands/ford.png`,
    );
  });

  it("Add Fiat Palio", () => {
    Garage.addCar("Fiat", "Palio", 4000);
    Garage.lastAddedCarName.should("have.text", "Fiat Palio");
    Garage.lastAddedCarMileage.should("have.value", "4000");
    Garage.lastAddedCarIcon.should(
      "have.attr",
      "src",
      `${baseUrl}/public/images/brands/fiat.png`,
    );
  });

  it("Add Fiat Scudo", () => {
    Garage.addCar("Fiat", "Scudo", 999998);
    Garage.lastAddedCarName.should("have.text", "Fiat Scudo");
    Garage.lastAddedCarMileage.should("have.value", "999998");
    Garage.lastAddedCarIcon.should(
      "have.attr",
      "src",
      `${baseUrl}/public/images/brands/fiat.png`,
    );
  });

  it("Add BMW with overlimit mileage", () => {
    Garage.fillCarForm("BMW", "5", 1000000);
    Garage.selectMileage.should("have.css", "border-color", "rgb(220, 53, 69)");
    Garage.mileageError.should(
      "have.text",
      "Mileage has to be from 0 to 999999",
    );
  });
});
