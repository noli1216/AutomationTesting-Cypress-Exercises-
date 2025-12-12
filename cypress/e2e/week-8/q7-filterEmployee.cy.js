describe("Filter Employees and Create New Excel Sheet", () => {
  it("Filters employees by IT department and saves new sheet", () => {
    const filePath = "cypress/fixtures/data/employees.xlsx";

    cy.task("filterEmployeesByDepartment", {
      filePath,
      department: "IT",
    }).then((result) => {
      expect(result).to.equal(true);
    });
  });
});
