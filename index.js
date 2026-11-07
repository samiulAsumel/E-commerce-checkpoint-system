'use strict';

function checkout(productCode, quantity) {
  let productName;
  let unitPrice;

  switch (productCode) {
    case 1:
      productName = 'Keyboard';
      unitPrice = 1200;
      break;

    case 2:
      productName = 'Mouse';
      unitPrice = 600;
      break;

    case 3:
      productName = 'Monitor';
      unitPrice = 12000;
      break;
    default:
      console.log('invalid product code');
      return;
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    console.log('Invalid quantity');
    return;
  }

  const subtotal = unitPrice * quantity;

  const discountRate = subtotal >= 10000 ? 0.1 : 0;

  const discount = subtotal * discountRate;
  const discountTotal = subtotal - discount;

  const deliveryFee = discountTotal >= 5000 ? 0 : 120;

  const grandTotal = discountTotal + deliveryFee;

  console.log('=== INVOICE ===');
  console.log('Product:', productName);
  console.log('Quantity:', quantity);
  console.log('Subtotal:', subtotal);
  console.log('Discount:', discount);
  console.log('Delivery:', deliveryFee);
  console.log('Total:', grandTotal);
}

checkout(1, 10);
checkout(2, 30);
checkout(3, 50);
