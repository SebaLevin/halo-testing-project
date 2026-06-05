@api
Feature: Authentication API
  As an API consumer
  I want to authenticate against the users endpoint
  So that I receive a token only when my credentials are valid

  Scenario: Logging in with valid credentials returns an access token
    When I send a login request with email "customer@practicesoftwaretesting.com" and password "welcome01"
    Then the API response status should be 200
    And the response should contain an access token

  Scenario: Logging in with invalid credentials is rejected
    When I send a login request with email "customer@practicesoftwaretesting.com" and password "wrong-password"
    Then the API response status should be 401
