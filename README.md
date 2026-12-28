# E-commerce Checkpoint System

A small Node.js demo that prints a checkout invoice for one product: subtotal, discount, delivery fee, and grand total.

## Prerequisites

- Node.js (tested on v22.21.0)

## Usage

Edit the `checkout(productCode, quantity)` calls at the bottom of `index.js`, then run:

```bash
node index.js
```

Example output for the first default call, `checkout(1, 10)`:

```
=== INVOICE ===
Product: Keyboard
Quantity: 10
Subtotal: 12000
Discount: 1200
Delivery: 0
Total: 10800
```

## Rules

| Code | Product  | Unit price |
| ---- | -------- | ---------- |
| 1    | Keyboard | 1200       |
| 2    | Mouse    | 600        |
| 3    | Monitor  | 12000      |

- An unknown product code prints `invalid product code`.
- Quantity must be a positive integer; otherwise `Invalid quantity` is printed.
- Subtotal = unit price x quantity.
- A 10% discount applies when the subtotal is 10000 or more.
- Delivery is free when the discounted total is 5000 or more; otherwise it is 120.
- Grand total = discounted total + delivery fee.

Prices, the discount threshold, and the delivery rule are demo values, not a real tariff.

## Limitations

- One product per invoice; there is no cart.
- No currency formatting, tax, or stock check.
- Amounts use floating-point numbers, which is not safe for real money.
- There are no automated tests yet.

## Author

Designed & developed by [samiulAsumel](https://github.com/samiulAsumel) · Built with Claude Code
