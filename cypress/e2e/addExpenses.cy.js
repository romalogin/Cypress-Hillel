/// <reference types="cypress" />
import Signin from "../pom/Signin";
import Garage from "../pom/Garage";
import Expenses from "../pom/Expenses";

beforeEach(() => {
  cy.visit("/");

  cy.env(["userEmail", "userPassword"]).then(({ userEmail, userPassword }) => {
    Signin.login(userEmail, userPassword);
  });
  Garage.addCar("Audi", "TT", 1000);
  Garage.addCar("Porsche", "911", 10000);

  Garage.clickButtonExpenses();
});

afterEach(() => {
  Garage.deleteAllCars();
});

const today = new Date().toLocaleDateString("uk-UA");

describe("successfully add an expense", () => {
  it("Should add an expense with mileage increased by 1", () => {
    Expenses.addExpense("Audi TT", 1001, 10, 15);
    Expenses.lastExpenseDate.should("have.text", today);
    Expenses.lastExpenseMileage.should("have.text", "1001");
    Expenses.lastExpenseLiters.should("have.text", "10L");
    Expenses.lastExpenseCost.should("have.text", "15.00 USD");
  });

  it("add an expense with mileage max value 999999", () => {
    Expenses.addExpense("Audi TT", 999999, 1000, 1500);

    Expenses.lastExpenseDate.should("have.text", today);
    Expenses.lastExpenseMileage.should("have.text", "999999");
    Expenses.lastExpenseLiters.should("have.text", "1000L");
    Expenses.lastExpenseCost.should("have.text", "1500.00 USD");
  });

  it("Add an expense with min liters value 0.01", () => {
    Expenses.addExpense("Audi TT", 999999, 0.01, 1500);

    Expenses.lastExpenseDate.should("have.text", today);
    Expenses.lastExpenseMileage.should("have.text", "999999");
    Expenses.lastExpenseLiters.should("have.text", "0.01L");
    Expenses.lastExpenseCost.should("have.text", "1500.00 USD");
  });

  it("Add an expense with max liters value 9999", () => {
    Expenses.addExpense("Audi TT", 100000, 9999, 1500);

    Expenses.lastExpenseDate.should("have.text", today);
    Expenses.lastExpenseMileage.should("have.text", "100000");
    Expenses.lastExpenseLiters.should("have.text", "9999L");
    Expenses.lastExpenseCost.should("have.text", "1500.00 USD");
  });

  it("Add an expense with min total cost value 0.01", () => {
    Expenses.addExpense("Audi TT", 100000, 9999, 0.01);

    Expenses.lastExpenseDate.should("have.text", today);
    Expenses.lastExpenseMileage.should("have.text", "100000");
    Expenses.lastExpenseLiters.should("have.text", "9999L");
    Expenses.lastExpenseCost.should("have.text", "0.01 USD");
  });

  it("Add an expense with max total cost value 1000000", () => {
    Expenses.addExpense("Audi TT", 100000, 9999, 1000000);

    Expenses.lastExpenseDate.should("have.text", today);
    Expenses.lastExpenseMileage.should("have.text", "100000");
    Expenses.lastExpenseLiters.should("have.text", "9999L");
    Expenses.lastExpenseCost.should("have.text", "1000000.00 USD");
  });
});

describe("Validation Errors", () => {
  describe("Report date field", () => {
    it("Validation error appears when report date set earlier than car was created", () => {
      Expenses.fillExpenseFields("Audi TT", "17.12.2026", 1100, 10, 150);
      Expenses.clickButtonConfirmExpense();
      Expenses.validationErrorExpenseDate
        .should(
          "include.text",
          "New expense date must not be less than car creation date.",
        )
        .and("be.visible");
    });

    it("Validation error appears when report date set in a future", () => {
      Expenses.fillExpenseFields("Audi TT", "17.12.2027", 1100, 10, 150);
      Expenses.clickButtonConfirmExpense();
      Expenses.validationErrorExpenseDate.should(
        "have.text",
        "Report date has to be less than tomorrow",
      );
    });
  });

  describe("Mileage field", () => {
    it("A validation error appears when entering a mileage value lower than the car's current mileage", () => {
      Expenses.fillExpenseFields("Audi TT", today, 999, 10, 150);
      Expenses.clickButtonConfirmExpense();

      Expenses.validationErrorExpenseDate
        .should(
          "have.text",
          "First expense mileage must not be less or equal to car initial mileage. Car initial mileage is 1000",
        )
        .and("be.visible");
    });

    it("A validation error appears when entering a mileage value equal the car's current mileage", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1000, 10, 150);
      Expenses.clickButtonConfirmExpense();

      Expenses.validationErrorExpenseDate
        .should(
          "have.text",
          "First expense mileage must not be less or equal to car initial mileage. Car initial mileage is 1000",
        )
        .and("be.visible");
    });

    it("validation error when entering 1 000 000 mileage", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1000000, 10, 150);
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorMaxMileage
        .should("have.text", "Mileage has to be from 0 to 999999")
        .and("be.visible");
      Expenses.mileageField.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });

    it("validation error when entering -1 mileage", () => {
      Expenses.fillExpenseFields("Audi TT", today, -1, 10, 150);
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorMaxMileage
        .should("have.text", "Mileage has to be from 0 to 999999")
        .and("be.visible");
      Expenses.mileageField.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  describe("number of liters field", () => {
    it("validation error when entering -1 liters", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, -1, 150);
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorLiters
        .should("have.text", "Liters has to be from 0.01 to 9999")
        .and("be.visible");
      Expenses.validationErrorLiters.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });

    it("validation error when entering 10000 liters", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, 10000, 150);

      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorLiters
        .should("have.text", "Liters has to be from 0.01 to 9999")
        .and("be.visible");
      Expenses.validationErrorLiters.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  describe("Total cost field", () => {
    it("validation error when entering -1 total cost", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, 10, -1);
      Expenses.totalCostField.blur();
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorTotalCost
        .should("have.text", "Total cost has to be from 0.01 to 1000000")
        .and("be.visible");
      Expenses.validationErrorTotalCost.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });

    it("validation error when entering 1000000.01 total cost", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, 10, 1000000.01);
      Expenses.totalCostField.blur();
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorTotalCost
        .should("have.text", "Total cost has to be from 0.01 to 1000000")
        .and("be.visible");
      Expenses.validationErrorTotalCost.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });
  });

  describe("All fields are necessary", () => {
    it("Field report date", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, 10, 100);
      Expenses.expensesDateField.clear();
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorTotalCost
        .should("have.text", "Date required")
        .and("be.visible");
      Expenses.validationErrorTotalCost.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });

    it("Field mileage", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, 10, 100);
      Expenses.mileageField.clear();
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorMaxMileage
        .should("have.text", "Mileage required")
        .and("be.visible");
      Expenses.validationErrorMaxMileage.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });

    it("Field number of liters", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, 10, 100);
      Expenses.numberLitersField.clear();
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorLiters
        .should("have.text", "Liters required")
        .and("be.visible");
      Expenses.validationErrorLiters.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });

    it("Field Total cost", () => {
      Expenses.fillExpenseFields("Audi TT", today, 1100, 10, 100);
      Expenses.totalCostField.clear();
      Expenses.totalCostField.blur();
      Expenses.buttonConfirmExpense.should("be.disabled");
      Expenses.validationErrorTotalCost
        .should("have.text", "Total cost required")
        .and("be.visible");
      Expenses.validationErrorTotalCost.should(
        "have.css",
        "border-color",
        "rgb(220, 53, 69)",
      );
    });
  });
});
