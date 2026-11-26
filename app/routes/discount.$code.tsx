import {redirect} from 'react-router';
import type {Route} from './+types/discount.$code';
import {createCartCookie, gql} from '@shopify/hydrogen';
import {cartHandlers} from '~/lib/cart-handlers';
import {storefrontClientContext} from '~/lib/storefront';

/**
 * Automatically applies a discount found on the url
 * If a cart exists it's updated with the discount, otherwise a cart is created with the discount already applied
 *
 * Hydrogen 2026.10: the classic `context.cart` helper is gone, so the
 * update runs as an app-owned cart mutation through the storefront
 * client (the cart handlers own form/JSON traffic on /api/cart; a
 * redirect route like this one mutates directly and sets the cart
 * cookie itself when it creates the cart).
 *
 * @example
 * Example path applying a discount and optional redirecting (defaults to the home page)
 * ```js
 * /discount/FREESHIPPING?redirect=/products
 *
 * ```
 */
export async function loader({request, context, params}: Route.LoaderArgs) {
  const {code} = params;

  const url = new URL(request.url);
  const searchParams = new URLSearchParams(url.search);
  let redirectParam =
    searchParams.get('redirect') || searchParams.get('return_to') || '/';

  if (redirectParam.includes('//')) {
    // Avoid redirecting to external URLs to prevent phishing attacks
    redirectParam = '/';
  }

  searchParams.delete('redirect');
  searchParams.delete('return_to');

  const redirectUrl = `${redirectParam}?${searchParams}`;

  if (!code) {
    return redirect(redirectUrl);
  }

  const storefrontClient = context.get(storefrontClientContext);
  const {data} = await cartHandlers.get({storefrontClient, request});
  const cart = data.cart;

  const headers = new Headers();
  if (cart) {
    const existingCodes = (cart.discountCodes ?? []).map(
      (discount) => discount.code,
    );
    if (!existingCodes.includes(code)) {
      await storefrontClient.graphql(CART_DISCOUNT_CODES_UPDATE_MUTATION, {
        variables: {cartId: cart.id, discountCodes: [...existingCodes, code]},
      });
    }
  } else {
    const {data: createData} = await storefrontClient.graphql(
      CART_CREATE_MUTATION,
      {
        variables: {discountCodes: [code]},
      },
    );
    const newCartId = createData?.cartCreate?.cart?.id;
    if (newCartId) {
      // Using set-cookie on a 303 redirect will not work if the domain origin have port number (:3000)
      // If there is no cart id and a new cart id is created in the progress, it will not be set in the cookie
      // on localhost:3000
      headers.append('Set-Cookie', createCartCookie(newCartId));
    }
  }

  return redirect(redirectUrl, {
    status: 303,
    headers,
  });
}

const CART_DISCOUNT_CODES_UPDATE_MUTATION = gql(`
  mutation CartDiscountCodesUpdate(
    $cartId: ID!
    $discountCodes: [String!]!
  ) {
    cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) {
      cart {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`);

const CART_CREATE_MUTATION = gql(`
  mutation CartCreateWithDiscount($discountCodes: [String!]!) {
    cartCreate(input: {discountCodes: $discountCodes}) {
      cart {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`);
