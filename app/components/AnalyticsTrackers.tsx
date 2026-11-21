import {AnalyticsEvent, type AnalyticsCart} from '@shopify/hydrogen';
import type {MoneyV2} from '@shopify/hydrogen/storefront-api-types';
import {useCartAnalytics} from '@shopify/hydrogen/react';
import {useEffect} from 'react';
import {useLocation} from 'react-router';

import type {CartData} from '~/lib/cart';

export function PageViewedTracker() {
  const location = useLocation();
  const pageKey = `${location.pathname}${location.search}`;

  useEffect(() => {
    window.Shopify?.analytics?.publish(AnalyticsEvent.PAGE_VIEWED);
  }, [pageKey]);

  return null;
}

function toAnalyticsCart(cart: CartData): AnalyticsCart | null {
  if (!cart.id || !cart.updatedAt) return null;

  return {
    id: cart.id,
    updatedAt: cart.updatedAt,
    lines: {
      nodes: cart.lines.nodes.flatMap((line) => {
        const merchandise = line.merchandise;
        const product = merchandise?.product;
        // Optimistic lines may not have product details yet. The cart
        // fragment's product fields are loosely typed, so confirm the
        // string fields the analytics payload requires before mapping.
        const productId =
          typeof product?.id === 'string' ? product.id : null;
        const vendor =
          typeof product?.vendor === 'string' ? product.vendor : null;
        if (!merchandise?.id || !productId || !product?.title || !vendor) {
          return [];
        }
        return [
          {
            id: line.id,
            quantity: line.quantity,
            merchandise: {
              id: merchandise.id,
              title: merchandise.title ?? product.title,
              sku: typeof merchandise.sku === 'string' ? merchandise.sku : null,
              price: line.cost.amountPerQuantity,
              product: {
                id: productId,
                title: product.title,
                vendor,
                productType:
                  typeof product.productType === 'string'
                    ? product.productType
                    : undefined,
                handle: product.handle,
              },
            },
          },
        ];
      }),
    },
  };
}

export function CartAnalyticsTracker() {
  useCartAnalytics();
  return null;
}

export function publishCartViewed(cart: CartData) {
  window.Shopify?.analytics?.publish(AnalyticsEvent.CART_VIEWED, {
    cart: toAnalyticsCart(cart),
  });
}

export type AnalyticsProduct = {
  id: string;
  title: string;
  price?: MoneyV2 | null;
  vendor: string;
  variantId: string;
  variantTitle: string;
  quantity: number;
  sku?: string | null;
};

export function ProductViewedTracker({products}: {products: AnalyticsProduct[]}) {
  const key = products.map((product) => product.variantId).join(',');

  useEffect(() => {
    // The 2026.10 payload requires each product's price as a MoneyV2
    // object; drop products without one instead of sending a string.
    const pricedProducts = products.flatMap((product) =>
      product.price ? [{...product, price: product.price}] : [],
    );
    window.Shopify?.analytics?.publish(AnalyticsEvent.PRODUCT_VIEWED, {
      products: pricedProducts,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}

export function CollectionViewedTracker({
  collection,
}: {
  collection: {id: string; handle: string};
}) {
  useEffect(() => {
    window.Shopify?.analytics?.publish(AnalyticsEvent.COLLECTION_VIEWED, {
      collection,
    });
  }, [collection]);

  return null;
}

export function SearchViewedTracker({
  searchTerm,
  totalCount,
}: {
  searchTerm: string;
  totalCount: number;
}) {
  useEffect(() => {
    if (!searchTerm) return;
    window.Shopify?.analytics?.publish(AnalyticsEvent.SEARCH_VIEWED, {
      searchTerm,
      searchResults: {totalCount},
    });
  }, [searchTerm, totalCount]);

  return null;
}
