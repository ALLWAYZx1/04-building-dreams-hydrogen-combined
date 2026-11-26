import type {MoneyV2} from '@shopify/hydrogen';
import type {CartLayout} from '~/components/CartMain';
import {useId} from 'react';
import {Money} from '~/components/Money';
import {useCart, useCartForm, type CartData} from '~/lib/cart';

type CartSummaryProps = {
  cart: CartData;
  layout: CartLayout;
};

type AppliedGiftCard = {
  id: string;
  lastCharacters: string;
  amountUsed: MoneyV2;
};

export function CartSummary({cart, layout}: CartSummaryProps) {
  // The cart data type leaves appliedGiftCards loosely typed; the cart
  // fragment selects id/lastCharacters/amountUsed, so narrow at runtime.
  const giftCardCodes: AppliedGiftCard[] | undefined = Array.isArray(
    cart?.appliedGiftCards,
  )
    ? (cart.appliedGiftCards as AppliedGiftCard[])
    : undefined;
  const className =
    layout === 'page' ? 'cart-summary-page' : 'cart-summary-aside';
  const summaryId = useId();
  const discountsHeadingId = useId();
  const discountCodeInputId = useId();
  const giftCardHeadingId = useId();
  // While a line or discount mutation is in flight, totals are the last
  // server-confirmed values; render them at reduced opacity (the 2026.10
  // pending pattern) rather than computing a client-side estimate.
  const totalsPending = useCart(
    (state) => state.pending.cost === true || state.revalidating === true,
  );

  const subtotal = cart?.cost?.subtotalAmount;

  return (
    <div aria-labelledby={summaryId} className={className}>
      <h4 id={summaryId}>Totals</h4>
      <dl role="group" className="cart-subtotal">
        <dt>Subtotal</dt>
        <dd style={totalsPending ? {opacity: 0.5} : undefined}>
          {subtotal ? <Money data={subtotal} /> : '-'}
        </dd>
      </dl>
      <CartDiscounts
        discountCodes={cart?.discountCodes}
        discountsHeadingId={discountsHeadingId}
        discountCodeInputId={discountCodeInputId}
      />
      <CartGiftCard
        giftCardCodes={giftCardCodes}
        giftCardHeadingId={giftCardHeadingId}
      />
      <CartCheckoutActions checkoutUrl={cart?.checkoutUrl} />
    </div>
  );
}

function CartCheckoutActions({checkoutUrl}: {checkoutUrl?: string | null}) {
  if (!checkoutUrl) return null;

  return (
    <div>
      <a href={checkoutUrl} target="_self">
        <p>Continue to Checkout &rarr;</p>
      </a>
      <br />
    </div>
  );
}

function CartDiscounts({
  discountCodes,
  discountsHeadingId,
  discountCodeInputId,
}: {
  discountCodes?: CartData['discountCodes'];
  discountsHeadingId: string;
  discountCodeInputId: string;
}) {
  const codes: string[] =
    discountCodes
      ?.filter((discount) => discount.applicable)
      ?.map(({code}) => code) || [];

  return (
    <section aria-label="Discounts">
      {/* Have existing discounts, display them with a remove option */}
      <dl hidden={!codes.length}>
        <div>
          <dt id={discountsHeadingId}>Discounts</dt>
          {codes.map((code) => (
            <RemoveDiscountForm
              key={code}
              code={code}
              discountsHeadingId={discountsHeadingId}
            />
          ))}
        </div>
      </dl>

      {/* Show an input to apply a discount */}
      <ApplyDiscountForm discountCodeInputId={discountCodeInputId} />
    </section>
  );
}

function ApplyDiscountForm({discountCodeInputId}: {discountCodeInputId: string}) {
  const {formProps, register} = useCartForm();
  const discountErrors = useCart((state) => state.errors.discountCodes);
  const errorMessages = [...discountErrors.values()].flatMap((group) =>
    group.userErrors.map((error) => error.message),
  );

  return (
    <form {...formProps()}>
      <div>
        <label htmlFor={discountCodeInputId} className="sr-only">
          Discount code
        </label>
        <input
          id={discountCodeInputId}
          type="text"
          {...register('discountCode', {defaultValue: ''})}
          placeholder="Discount code"
        />
        &nbsp;
        <button
          type="submit"
          {...register('discount-apply')}
          aria-label="Apply discount code"
        >
          Apply
        </button>
      </div>
      {errorMessages.map((message) => (
        <p key={message} role="alert">
          {message}
        </p>
      ))}
    </form>
  );
}

function RemoveDiscountForm({
  code,
  discountsHeadingId,
}: {
  code: string;
  discountsHeadingId: string;
}) {
  const {formProps, register} = useCartForm();
  return (
    <form {...formProps()}>
      <input type="hidden" {...register('discountCode', {value: code})} />
      <div
        className="cart-discount"
        role="group"
        aria-labelledby={discountsHeadingId}
      >
        <code>{code}</code>
        &nbsp;
        <button
          type="submit"
          {...register('discount-remove')}
          aria-label={`Remove discount ${code}`}
        >
          Remove
        </button>
      </div>
    </form>
  );
}

function CartGiftCard({
  giftCardCodes,
  giftCardHeadingId,
}: {
  giftCardCodes: AppliedGiftCard[] | undefined;
  giftCardHeadingId: string;
}) {
  // Display only in 2026.10: the cart form contract has no gift-card intent,
  // so the classic add/remove gift card forms are gone. Applied gift cards
  // still display here, and shoppers can apply gift cards at checkout.
  if (!giftCardCodes || giftCardCodes.length === 0) return null;

  return (
    <section aria-label="Gift cards">
      <dl>
        <dt id={giftCardHeadingId}>Applied Gift Card(s)</dt>
        {giftCardCodes.map((giftCard) => (
          <dd key={giftCard.id} className="cart-discount">
            <code>***{giftCard.lastCharacters}</code>
            &nbsp;
            <Money data={giftCard.amountUsed} />
          </dd>
        ))}
      </dl>
    </section>
  );
}
