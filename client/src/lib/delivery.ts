// Where online orders can be delivered, and what delivery costs.
// Used by the checkout page and again by the server before taking payment.
// Keep this file free of "@/" imports: the payment functions in /api read it.

// Pincode ranges (inclusive) counted as Delhi NCR
export const deliveryAreas: { name: string; ranges: [number, number][] }[] = [
  { name: "Delhi", ranges: [[110001, 110097]] },
  { name: "Noida & Greater Noida", ranges: [[201301, 201318]] },
  { name: "Ghaziabad", ranges: [[201001, 201017], [201102, 201102]] },
  { name: "Gurugram", ranges: [[122001, 122018], [122050, 122052]] },
  { name: "Faridabad", ranges: [[121001, 121013]] },
];

// Delivery charge in rupees added to every order (0 = free delivery)
export const deliveryFee = 0;

// Smallest order total in rupees that can be paid online (0 = no minimum)
export const minimumOrder = 0;

export function deliveryAreaFor(pincode: string): string | null {
  if (!/^\d{6}$/.test(pincode.trim())) return null;
  const pin = Number(pincode.trim());
  const area = deliveryAreas.find((item) =>
    item.ranges.some(([from, to]) => pin >= from && pin <= to)
  );
  return area ? area.name : null;
}
