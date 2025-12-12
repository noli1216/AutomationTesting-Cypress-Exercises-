import LoginPage from "../pages/loginPage";

describe("POM Login Test", () => {
  // Create an object/instance of the LoginPage class
  const newLogin = new LoginPage();

  it("should login successfully", () => {
    newLogin.visit();

    newLogin.login("practice", "SuperSecretPassword!");

    //assertation

    cy.url().should("include", "/secure");
  });
});
