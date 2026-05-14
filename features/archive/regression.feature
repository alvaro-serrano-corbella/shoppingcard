Feature: Regression Tests
  Critical user flows that must not break

  Background:
    Given I am on the desserts page
    And the page has loaded completely

  @regression @critical
  Scenario: Multiple products display correct prices
    When I open the shopping cart
    And I click the "Add to cart" button for "Vanilla Cupcakes"
    Then I should see the price "$12.99" in the cart
    When I click the "Add to cart" button for "French Macaron"
    Then I should see the price "$3.99" in the cart
    And I should still see the price "$12.99" in the cart

  @regression @critical
  Scenario: Tax calculation accuracy
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    Then the subtotal should be "$12.99"
    And the tax should be calculated at 8.25 percent
    And the tax should be "$1.07"
    And the total should be "$14.06"

  @regression @critical
  Scenario: Cart state persistence
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    And I click the "Add to cart" button for "French Macaron"
    And I open the shopping cart
    And I close the shopping cart
    And I open the shopping cart
    Then the cart should show 2 items
    And I should see "Vanilla Cupcakes" in the cart
    And I should see "French Macaron" in the cart

  @regression
  Scenario: Form submission clears cart automatically
    Given I have added 2 items to the cart
    And I have opened the checkout form
    When I complete the checkout with valid information
    Then the cart should show 0 items
    And the subtotal should be "$0.00"
    And the total should be "$0.00"
