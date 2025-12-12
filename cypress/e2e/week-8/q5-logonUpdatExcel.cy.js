describe("Login test using Excel data", () => {
  const file = "cypress/fixtures/data/loginData1.xlsx";
  let excelData;

  before(() => {
    cy.task("readExcel", { file }).then((data) => {
      excelData = data;
    });
  });

  it("dummy test so Cypress detects this file", () => {
    expect(true).to.equal(true);
  });

  excelData?.forEach((row, index) => {
    it(`Login test for ${row.Username}`, () => {
      cy.visit("https://www.evangadi.com/login");

      cy.get("input[name='username']").type(row.Username);
      cy.get("input[name='password']").type(row.Password);
      cy.get("button[type='submit']").click();

      cy.url().then((url) => {
        excelData[index].Status = url.includes("/dashboard") ? "PASS" : "FAIL";
      });
    });
  });

  after(() => {
    cy.task("updateExcel", { file, data: excelData });
  });
});
