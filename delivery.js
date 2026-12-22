
// delivery.js - Calculates the delivery cost for an order.
// Rules: Delivery is free for members or orders of 50 GEL or more.
// Otherwise, it costs 3 GEL + 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + 0.5 * distanceKm;

// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = 3 + 0.5 * distanceKm;
}

// result
let message;

if (deliveryFee === 0) {
  message = `Your delivery is free!`;
} else {
  message = `Your delivery fee is ${deliveryFee} GEL.`;
}

console.log(
  `Order total: ${orderTotal} GEL. Distance: ${distanceKm} km. ${message}`
);
