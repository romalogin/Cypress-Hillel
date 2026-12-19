class Signin {
  get signinButton() {
    return cy.get("button.header_signin");
  }

  get emailField() {
    return cy.get("#signinEmail");
  }

  get passwordField() {
    return cy.get("#signinPassword");
  }

  get loginButton() {
    return cy.contains("button.btn-primary", "Login");
  }

  login(email, password) {
    this.signinButton.click();
    this.emailField.type(email);
    this.passwordField.type(password);
    this.loginButton.click();
  }
}

export default new Signin();
