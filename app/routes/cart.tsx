import {useEffect} from 'react';
import type {Route} from './+types/cart';
import {publishCartViewed} from '~/components/AnalyticsTrackers';
import {CartMain} from '~/components/CartMain';
import {useCart} from '~/lib/cart';
import {cartHandlers} from '~/lib/cart-handlers';
import {storefrontClientContext} from '~/lib/storefront';

export const meta: Route.MetaFunction = () => {
  return [
    {title: 'Your Cart | We Rise Above'},
    {
      name: 'description',
      content:
        'Your next form starts here. Review your We Rise Above pieces before checkout.',
    },
  ];
};

// Renders the cart without JavaScript. The root CartProvider seeds from this
// data (see app/root.tsx). Cart mutations no longer post to this route: the
// /api/cart server handlers own them (registered in the root middleware).
export async function loader({context, request}: Route.LoaderArgs) {
  const storefrontClient = context.get(storefrontClientContext);
  const {data} = await cartHandlers.get({storefrontClient, request});
  return {cartData: data};
}

export default function Cart() {
  const cart = useCart((state) => state.data);

  useEffect(() => {
    publishCartViewed(cart);
  }, [cart]);

  return (
    <div className="cart">
      <p className="eyebrow">Your selection</p>
      <h1>The carry-on.</h1>
      <p className="cart-intro">Your next form starts here. Review your pieces before checkout.</p>
      <CartMain layout="page" />
    </div>
  );
}
