Feature: Login feature

Scenario: Verify login functionality with valid credentials
  Given user is at the evangadi login page
  When the user enters "admin@gmail.com" as username
  And the user enters "123" as password
  And the user click submit button
  Then the user should be redirected to the dashboard
