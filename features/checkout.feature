Feature: Checkout Process
  As a customer
  I want to complete my purchase with my contact information
  So that I can receive my dessert order

  Background:
    Given I am on the desserts page
    And the page has loaded completely

  Scenario: Show checkout form with items in cart
    Given I have added 1 item to the cart
    When I open the shopping cart
    And I click the "Checkout" button
    Then the checkout form should be displayed
    And the form should have all required fields

  Scenario: Prevent checkout with empty cart
    When I open the shopping cart
    And I click the "Checkout" button
    Then I should see an alert saying "cart is empty"
    And the checkout form should not be displayed

  Scenario: Cancel checkout form
    Given I have added 1 item to the cart
    And I have opened the checkout form
    When I click the "Cancel" button
    Then the checkout form should not be displayed

  Scenario: Form validation requires all fields
    Given I have added 1 item to the cart
    And I have opened the checkout form
    When I click the "Submit Order" button without filling the form
    Then the form should still be displayed
    And the form should show validation errors

  Scenario: Complete purchase successfully
    Given I have added 1 item to the cart
    And I have opened the checkout form
    When I fill in the following customer information:
      | Field   | Value              |
      | Name    | John Doe           |
      | Email   | john@example.com   |
      | Phone   | 555-1234           |
      | Address | 123 Main St        |
      | City    | Springfield        |
      | ZIP     | 12345              |
    And I click the "Submit Order" button
    Then I should see a success message saying "Thank you"
    And the cart should show 0 items
    And the checkout form should not be displayed

  Scenario: Complete purchase flow end-to-end
    When I add the following items to cart:
      | Product              | Quantity |
      | Vanilla Cupcakes     | 1        |
      | Strawberry Ice Cream | 1        |
    Then the cart should show 2 items
    And the total should be "$17.28"
    When I open the shopping cart
    And I click the "Checkout" button
    And I fill in the following customer information:
      | Field   | Value              |
      | Name    | Jane Smith         |
      | Email   | jane@test.com      |
      | Phone   | 555-9876           |
      | Address | 456 Oak Ave        |
      | City    | Portland           |
      | ZIP     | 97201              |
    And I click the "Submit Order" button
    Then I should see a success message saying "Thank you"
    And the cart should show 0 items
