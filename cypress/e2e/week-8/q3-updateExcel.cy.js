//update employeeData

describe("Update multiple excel cells", () => {
  it("writes data to several cells", () => {
    cy.updateExcelData({
      path: "cypress/fixtures/data/employeeData.xlsx",
      sheetName: "Sheet1",
      cells: [
        { row: 2, column: "A", value: "1" },
        { row: 2, column: "B", value: "Zelalem" },
        { row: 2, column: "D", value: "5000" },

        { row: 3, column: "A", value: "2" },
        { row: 3, column: "B", value: "Temesgen" },
        { row: 3, column: "D", value: "7000" },

        { row: 4, column: "A", value: "3" },
        { row: 4, column: "B", value: "Hana" },
        { row: 4, column: "D", value: "6000" },
      ],
    });
  });
});


