import {gql, type StorefrontApi} from '@shopify/hydrogen';

// The menu selection is inlined into both queries (the official 2026.10
// starter inlines selections the same way) so ResultOf types stay plain,
// unmasked data for the Header/Footer components.
export const HEADER_QUERY = gql(`
  query Header(
    $country: CountryCode
    $headerMenuHandle: String!
    $language: LanguageCode
  ) @inContext(language: $language, country: $country) {
    shop {
      id
      name
      description
      primaryDomain {
        url
      }
      brand {
        logo {
          image {
            url
          }
        }
      }
    }
    menu(handle: $headerMenuHandle) {
      id
      items {
        id
        resourceId
        tags
        title
        type
        url
        items {
          id
          resourceId
          tags
          title
          type
          url
        }
      }
    }
    localization {
      country {
        currency {
          isoCode
        }
      }
    }
  }
`);

export const FOOTER_QUERY = gql(`
  query Footer(
    $country: CountryCode
    $footerMenuHandle: String!
    $language: LanguageCode
  ) @inContext(language: $language, country: $country) {
    menu(handle: $footerMenuHandle) {
      id
      items {
        id
        resourceId
        tags
        title
        type
        url
        items {
          id
          resourceId
          tags
          title
          type
          url
        }
      }
    }
  }
`);

export type HeaderQuery = StorefrontApi.ResultOf<typeof HEADER_QUERY>;
export type FooterQuery = StorefrontApi.ResultOf<typeof FOOTER_QUERY>;
