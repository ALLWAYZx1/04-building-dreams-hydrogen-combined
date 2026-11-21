import {createProductComponents} from '@shopify/hydrogen/react';
import type {DaylightProductQuery} from '~/routes/products.$handle';

export type DaylightProduct = NonNullable<DaylightProductQuery['product']>;

/**
 * The 2026.10 product components for this storefront's product query
 * shape. The product route wraps its page in ProductProvider; the form
 * and page read the selection state through useProduct/useProductForm.
 */
export const {ProductProvider, useProduct, useProductForm} =
  createProductComponents<DaylightProduct>();
