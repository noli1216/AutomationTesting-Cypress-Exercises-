const path = require("path");
const { defineConfig } = require("cypress");
//import cucumber
const cucumber = require("cypress-cucumber-preprocessor").default;
//imprt xlsx library
const xlsx = require("xlsx");

module.exports = defineConfig({
  downloadsFolder: "cypress/downloads",
  // retries:{
  //   runMode:1,
  //   openMode:1
  // },

  //project id

  reporter: "cypress-mochawesome-reporter",

  reporterOptions: {
    reportDir: "cypress/reports/week7", // Week 7 reports folder
    overwrite: true,
    html: true,
    json: true,
    charts: true,
    video: true,
    reportTitle: "Week 7 Cypress Test Report",
  },
  e2e: {
    // specPattern: "cypress/e2e/**/*.feature", //cucumber config paterrn
    // include ALL test folders
    env: {},
    // baseUrl: "https://practice.expandtesting.com/login",

    setupNodeEvents(on, config) {
      // require("cypress-mochawesome-reporter/plugin")(on);
      // on("file:preprocessor", cucumber()); //cucumber task

      //difine custom task reading 1
      // on("task", {
      //   readExcelFile(filepath) {
      //     try {
      //       const workbook = xlsx.readFile(filepath);
      //       const firstSheetName = workbook.SheetNames[0];
      //       const sheet = workbook.Sheets[firstSheetName];
      //       const jsonfile = xlsx.utils.sheet_to_json(sheet);
      //       return jsonfile;
      //     } catch (error) {
      //       cy.error("file handeling error", error);
      //       throw error;
      //     }
      //   },
      // });
      //difine custom task writhing 2
      // on("task", {
      //   writeExcel({ path, data }) {
      //     try {
      //       // Create a new workbook
      //       const workbook = xlsx.utils.book_new();
      //       // Convert JSON → sheet
      //       const worksheet = xlsx.utils.json_to_sheet(data);
      //       // Append sheet to workbook
      //       xlsx.utils.book_append_sheet(workbook, worksheet, "Sheet1");
      //       // Write the Excel file
      //       xlsx.writeFile(workbook, path);
      //       return true;
      //     } catch (err) {
      //       console.error("Error writing Excel:", err);
      //       throw err;
      //     }
      //   },
      // });
      // return config;

      //difine custom task for updating excel data 3
      // on("task", {
      //   updateExcelCells({ path, sheetName, cells }) {
      //     const workbook = xlsx.readFile(path);
      //     const ws = workbook.Sheets[sheetName];
      //     cells.forEach(({ row, column, value }) => {
      //       const cellRef = `${column}${row}`;
      //       ws[cellRef] = { v: value };
      //     });
      //     xlsx.writeFile(workbook, path);
      //     return null;
      //   },
      // });

      //difine custom task for loading multisheet excel data 4
      // on("task",{
      //   loadMultiSheet({path,sheets}){
      //     const wb = xlsx.readFile(path)
      //     const data = {}
      //     sheets.forEach(sheetName => {
      //       data[sheetName] = xlsx.utils.sheet_to_json(wb.Sheets[sheetName])
      //     })
      //     return data
      //   }
      // })

      //define custeom task 5

      on("task", {
        readExcel({ file }) {
          const filePath = path.resolve(file); // now path is defined
          const workbook = xlsx.readFile(filePath);
          const sheet = workbook.Sheets["Login"];
          return xlsx.utils.sheet_to_json(sheet);
        },

        updateExcel({ file, data }) {
          const filePath = path.resolve(file);
          const workbook = xlsx.readFile(filePath);

          const newSheet = xlsx.utils.json_to_sheet(data);
          workbook.Sheets["Login"] = newSheet;

          xlsx.writeFile(workbook, filePath);
          return true;
        },
      });

      //  Custom Task: Filter Employees By Department 7
      // on("task", {
      //   filterEmployeesByDepartment({ filePath, department }) {
      //     try {
      //       // Read the workbook
      //       const workbook = xlsx.readFile(filePath);
      //       // Get "AllEmployees" sheet
      //       const ws = workbook.Sheets["AllEmployees"];
      //       // Convert sheet → JSON
      //       const data = xlsx.utils.sheet_to_json(ws);
      //       // Filter by department
      //       const filtered = data.filter(
      //         (emp) => emp.Department === department
      //       );
      //       // Convert filtered data to sheet
      //       const newSheet = xlsx.utils.json_to_sheet(filtered);
      //       // Create sheet name e.g. Filtered_IT
      //       const sheetName = `Filtered_${department}`;
      //       // Add new sheet to workbook
      //       xlsx.utils.book_append_sheet(workbook, newSheet, sheetName);
      //       // Save workbook
      //       xlsx.writeFile(workbook, filePath);
      //       return true;
      //     } catch (error) {
      //       console.error("Error filtering employee records:", error);
      //       throw error;
      //     }
      //   },
      // });
      // return config;

      // on("task", {
      //   readExcel(path) {
      //     // declare path
      //     const workbook = xlsx.readFile(path);
      //     const sheetName = workbook.SheetNames[0];
      //     const sheet = workbook.Sheets[sheetName];
      //     return xlsx.utils.sheet_to_json(sheet, { defval: "" });
      //   },
      //   writeExcel({ path, data }) {
      //     const workbook = xlsx.readFile(path);
      //     const sheetName = workbook.SheetNames[0];
      //     const worksheet = xlsx.utils.json_to_sheet(data);
      //     workbook.Sheets[sheetName] = worksheet;
      //     xlsx.writeFile(workbook, path);
      //     return true;
      //   },
      // });
      // return config;
    },


    // You DO have this file (confirmed), so keep it ON
    supportFile: "cypress/support/e2e.js",
  },
});

//cucumber install........
//  npm install -–save-dev cypress-cucumber-preprocessor
