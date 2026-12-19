class Garage {
  get addCarButton() {
    return cy.contains("button.btn-primary", "Add car");
  }

  get brandDropdown() {
    return cy.get("#addCarBrand");
  }

  get ModelDropdown() {
    return cy.get("#addCarModel");
  }

  get selectMileage() {
    return cy.get("#addCarMileage");
  }

  get confirmButton() {
    return cy.get("div.modal-content button.btn-primary");
  }

  get lastAddedCarName() {
    return cy.get("ul.car-list li.car-item").first().find("p.car_name");
  }

  get lastAddedCarMileage() {
    return cy
      .get("ul.car-list li.car-item")
      .first()
      .find("input.update-mileage-form_input");
  }

  get lastAddedCarIcon() {
    return cy.get("ul.car-list li.car-item").first().find("img.car-logo_img");
  }

  get mileageError() {
    return cy.get("div.invalid-feedback p");
  }

  get buttonExpenses() {
    return cy.get('[routerlink="expenses"]');
  }

  clickButtonExpenses() {
    this.buttonExpenses.click();
  }

  clickAddCarButton() {
    this.addCarButton.click();
  }

  selectBrand(brand) {
    this.brandDropdown.select(brand);
  }

  selectModel(model) {
    this.ModelDropdown.select(model);
  }

  typeMileage(mileage) {
    this.selectMileage.type(mileage);
  }

  clickConfirmButton() {
    this.confirmButton.click();
  }

  fillCarForm(brand, model, mileage) {
    this.clickAddCarButton();
    this.selectBrand(brand);
    this.selectModel(model);
    this.typeMileage(mileage);
    this.selectMileage.blur();
  }

  addCar(brand, model, mileage) {
    this.fillCarForm(brand, model, mileage);
    this.clickConfirmButton();
  }

  deleteAllCars() {
    cy.request("/api/cars").then((response) => {
      const cars = response.body.data;

      cars.forEach((car) => {
        cy.request("DELETE", `/api/cars/${car.id}`).then((requestDelete) => {
          expect(requestDelete.status).to.eq(200);
        });
      });
    });
  }
}

export default new Garage();
