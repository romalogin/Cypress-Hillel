class Signin {
  get signinButton() {
    return cy.get(".header_right > .btn");
  }

  get userEmail() {
    return cy.get("#signinEmail");
  }

  get userPassword() {
    return cy.get("#signinPassword");
  }

  get confirmButton() {
    return cy.get("div.modal-footer button.btn-primary");
  }

  typeUserEmail(email) {
    this.userEmail.type(email);
  }

  typeUserPassword(password) {
    this.userPassword.type(password);
  }
  clickConfirmButton() {
    this.confirmButton.click();
  }

  signIn(email, password) {
    this.signinButtonClick();
    this.typeUserEmail(email);
    this.typeUserPassword(password);
    this.clickConfirmButton();
  }

  signinButtonClick() {
    this.signinButton.click();
  }
}

export default new Signin();
