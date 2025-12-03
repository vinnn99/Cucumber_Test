Feature: User Login

  @smoke
  Scenario: Successful Login
    Given the user is on the login page
    When the user enters "user@example.com" and "password123"
    Then they should be redirected to the dashboard
