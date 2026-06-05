@api
Feature: Products API
  As an API consumer
  I want to search the products endpoint
  So that I can retrieve products matching a search term

  Scenario: Searching for an existing product returns matching results
    When I search the products API for "hammer"
    Then the API response status should be 200
    And the response should contain at least one product
    And at least one returned product name should contain "hammer"

  Scenario: Searching for a non-existent product returns an empty list
    When I search the products API for "zzzznotaproduct"
    Then the API response status should be 200
    And the response should contain no products
