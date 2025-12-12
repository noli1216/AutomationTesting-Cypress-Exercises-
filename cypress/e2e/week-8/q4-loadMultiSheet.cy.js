describe("loading multiple sheets", () => {
  it("Test for loading excel from multiple sheets", () => {
    const path = "cypress/fixtures/data/meltiData.xlsx";
    const sheetArr = ["Login", "Employee", "Salary"];

    cy.loadMultiSheetData({ path: path, sheets: sheetArr }).then((data) => {
      // LOGIN SHEET
      data.Login.forEach((login) => {
        cy.log(
          `username: ${login.username}, Login password: ${login.Password}`
        );
      });

      // EMPLOYEE SHEET
      data.Employee.forEach((employee) => {
        cy.log(
          `EmployeeID: ${employee.EmployeeID},Employee name: ${employee.name},Departement:${employee.Departement}`
        );
      });

      // SALARY SHEET
      data.Salary.forEach((salary) => {
        cy.log(`EmployeeID: ${salary.EmployeeID}, Salary: ${salary.Salary}`);
      });
    });
  });
});
