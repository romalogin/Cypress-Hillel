/// <reference types="cypress" />

beforeEach(() => {
  cy.visit("https://qauto.forstudy.space", {
    auth: {
      username: "guest",
      password: "welcome2qauto",
    },
  });

  cy.get("div.hero-descriptor button.btn-primary").click();
});

function generateRandomLetters(length) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  return result;
}

it("Registration", () => {
  let email = Date.now();
  cy.get("#signupName")
    .type("Roman")
    .blur()
    .should("have.css", "border-color", "rgb(206, 212, 218)");
  cy.get("#signupLastName")
    .type("Login")
    .blur()
    .should("have.css", "border-color", "rgb(206, 212, 218)");
  cy.get("#signupEmail")
    .type(`Romalogin+${email}@gmail.com`)
    .blur()
    .should("have.css", "border-color", "rgb(206, 212, 218)");
  cy.get("#signupPassword")
    .type("Password123")
    .blur()
    .should("have.css", "border-color", "rgb(206, 212, 218)");
  cy.get("#signupRepeatPassword")
    .type("Password123")
    .blur()
    .should("have.css", "border-color", "rgb(206, 212, 218)");

  cy.get("div.modal-footer button.btn-primary").click();
  cy.get("a.sidebar_btn.text-danger").should("be.visible");
  cy.get("button#userNavDropdown").should("be.visible");
});

describe("Field name", () => {
  it("Field name is empty", () => {
    cy.get("#signupName").focus();
    cy.get("#signupName")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Name is required");
  });

  it("Field name validation error 'Name is invalid' when entering special symbols", () => {
    cy.get("#signupName")
      .focus()
      .type("!@#")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Name is invalid");
  });

  it("Field name validation error 'Name is invalid' when entering name with numbers", () => {
    cy.get("#signupName")
      .focus()
      .type("Roman123")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Name is invalid");
  });

  describe("Name field length BVA", () => {
    it("Name field BVA min negative", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(1))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Name has to be from 2 to 20 characters long");
    });

    it("Name field BVA min positive", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(2))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Name field BVA max positive", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(20))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Name field BVA max negative", () => {
      cy.get("#signupName")
        .focus()
        .type(generateRandomLetters(21))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Name has to be from 2 to 20 characters long");
    });
  });

  // Using test bellow we understand front-end don't trim spaces
  it("Name field ignore 'Space' using trim in frontend", () => {
    cy.get("#signupName")
      .focus()
      .type("A ")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Name has to be from 2 to 20 characters long");
  });
});

describe("Field last name", () => {
  it("Field last name is empty", () => {
    cy.get("#signupLastName").focus();
    cy.get("#signupLastName")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Last name is required");
  });

  it("Field last name validation error 'Last name is invalid' when entering special symbols", () => {
    cy.get("#signupLastName")
      .focus()
      .type("!@#")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Last name is invalid");
  });

  it("Field last name validation error 'Last name is invalid' when entering last name with numbers", () => {
    cy.get("#signupLastName")
      .focus()
      .type("Login123")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Last name is invalid");
  });

  describe("Last name field length BVA", () => {
    it("last Name field BVA min negative", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(1))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Last name has to be from 2 to 20 characters long");
    });

    it("Last name field BVA min positive", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(2))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Last name field BVA max positive", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(20))
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Last name field BVA max negative", () => {
      cy.get("#signupLastName")
        .focus()
        .type(generateRandomLetters(21))
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Last name has to be from 2 to 20 characters long");
    });
  });

  // Using test bellow we understand front-end don't trim spaces
  it("Last name field ignore 'Space' using trim in frontend", () => {
    cy.get("#signupLastName")
      .focus()
      .type("A ")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Last name has to be from 2 to 20 characters long");
  });
});

describe("email field", () => {
  it("Field email is required", () => {
    cy.get("#signupEmail")
      .focus()
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Email required");
  });

  describe("Standard email validation", () => {
    it("Validation error Email without '@'", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogingmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Email address containing a subdomain", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`Romalogin@${generateRandomLetters(1)}.com`)
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
    });

    it("Email address containing a long subdomain", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`Romalogin@${generateRandomLetters(64)}.com`)
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
    });

    it("Validation error when email starts with dot '.'", () => {
      cy.get("#signupEmail")
        .focus()
        .type(".Romalogin@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error with double dot '..'", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogin@gmail..com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Email address containing dot '.' in username", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`Roma.login@gmail.com`)
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
    });

    it("Validation error without domain", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogin@.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error without username", () => {
      cy.get("#signupEmail")
        .focus()
        .type("@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error without dot", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Romalogin@gmailcom")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error with space in username", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Roma Login@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error with cyrillic symbols", () => {
      cy.get("#signupEmail")
        .focus()
        .type("Романлогин@gmail.com")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error (RFC 5321) max limit 64 symbols username", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`${generateRandomLetters(65)}@gmail.com`)
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });

    it("Validation error (RFC 5321) max limit 254 symbols of length email", () => {
      cy.get("#signupEmail")
        .focus()
        .type(`${generateRandomLetters(60)}@${generateRandomLetters(190)}.com`) //here 155 symbols expect a validation error
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback")
        .should("be.visible")
        .and("have.text", "Email is incorrect");
    });
  });

  it("Email field use trim to delete spaces", () => {
    cy.get("#signupEmail")
      .focus()
      .type(`Roma.login@gmail.com `)
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
  });
});

describe("Password field", () => {
  describe("Password field BVA length", () => {
    it("Validation error when entering 7 symbols", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwerty5")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback").should(
        "have.text",
        "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
      );
    });

    it("Entering 8 valid symbols with capital and small symbols with numbers", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwertyq1")
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Entering 15 valid symbols with capital and small symbols with numbers", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwertyuioash6gt")
        .blur()
        .should("have.css", "border-color", "rgb(206, 212, 218)");
      cy.get("div.invalid-feedback").should("not.exist");
    });

    it("Validation error when entering 16 symbols", () => {
      cy.get("#signupPassword")
        .focus()
        .type("Qwertyuioash6gt3")
        .blur()
        .should("have.css", "border-color", "rgb(220, 53, 69)");
      cy.get("div.invalid-feedback").should(
        "have.text",
        "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
      );
    });
  });

  it("validation error when entering password without numbers", () => {
    cy.get("#signupPassword")
      .focus()
      .type(generateRandomLetters(10))
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should(
      "have.text",
      "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
    );
  });

  it("validation error when entering password without capital letters", () => {
    cy.get("#signupPassword")
      .focus()
      .type("asdfghywu7")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should(
      "have.text",
      "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
    );
  });

  it("validation error when entering password without small letters", () => {
    cy.get("#signupPassword")
      .focus()
      .type("ASDHVBHYS9")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should(
      "have.text",
      "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter",
    );
  });

  it("validation error password is required with empty password field", () => {
    cy.get("#signupPassword")
      .focus()
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback").should("have.text", "Password required");
  });
});

describe("Re-enter password field", () => {
  it("Validation error when re-enter password field is empty", () => {
    cy.get("#signupRepeatPassword")
      .focus()
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Re-enter password required");
  });

  it("Validation error when password do not match", () => {
    cy.get("#signupPassword").type("Romalogin1");
    cy.get("#signupRepeatPassword")
      .focus()
      .type("Romalogin2")
      .blur()
      .should("have.css", "border-color", "rgb(220, 53, 69)");
    cy.get("div.invalid-feedback")
      .should("be.visible")
      .and("have.text", "Passwords do not match");
  });

  it("Entering same passwords in fields Password and Re-enter password", () => {
    cy.get("#signupPassword").type("Romalogin1");
    cy.get("#signupRepeatPassword")
      .focus()
      .type("Romalogin1")
      .blur()
      .should("have.css", "border-color", "rgb(206, 212, 218)");
    cy.get("div.invalid-feedback").should("not.exist");
  });
});

describe("Button register enabled", () => {
  it("Button register enabled when all field are filled with correct data", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.enabled");
  });
});

describe("Button register disabled", () => {
  it("Button register disabled by default", () => {
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field name is empty", () => {
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field name is incorrect", () => {
    cy.get("#signupName").type("ROma%@");
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field last name is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field last name is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type("ROmasd#$@");
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when Email is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field Email is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`.${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field password is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupRepeatPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field password is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty1");
    cy.get("#signupRepeatPassword").type("Qwerty1");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field Re-enter password is empty", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("div.modal-footer button").should("be.disabled");
  });

  it("Button register disabled when field Re-enter password is incorrect", () => {
    cy.get("#signupName").type(generateRandomLetters(10));
    cy.get("#signupLastName").type(generateRandomLetters(10));
    cy.get("#signupEmail").type(`${generateRandomLetters(15)}@gmail.com`);
    cy.get("#signupPassword").type("Qwerty12");
    cy.get("#signupRepeatPassword").type("Qwerty1");
    cy.get("div.modal-footer button").should("be.disabled");
  });
});
