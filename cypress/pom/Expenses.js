class Expenses {
  get buttonAddExpense() {
    return cy.get(".btn-primary");
  }

  get addExpenseCarDropDown() {
    return cy.get("#addExpenseCar");
  }

  get mileageField() {
    return cy.get("#addExpenseMileage");
  }

  get numberLitersField() {
    return cy.get("#addExpenseLiters");
  }

  get totalCostField() {
    return cy.get("#addExpenseTotalCost");
  }

  get buttonConfirmExpense() {
    return cy.get(".modal-footer > .btn-primary");
  }

  get lastExpenseDate() {
    return cy.get(".expenses_table tbody tr").first().find("td").eq(0);
  }

  get lastExpenseMileage() {
    return cy.get(".expenses_table tbody tr").first().find("td").eq(1);
  }

  get lastExpenseLiters() {
    return cy.get(".expenses_table tbody tr").first().find("td").eq(2);
  }

  get lastExpenseCost() {
    return cy.get(".expenses_table tbody tr").first().find("td").eq(3);
  }

  get expensesDateField() {
    return cy.get("#addExpenseDate");
  }

  get validationErrorExpenseDate() {
    return cy.get("p.alert-danger");
  }

  get validationErrorMaxMileage() {
    return cy.get(".invalid-feedback > p");
  }

  get validationErrorLiters() {
    return cy.get(
      '.form-group:has(label[for="addExpenseLiters"]) .invalid-feedback p',
    );
  }

  get validationErrorTotalCost() {
    return cy.get(
      '.form-group:has(label[for="addExpenseTotalCost"]) .invalid-feedback p',
    );
  }

  get validationErrorDate() {
    return cy.get(
      '.form-group:has(label[for="addExpenseDate"]) .invalid-feedback p',
    );
  }

  typeExpensesDate(date) {
    this.expensesDateField.clear().type(date);
  }

  clickButtonConfirmExpense() {
    this.buttonConfirmExpense.click();
  }

  typeTotalCost(cost) {
    this.totalCostField.type(cost);
  }

  typeNumberLiters(lit) {
    this.numberLitersField.type(lit);
  }

  typeMileageField(mil) {
    this.mileageField.clear().type(mil);
  }

  chooseAddExpenseCarDropDown(car) {
    this.addExpenseCarDropDown.select(car);
  }

  clickButtonAddExpense() {
    this.buttonAddExpense.click();
  }

  addExpense(car, mil, lit, cost) {
    this.clickButtonAddExpense();
    this.chooseAddExpenseCarDropDown(car);
    this.typeMileageField(mil);
    this.typeNumberLiters(lit);
    this.typeTotalCost(cost);
    this.clickButtonConfirmExpense();
  }

  fillExpenseFields(car, date, mil, lit, cost) {
    this.clickButtonAddExpense();
    this.chooseAddExpenseCarDropDown(car);
    this.typeExpensesDate(date);
    this.typeMileageField(mil);
    this.typeNumberLiters(lit);
    this.typeTotalCost(cost);
  }
}

export default new Expenses();
