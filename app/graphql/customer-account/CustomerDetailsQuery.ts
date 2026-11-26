import {gql, type CustomerAccountDocument} from '@shopify/hydrogen/customer-account';

type ResultOf<Doc> = Doc extends CustomerAccountDocument<infer Result, never, string>
  ? Result
  : never;

// NOTE: https://shopify.dev/docs/api/customer/latest/objects/Customer
// Hydrogen 2026.10: one gql() document per operation (fragment definitions
// inline, as in the classic template) — types come from the document type
// instead of the deleted customer-accountapi.generated.d.ts.
export const CUSTOMER_DETAILS_QUERY = gql(`
  fragment Address on CustomerAddress {
    id
    formatted
    firstName
    lastName
    company
    address1
    address2
    countryCode
    zoneCode
    city
    zip
    phoneNumber
  }
  fragment Customer on Customer {
    id
    firstName
    lastName
    defaultAddress {
      ...Address
    }
    addresses(first: 6) {
      nodes {
        ...Address
      }
    }
  }
  query CustomerDetails($language: LanguageCode) @inContext(language: $language) {
    customer {
      ...Customer
    }
  }
`);

export type CustomerDetailsQuery = ResultOf<typeof CUSTOMER_DETAILS_QUERY>;
export type CustomerFragment = NonNullable<CustomerDetailsQuery['customer']>;
export type AddressFragment = NonNullable<
  CustomerFragment['addresses']['nodes'][number]
>;
