
// const paypal = require("paypal-rest-sdk");

// paypal.configure({
//   mode: "sandbox",
//   client_id: " AQ9bzKlx-WKjivAT-mGaTuBHpqoVzIte4b6a6Ls-90vlhYE0WPiX7_OxXQZ2WX6RNJhNqbGDihKn2a7Y",
//   client_secret: " EEW5EYv7uySgFIrKESoF8xm6s6RmmNeTNdtk66Tl9jutnfQlc8_17STjOJTElSMXDDdgum5DmAroZIkt",
// });

// module.exports = paypal;

const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: process.env.PAYPAL_MODE || "sandbox",
  client_id: process.env.PAYPAL_CLIENT_ID,
  client_secret: process.env.PAYPAL_CLIENT_SECRET,
});

module.exports = paypal;