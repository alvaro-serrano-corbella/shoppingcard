# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a vanilla JavaScript shopping cart application for a desserts e-commerce page. No build tools, frameworks, or dependencies required - just open `index.html` in a browser.

## Running the Application

Open `index.html` directly in a web browser:
- **Windows**: `start index.html` or double-click the file
- **Mac/Linux**: `open index.html` or `xdg-open index.html`

No build step, no server required.

## Architecture

**Core Pattern**: Single `ShoppingCart` class manages all cart state and business logic.

- **State Management**: The `ShoppingCart` class maintains `items` array and `total` amount. Cart operations (add, clear, calculate) are methods on this class.
- **Data Flow**: Product data is hardcoded in `script.js` as a `products` array (lines 13-86). On page load, products are rendered as cards. "Add to cart" buttons trigger `cart.addItem()`, which updates DOM directly via `innerHTML` manipulation.
- **Tax Calculation**: Fixed 8.25% tax rate applied to subtotal (line 108).
- **Cart Visibility**: Toggle-based UI using `isCartShowing` flag and inline style manipulation.

## Key Implementation Details

- **Product Counting**: Uses an object `totalCountPerProduct` to track quantity per item (lines 116-119). Updates existing product count span if >1, otherwise adds new product div to cart.
- **DOM Updates**: Direct `innerHTML` concatenation for rendering. No templating engine or virtual DOM.
- **Event Binding**: Event listeners added after DOM manipulation completes (lines 179-195). Uses `.bind(cart)` for the clear cart handler to maintain context.
