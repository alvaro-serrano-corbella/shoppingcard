Feature: Shopping Cart
  As a customer
  I want to add items to my shopping cart
  So that I can purchase desserts online

  Background:
    Given I am on the desserts page
    And the page has loaded completely

  Scenario: Add single item to cart
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    Then the cart should show 1 item
    And the subtotal should be "$12.99"
    And the tax should be "$1.07"
    And the total should be "$14.06"

  Scenario: Add multiple items to cart
    When I add the following items to cart:
      | Product              | Quantity |
      | Vanilla Cupcakes     | 1        |
      | French Macaron       | 1        |
      | Chocolate Cupcake    | 1        |
    Then the cart should show 3 items

  Scenario: Add same item multiple times
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    And I click the "Add to cart" button for "Vanilla Cupcakes"
    And I click the "Add to cart" button for "Vanilla Cupcakes"
    Then the cart should show 3 items
    And the product count should show "3x"

  Scenario: View cart items
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    And I open the shopping cart
    Then I should see "Vanilla Cupcakes" in the cart
    And I should see the price "$12.99"

  Scenario: Toggle cart visibility
    When I open the shopping cart
    Then the cart should be visible
    And the cart button should say "Hide Cart"
    When I close the shopping cart
    Then the cart should not be visible
    And the cart button should say "Show Cart"

  Scenario: Clear cart with confirmation
    Given I have added 2 items to the cart
    When I click the "Clear Cart" button
    And I confirm the clear cart dialog
    Then the cart should show 0 items
    And the total should be "$0.00"

  Scenario: Clear empty cart shows alert
    When I click the "Clear Cart" button
    Then I should see an alert saying "already empty"

  Scenario: Cart persists during navigation
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    And I click the "Add to cart" button for "Vanilla Cupcakes"
    And I open the shopping cart
    And I close the shopping cart
    Then the cart should show 2 items
