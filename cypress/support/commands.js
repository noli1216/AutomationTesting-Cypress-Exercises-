// ***********************************************
import "cypress-file-upload"
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
Cypress.Commands.add("addTocart",(productName)=>{
     //here is the function detail
     cy.visit("https://rahulshettyacademy.com/angularpractice/shop");
     // cy.get(":nth-child(1) > .card > .card-body > .card-title > a").click()
     cy.get(".card-title").each(($el, index, $list) => {
       if ($el.text().includes(productName)) {
         cy.get(".btn.btn-info").eq(index).should("be.visible").click();
       }
     });
})

//creat custom command for writing

Cypress.Commands.add("writeExceldata", ({ path, data }) => {
  return cy.task("writeExcel", { path, data });
});

//update custom command
Cypress.Commands.add("updateExcelData", (payload) => {
  return cy.task("updateExcelCells", payload);
});

Cypress.Commands.add("readExcelSheet",(filePath)=>{
  return cy.readFile(filePath,)
});

//update custom command 3
Cypress.Commands.add("updateExcelCell", (payload) => {
  return cy.task("updateExcelCell", payload);
});

//Define custom command for pattern

Cypress.Commands.add("readExcelData", (path) => cy.task("readExcel", path));
Cypress.Commands.add("writeExcelData", ({ path, data }) =>
  cy.task("writeExcel", { path, data })
);

//Define custom command for loading at excel

Cypress.Commands.add("loadMultiSheetData",({path,sheets})=>{
  cy.task("loadMultiSheet",{path,sheets});
})










//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })