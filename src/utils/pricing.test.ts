import test from 'node:test';
import assert from 'node:assert/strict';
import { COCOXIM_COMBOS, COCOXIM_PRODUCTS } from '../data/products';
import {
  calculateDiscountPercent,
  calculateSavings,
  formatVND,
  getProductPriceTier,
  isComboSavingsAccurate,
} from './pricing';

test('formatVND formats Vietnamese prices with dot thousands separators', () => {
  assert.equal(formatVND(44000), '44.000đ');
  assert.equal(formatVND(249000), '249.000đ');
  assert.equal(formatVND(282945), '282.945đ');
  assert.equal(formatVND(565890), '565.890đ');
});

test('calculateSavings computes exact non-negative savings', () => {
  assert.equal(calculateSavings(48940, 44000), 4940);
  assert.equal(calculateSavings(98315, 95000), 3315);
  assert.equal(calculateSavings(282945, 249000), 33945);
  assert.equal(calculateSavings(565890, 499000), 66890);
  assert.equal(calculateSavings(263640, 239000), 24640);
  assert.equal(calculateSavings(10000, 12000), 0);
});

test('calculateDiscountPercent returns expected rounded discount', () => {
  assert.equal(calculateDiscountPercent(48940, 44000), 10);
  assert.equal(calculateDiscountPercent(282945, 249000), 12);
  assert.equal(calculateDiscountPercent(0, 10000), 0);
});

test('all 6 flavors include 330ml and 1000ml retail pricing tiers matching Dừa Organic', () => {
  assert.equal(COCOXIM_PRODUCTS.length, 6);
  for (const product of COCOXIM_PRODUCTS) {
    assert.equal(getProductPriceTier(product, '330ml')?.salePrice, 44000);
    assert.equal(getProductPriceTier(product, '330ml')?.originalPrice, 48940);
    assert.equal(getProductPriceTier(product, '1000ml')?.salePrice, 95000);
    assert.equal(getProductPriceTier(product, '1000ml')?.originalPrice, 98315);
  }
});

test('all combos have exact savings matching original minus sale price', () => {
  assert.equal(COCOXIM_COMBOS.length, 3);
  for (const combo of COCOXIM_COMBOS) {
    assert.equal(
      isComboSavingsAccurate(combo),
      true,
      `Savings mismatch on ${combo.id}`
    );
  }
});
