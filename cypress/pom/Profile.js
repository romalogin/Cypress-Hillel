class Profile {
  get userProfileButton() {
    return cy.get("div.sidebar_btn-group a").first();
  }

  get userProfileName() {
    return cy.get("p.profile_name");
  }

  userProfileButtonClick() {
    this.userProfileButton.click();
  }
}

export default new Profile();
