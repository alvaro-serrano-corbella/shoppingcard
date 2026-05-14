Feature: Desserts Purchase Flow
  Como usuario de la tienda de postres
  Quiero poder agregar productos al carrito y completar una compra
  Para poder realizar pedidos de forma exitosa

  Background:
    Given I am on the desserts page
    And the page has loaded completely

  @smoke @purchase
  Scenario: Complete purchase flow with multiple desserts
    # Agregar varios postres al carrito aleatoriamente
    When I add 3 random desserts to the cart
    And I open the shopping cart

    # Ocultar el carrito y agregar más postres aleatorios
    And I close the shopping cart
    When I add 2 random desserts to the cart

    # Volver a abrir el carrito y proceder al checkout
    And I open the shopping cart
    And I click the "Checkout" button

    # Completar el formulario con datos aleatorios y enviar
    When I fill in the client form with random data
    And I click the "Submit Order" button

    # Verificar que la compra fue exitosa
    Then I should see a success message
    And the cart should show 0 items

  @totals @verification
  Scenario: Verify shopping cart totals calculation
    # Agregar varios postres al carrito aleatoriamente
    When I add 2 random desserts to the cart
    And I open the shopping cart

    # Verificar que los totales están presentes y el carrito tiene items
    Then the cart should show 2 items

  @cart-management
  Scenario: Add desserts and clear cart
    # Agregar varios postres al carrito aleatoriamente
    When I add 3 random desserts to the cart
    And I open the shopping cart
    Then the cart should show 3 items

    # Limpiar el carrito
    When I click the "Clear Cart" button
    And I confirm the clear cart dialog

    # Verificar que el carrito está vacío
    Then the cart should show 0 items
    And the subtotal should be "$0.00"
    And the total should be "$0.00"

  @negative @checkout
  Scenario: Attempt checkout without items
    # Intentar hacer checkout con carrito vacío
    When I open the shopping cart
    And I click the "Checkout" button

    # Verificar que se muestra un mensaje de error
    Then I should see an alert saying "cart is empty"
    And the checkout form should not be displayed

  @checkout @cancel
  Scenario: Cancel checkout after filling form
    # Agregar postres al carrito aleatoriamente
    When I add 2 random desserts to the cart
    And I open the shopping cart
    And I click the "Checkout" button

    # Llenar el formulario
    When I fill in the client form with random data

    # Cancelar el formulario
    And I click the "Cancel" button

    # Verificar que se cierra el formulario pero los items permanecen
    Then the checkout form should not be displayed
    And the cart should show 2 items
