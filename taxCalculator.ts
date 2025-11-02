
const DEFAULT_TAX_RATE = 0.0475; // 4.75%
const GROCERIES_TAX_RATE = 0.03; // 3.00%

function normalizeCategory(category?: string): string {
  return (category ?? "").trim().toLowerCase();
}

function calculateTax(
  price: number,
  category: string,
  overrideRate?: number
): number {
  if (!Number.isFinite(price) || price <= 0) return 0;

  const cat = normalizeCategory(category);


  const rate =
    typeof overrideRate === "number"
      ? overrideRate
      : cat === "groceries"
      ? GROCERIES_TAX_RATE
      : DEFAULT_TAX_RATE;

  const taxAmount = price * rate;
  return taxAmount;
}
