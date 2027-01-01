// Selling prices in rupees, per product id (the number in /products/<id>).
// A product with a price here can be added to the cart and paid for online.
// A product without one keeps "Price on request" and the Get quote button.
//
// Example:
//   27: 249,   // Pixel Opaque Bucket
//   28: 199,   // Nexon Opaque Bucket
//
// To fill this in from a price list, run:
//   node scripts/import-prices.mjs path/to/prices.csv
// The CSV needs an "id" column and a "price" column (other columns are ignored).
export const prices: Record<number, number> = {
};
