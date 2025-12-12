describe("Test suit for writing file", () => {
  it("writes data into Excel file", () => {
    const excelData = [
      { EmployeeId: 101, Name: "Alice", Department: "HR", Salary: 60000 },
      { EmployeeId: 102, Name: "Bob", Department: "IT", Salary: 75000 },
      {
        EmployeeId: 103,
        Name: "Charlie",
        Department: "Finance",
        Salary: 65000,
      },
    ];

    cy.writeExceldata({
      path: "cypress/fixtures/data/employeeData.xlsx",
      data: excelData,
    });
  });
});
