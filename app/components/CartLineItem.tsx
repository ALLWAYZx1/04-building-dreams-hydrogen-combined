import type {CartLayout, LineItemChildrenMap} from '~/components/CartMain';
import {useVariantUrl} from '~/lib/variants';
import {Link} from 'react-router';
import {ProductPrice} from './ProductPrice';
import {ShopifyImage} from './ShopifyImage';
import {useAside} from './Aside';
import {useCart, useCartForm, type CartData} from '~/lib/cart';

export type CartLine = CartData['lines']['nodes'][number];

/**
 * A single line item in the cart. It displays the product image, title, price.
 * It also provides controls to update the quantity or remove the line item.
 * If the line is a parent line that has child components (like warranties or gift wrapping), they are
 * rendered nested below the parent line.
 */
export function CartLineItem({
  layout,
  line,
  childrenMap,
}: {
  layout: CartLayout;
  line: CartLine;
  childrenMap: LineItemChildrenMap;
}) {
  const {id, merchandise} = line;
  const product = merchandise?.product;
  const title = merchandise?.title ?? product?.title ?? 'Product';
  const image = merchandise?.image;
  const selectedOptions = merchandise?.selectedOptions ?? [];
  const lineItemUrl = useVariantUrl(product?.handle ?? '', selectedOptions);
  const {close} = useAside();
  const lineItemChildren = childrenMap[id];
  const childrenLabelId = `cart-line-children-${id}`;

  if (!product) return null;

  return (
    <li key={id} className="cart-line">
      <div className="cart-line-inner">
        {image && (
          <ShopifyImage
            alt={title}
            aspectRatio="1/1"
            data={image}
            height={100}
            loading="lazy"
            width={100}
          />
        )}

        <div>
          <Link
            prefetch="intent"
            to={lineItemUrl}
            onClick={() => {
              if (layout === 'aside') {
                close();
              }
            }}
          >
            <p>
              <strong>{product.title}</strong>
            </p>
          </Link>
          <ProductPrice price={line?.cost?.totalAmount} />
          <ul>
            {selectedOptions.map((option) => (
              <li key={option.name}>
                <small>
                  {option.name}: {option.value}
                </small>
              </li>
            ))}
          </ul>
          <CartLineQuantity line={line} />
        </div>
      </div>

      {lineItemChildren ? (
        <div>
          <p id={childrenLabelId} className="sr-only">
            Line items with {product.title}
          </p>
          <ul aria-labelledby={childrenLabelId} className="cart-line-children">
            {lineItemChildren.map((childLine) => (
              <CartLineItem
                childrenMap={childrenMap}
                key={childLine.id}
                line={childLine}
                layout={layout}
              />
            ))}
          </ul>
        </div>
      ) : null}
    </li>
  );
}

/**
 * Provides the controls to update the quantity of a line item in the cart.
 * One form per line, per the 2026.10 cart form contract: a hidden `set`
 * submit, the line id, an interactive quantity input, and increase /
 * decrease / remove submit controls. Controls stay interactive while a
 * mutation is pending (the store supersedes in-flight requests); only a
 * brand-new optimistic line (id prefixed `optimistic-`) disables them.
 * Pending lines render at reduced opacity instead of a spinner.
 */
function CartLineQuantity({line}: {line: CartLine}) {
  const {formProps, register} = useCartForm();
  const pendingLines = useCart((state) => state.pending.lines);
  if (!line || typeof line?.quantity === 'undefined') return null;
  const {id: lineId, quantity} = line;
  const isOptimistic = lineId.startsWith('optimistic-');
  const isPending = pendingLines.has(lineId);

  return (
    <div className="cart-line-quantity">
      <form {...formProps()} style={isPending ? {opacity: 0.5} : undefined}>
        <small>Quantity: &nbsp;</small>
        <button {...register('set')} />
        <input type="hidden" {...register('lineId', {value: lineId})} />
        <button
          type="submit"
          {...register('decrease')}
          aria-label="Decrease quantity"
          disabled={quantity <= 1 || isOptimistic}
        >
          <span>&#8722; </span>
        </button>
        &nbsp;
        <input
          {...register('quantity', {value: quantity, interactive: true})}
          aria-label="Quantity"
          disabled={isOptimistic}
        />
        &nbsp;
        <button
          type="submit"
          {...register('increase')}
          aria-label="Increase quantity"
          disabled={isOptimistic}
        >
          <span>&#43;</span>
        </button>
        &nbsp;
        <button type="submit" {...register('remove')} disabled={isOptimistic}>
          Remove
        </button>
      </form>
    </div>
  );
}
