@ui
Feature: Product search (UI)
  As a shopper
  I want to search the product catalog
  So that I can quickly find the product I need

  Background:
    Given I am on the home page

  Scenario: Searching for an existing product returns matching results
    When I search for "Hammer"
    Then I should see at least one product in the results
    And at least one result should contain "Hammer"

  Scenario: Searching for a non-existent product returns no results
    When I search for "zzzznotaproduct"
    Then I should see no products in the results
