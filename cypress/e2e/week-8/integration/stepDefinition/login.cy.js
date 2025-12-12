import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given("user is at the evangadi login page", () => {
//   cy.visit("https://practicetestautomation.com/practice-test-login/");
 cy.visit("https://www.evangadi.com/login");
});

When("the user enters {string} as username", (username) => {
cy.get(":nth-child(1) > div > ._input__container_i8yxx_1 > ._input_i8yxx_1").type(username)
});

When("the user enters {string} as password", (password) => {
cy.get(":nth-child(2) > div > ._input__container_i8yxx_1 > ._input_i8yxx_1").type(password)
});

When("the user click submit button", () => {
cy.get("._btn-primary_1dtki_1").click()
});

Then("the user should be redirected to the dashboard", () => {
   cy.url().should("contain","/login")
});