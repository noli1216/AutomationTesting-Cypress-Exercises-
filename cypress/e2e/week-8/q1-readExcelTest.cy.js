describe("Testsuit for excel reading",()=>{
     it("file read from excel",()=>{
          cy.task("readExcelFile", "cypress/fixtures/data/testData.xlsx").then(
            (data) => {
              data.forEach((row) => {
                cy.log("username",row.email, "Password", row.password);
              });
            }
          );
     })
})