class LoginPage {
  visit() {
    cy.visit("https://practice.expandtesting.com/login");
  }

  enterUser(user) {
  cy.get("#username").type(user); 
  }

  enterPassword(password) {
    cy.get("#password").type(password);
  }

  submit() {
    cy.get("#submit-login").click();
  }

  login(user, password) {
    this.enterUser(user);
    this.enterPassword(password);
    this.submit();
  }
}

export default LoginPage;
