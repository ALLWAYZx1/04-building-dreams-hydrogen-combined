import {gql, type CustomerAccountDocument} from '@shopify/hydrogen/customer-account';

type ResultOf<Doc> = Doc extends CustomerAccountDocument<infer Result, never, string>
  ? Result
  : never;

// NOTE: https://shopify.dev/docs/api/customer/latest/objects/Order
export const CUSTOMER_ORDERS_QUERY = gql(`
  fragment OrderItem on Order {
    totalPrice {
      amount
      currencyCode
    }
    financialStatus
    fulfillmentStatus
    fulfillments(first: 1) {
      nodes {
        status
      }
    }
    id
    number
    confirmationNumber
    processedAt
  }
  fragment CustomerOrders on Customer {
    orders(
      sortKey: PROCESSED_AT,
      reverse: true,
      first: $first,
      last: $last,
      before: $startCursor,
      after: $endCursor,
      query: $query
    ) {
      nodes {
        ...OrderItem
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        endCursor
        startCursor
      }
    }
  }
  query CustomerOrders(
    $endCursor: String
    $first: Int
    $last: Int
    $startCursor: String
    $query: String
    $language: LanguageCode
  ) @inContext(language: $language) {
    customer {
      ...CustomerOrders
    }
  }
`);

export type CustomerOrdersQuery = ResultOf<typeof CUSTOMER_ORDERS_QUERY>;
export type CustomerOrdersFragment = NonNullable<
  CustomerOrdersQuery['customer']
>;
export type OrderItemFragment =
  CustomerOrdersFragment['orders']['nodes'][number];
