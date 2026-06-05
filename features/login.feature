@ui
Feature: Login (UI)
  As a registered customer
  I want to log into the Practice Software Testing store
  So that I can access my account

  Background:
    Given I am on the login page

  Scenario: A registered customer can log in with valid credentials
    When I log in with email "customer@practicesoftwaretesting.com" and password "welcome01"
    Then I should be redirected to my account area

  Scenario: Login fails with invalid credentials
    When I log in with email "customer@practicesoftwaretesting.com" and password "wrong-password"
    Then I should see a login error message
