import {createCartServerHandlers, gql} from '@shopify/hydrogen';

// The 2026.10 handlers compose their own cart query from the library's
// base fragment, which already selects everything the classic
// CART_QUERY_FRAGMENT did (lines with merchandise sku/productType, cost
// amounts, discount codes, attributes). The one field the app needs that
// the base fragment lacks is appliedGiftCards (the summary lists applied
// gift cards), so the custom CartFragment adds only that. Re-selecting
// `lines` here breaks the library's cart type merge, so it is
// deliberately not done.
const cartFragment = gql(`
  fragment CartFragment on Cart {
    appliedGiftCards {
      id
      lastCharacters
      amountUsed {
        amount
        currencyCode
      }
    }
  }
`);

export const cartHandlers = createCartServerHandlers({
  fragment: cartFragment,
  rateLimitHandling: 'response',
});
