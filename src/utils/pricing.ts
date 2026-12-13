import { CocoximCombo, CocoximProduct, VolumeKey, VolumePrice } from '../data/products';

/**
 * Format Vietnamese Dong price with dot thousands separator (e.g. 249000 -> "249.000đ").
 */
export function formatVND(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = rounded
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formatted}đ`;
}

/**
 * Calculate savings between original price and sale price.
 */
export function calculateSavings(originalPrice: number, salePrice: number): number {
  return Math.max(0, Math.round(originalPrice - salePrice));
}

/**
 * Calculate discount percentage rounded to nearest whole number.
 */
export function calculateDiscountPercent(
  originalPrice: number,
  salePrice: number
): number {
  if (originalPrice <= 0 || salePrice >= originalPrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

/**
 * Resolve active pricing tier for a product, strictly returning null when no pricing data exists.
 */
export function getProductPriceTier(
  product: CocoximProduct,
  volume: VolumeKey
): VolumePrice | null {
  if (!product.pricing.length) return null;
  return product.pricing.find((p) => p.volume === volume) ?? product.pricing[0] ?? null;
}

/**
 * Validate combo savings consistency against its original and sale prices.
 */
export function isComboSavingsAccurate(combo: CocoximCombo): boolean {
  return calculateSavings(combo.originalPrice, combo.salePrice) === combo.savings;
}
