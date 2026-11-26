import {Link, useLocation} from 'react-router';
import {type MouseEvent, useMemo} from 'react';
import {AddToCartButton} from './AddToCartButton';
import {useAside} from './Aside';
import {
  useProduct,
  useProductForm,
  type DaylightProduct,
} from '~/lib/product';
import {variantUrl} from '~/lib/variants';

export function ProductForm({
  product,
  quantity = 1,
  onQuantityChange,
}: {
  product: DaylightProduct;
  quantity?: number;
  onQuantityChange?: (quantity: number) => void;
}) {
  const {open} = useAside();
  const location = useLocation();
  const baseParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );
  const {selectedVariant} = useProduct();
  const {options, register} = useProductForm();
  // Buy Now rides Shopify's cart permalink route (/cart/<id>:<qty>), which
  // builds a cart from the selected variant and redirects straight to
  // checkout. The variant id arrives as a gid; the permalink wants the
  // numeric tail.
  const buyNowVariantId = selectedVariant?.id?.split('/').pop();
  return (
    <div className="product-form daylight-product-form">
      {options.map((option) => {
        if (option.values.length <= 1) return null;
        return (
          <fieldset className="product-options" key={option.name}>
            <legend>{option.name}</legend>
            <div className="product-options-grid">
              {option.values.map((value) => {
                const style = {
                  border: value.selected
                    ? '1px solid var(--wra-gold)'
                    : '1px solid var(--wra-border)',
                  opacity: value.available ? 1 : 0.4,
                };
                const href = variantUrl(
                  product,
                  value.selectedOptions,
                  value.handle,
                  baseParams,
                );
                if (value.handle !== product.handle) {
                  // Combined-listing value: it belongs to another product.
                  return (
                    <Link
                      className="product-options-item"
                      key={option.name + value.name}
                      prefetch="intent"
                      preventScrollReset
                      replace
                      to={href}
                      style={style}
                      aria-current={value.selected ? 'true' : undefined}
                    >
                      <ProductOptionSwatch
                        swatch={value.swatch}
                        name={value.name}
                      />
                    </Link>
                  );
                }
                if (!value.exists) {
                  return (
                    <button
                      type="button"
                      className="product-options-item"
                      key={option.name + value.name}
                      style={style}
                      disabled
                      aria-pressed={value.selected}
                    >
                      <ProductOptionSwatch
                        swatch={value.swatch}
                        name={value.name}
                      />
                    </button>
                  );
                }
                const registered = register('optionValue', {
                  optionName: option.name,
                  value: value.name,
                });
                // The link keeps no-JS navigation working; a plain primary
                // click is intercepted so the product store updates in
                // place and the provider's onSelect syncs the URL.
                const onSelect = (event: MouseEvent<HTMLAnchorElement>) => {
                  if (
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.altKey ||
                    event.ctrlKey ||
                    event.shiftKey
                  ) {
                    return;
                  }
                  event.preventDefault();
                  registered.onClick();
                };
                return (
                  <Link
                    className="product-options-item"
                    key={option.name + value.name}
                    prefetch="intent"
                    preventScrollReset
                    replace
                    to={href}
                    style={style}
                    aria-current={value.selected ? 'true' : undefined}
                    onClick={onSelect}
                  >
                    <ProductOptionSwatch
                      swatch={value.swatch}
                      name={value.name}
                    />
                  </Link>
                );
              })}
            </div>
          </fieldset>
        );
      })}
      {onQuantityChange ? (
        <div className="product-quantity">
          <span id="quantity-label">Quantity</span>
          <div>
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            >
              −
            </button>
            <output aria-live="polite" aria-labelledby="quantity-label">
              {quantity}
            </output>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= 10}
              onClick={() => onQuantityChange(Math.min(10, quantity + 1))}
            >
              +
            </button>
          </div>
        </div>
      ) : null}
      <AddToCartButton
        disabled={!selectedVariant || !selectedVariant.availableForSale}
        onClick={() => open('cart')}
        lines={
          selectedVariant
            ? [{merchandiseId: selectedVariant.id, quantity}]
            : []
        }
      >
        {selectedVariant?.availableForSale ? 'Add to bag' : 'Sold out'}
      </AddToCartButton>
      {selectedVariant?.availableForSale && buyNowVariantId ? (
        <a
          className="wra-buy-now"
          href={`/cart/${buyNowVariantId}:${quantity}`}
        >
          Buy Now
        </a>
      ) : null}
    </div>
  );
}

// The product query's swatch selection, structurally. (The full
// ProductOptionValueSwatch type expects the complete media image type;
// the query selects only the preview URL the swatch renders.)
type ProductSwatch = {
  color?: string | null;
  image?: {previewImage?: {url: string} | null} | null;
} | null;

function ProductOptionSwatch({
  swatch,
  name,
}: {
  swatch?: ProductSwatch | undefined;
  name: string;
}) {
  const image = swatch?.image?.previewImage?.url;
  if (!image) return name;
  return (
    <span aria-label={name} className="product-option-label-swatch">
      <img src={image} alt={name} />
    </span>
  );
}
