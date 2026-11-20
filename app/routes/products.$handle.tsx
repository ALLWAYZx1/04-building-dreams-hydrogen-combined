import {useEffect, useState} from 'react';
import {Link, redirect, useLoaderData, useLocation, useNavigate} from 'react-router';
import type {Route} from './+types/products.$handle';
import pageStyles from '~/styles/daylight-pages.css?url';
import conversionStyles from '~/styles/conversion.css?url';

export function links() {
  return [
    {rel: 'stylesheet', href: pageStyles},
    {rel: 'stylesheet', href: conversionStyles},
  ];
}
import {
  getSelectedProductOptions,
  gql,
  type StorefrontApi,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductForm} from '~/components/ProductForm';
import {AddToCartButton} from '~/components/AddToCartButton';
import {Money} from '~/components/Money';
import {ProductViewedTracker} from '~/components/AnalyticsTrackers';
import {ShopifyImage} from '~/components/ShopifyImage';
import {useAside} from '~/components/Aside';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {storefrontClientContext} from '~/lib/storefront';
import {ProductProvider, useProduct} from '~/lib/product';
import {variantUrl} from '~/lib/variants';

export const meta: Route.MetaFunction = ({loaderData: data}) => {
  const description =
    data?.product.seo?.description ||
    data?.product.description?.replace(/\s+/g, ' ').trim().slice(0, 160) ||
    '';
  return [
    {title: `${data?.product.title ?? 'Shop'} | We Rise Above`},
    {name: 'description', content: description},
    {
      rel: 'canonical',
      href: `/products/${data?.product.handle}`,
    },
  ];
};

export async function loader({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  if (!handle) throw new Response('Product not found', {status: 404});
  const storefrontClient = context.get(storefrontClientContext);
  const productResult = await storefrontClient.graphql(PRODUCT_QUERY, {
    variables: {handle, selectedOptions: getSelectedProductOptions({
      searchParams: new URL(request.url).searchParams,
    })},
  });
  const product = productResult.data?.product;
  if (!product?.id) throw new Response('Product not found', {status: 404});
  redirectIfHandleIsLocalized(request, {handle, data: product});
  // Related products power the "Complete the Look" rail at the bottom of
  // the page. Recommendations are a guidance nicety, never a page failure:
  // if the query errors, the page renders without the rail.
  const productRecommendations = await storefrontClient
    .graphql(RECOMMENDED_PRODUCTS_QUERY, {variables: {productId: product.id}})
    .then((result) => result.data?.productRecommendations ?? null)
    .catch(() => null);
  const recommended = (productRecommendations ?? [])
    .filter((item) => item.id !== product.id)
    .slice(0, 4);
  return {product, recommended};
}

export default function Product() {
  const {product, recommended} = useLoaderData<typeof loader>();
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <ProductProvider
      product={product}
      onSelect={(result) => {
        // Keep the URL as the shareable source of truth for the selection,
        // like the classic template's useSelectedOptionInUrlParam. When
        // the selection fully resolves, skip the default revalidation:
        // the provider already holds the resolved variant.
        const href = variantUrl(
          product,
          result.selectedOptions,
          result.selectedVariant?.product.handle,
          new URLSearchParams(location.search),
        );
        void navigate(href, {
          replace: true,
          preventScrollReset: true,
          ...(result.status === 'resolved'
            ? {defaultShouldRevalidate: false}
            : {}),
        });
      }}
    >
      <ProductPage product={product} recommended={recommended} />
    </ProductProvider>
  );
}

type RecommendedProduct = NonNullable<
  StorefrontApi.ResultOf<typeof RECOMMENDED_PRODUCTS_QUERY>['productRecommendations']
>[number];

function ProductPage({
  product,
  recommended,
}: {
  product: NonNullable<DaylightProductQuery['product']>;
  recommended: RecommendedProduct[];
}) {
  const {open, type: asideType} = useAside();
  const {selectedVariant} = useProduct();
  const images = product.images.nodes;
  const [activeImage, setActiveImage] = useState(
    images.findIndex((image) => image.id === selectedVariant?.image?.id),
  );
  useEffect(() => {
    const variantImageIndex = images.findIndex(
      (image) => image.id === selectedVariant?.image?.id,
    );
    if (variantImageIndex >= 0) setActiveImage(variantImageIndex);
  }, [images, selectedVariant?.image?.id]);
  const shownImage =
    images[activeImage >= 0 ? activeImage : 0] || selectedVariant?.image;
  const [quantity, setQuantity] = useState(1);
  return (
    <>
      <div className="product">
        <div className="product-gallery">
          <p className="eyebrow">We Rise Above · No Final Form</p>
          {shownImage ? (
            <ShopifyImage data={shownImage} sizes="(min-width: 45em) 50vw, 100vw" />
          ) : null}
          {images.length > 1 ? (
            <div className="product-thumbnails">
              {images.map((image, index) => (
                <button
                  type="button"
                  key={image.id}
                  className={
                    index === activeImage
                      ? 'product-thumb product-thumb-active'
                      : 'product-thumb'
                  }
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1}`}
                >
                  <ShopifyImage data={image} sizes="80px" />
                </button>
              ))}
            </div>
          ) : null}
          <p className="product-gallery-note">
            Faith in the details. Fire in the form.
          </p>
        </div>
        <div className="product-main">
          <p className="eyebrow">Streetwear armor</p>
          <h1>{product.title}</h1>
          <ProductPrice
            price={selectedVariant?.price}
            compareAtPrice={selectedVariant?.compareAtPrice}
          />
          <ProductForm
            product={product}
            quantity={quantity}
            onQuantityChange={setQuantity}
          />
          <br />
          <br />
          <p>
            <strong>Description</strong>
          </p>
          <br />
          <div dangerouslySetInnerHTML={{__html: product.descriptionHtml}} />
          <br />
          <section className="product-trust">
            <ul>
              <li>Printed to order</li>
              <li>Ships from the USA</li>
              <li>Secure Shopify checkout</li>
            </ul>
            <p>
              <a href="/policies/shipping-policy">Shipping policy</a>
              {' · '}
              <a href="/policies/refund-policy">Refund policy</a>
            </p>
          </section>
        </div>
        <ProductViewedTracker
          products={[
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price,
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity,
              sku: selectedVariant?.sku,
            },
          ]}
        />
      </div>
      {recommended.length > 0 ? (
        <section className="wra-related" aria-label="Complete the look">
          <h2>Complete the Look</h2>
          <div className="wra-related-grid">
            {recommended.map((item) => (
              <Link
                className="product-item"
                key={item.id}
                prefetch="intent"
                to={`/products/${item.handle}`}
              >
                {item.featuredImage ? (
                  <ShopifyImage
                    alt={item.featuredImage.altText || item.title}
                    aspectRatio="4/5"
                    data={item.featuredImage}
                    sizes="(min-width: 700px) 25vw, 50vw"
                  />
                ) : null}
                <h4>{item.title}</h4>
                <small>
                  <Money data={item.priceRange.minVariantPrice} />
                </small>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      {selectedVariant && asideType === 'closed' ? (
        <div className="wra-sticky-buy">
          <div className="wra-sticky-buy-info">
            <span className="wra-sticky-buy-title">{product.title}</span>
            <span className="wra-sticky-buy-variant">
              {selectedVariant.title} · <Money data={selectedVariant.price} />
            </span>
          </div>
          <AddToCartButton
            disabled={!selectedVariant.availableForSale}
            onClick={() => open('cart')}
            lines={[
              {
                merchandiseId: selectedVariant.id,
                quantity,
              },
            ]}
          >
            {selectedVariant.availableForSale ? 'Add to bag' : 'Sold out'}
          </AddToCartButton>
        </div>
      ) : null}
    </>
  );
}

const PRODUCT_QUERY = gql(`
  fragment DaylightProductVariant on ProductVariant {
    availableForSale
    compareAtPrice { amount currencyCode }
    id
    image { id url altText width height }
    price { amount currencyCode }
    product { title handle }
    selectedOptions { name value }
    sku
    title
    unitPrice { amount currencyCode }
  }
  query DaylightProduct($country: CountryCode, $handle: String!, $language: LanguageCode, $selectedOptions: [SelectedOptionInput!]!)
    @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id title vendor handle descriptionHtml description
      encodedVariantExistence
      encodedVariantAvailability
      images(first: 10) { nodes { id url altText width height } }
      options { name optionValues { name firstSelectableVariant { ...DaylightProductVariant } swatch { color image { previewImage { url } } } } }
      selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) { ...DaylightProductVariant }
      adjacentVariants(selectedOptions: $selectedOptions) { ...DaylightProductVariant }
      seo { description title }
    }
  }
`);

export type DaylightProductQuery = StorefrontApi.ResultOf<typeof PRODUCT_QUERY>;

export type DaylightProductVariantFragment = NonNullable<
  NonNullable<DaylightProductQuery['product']>['selectedOrFirstAvailableVariant']
>;

const RECOMMENDED_PRODUCTS_QUERY = gql(`
  query ProductRecommendations(
    $country: CountryCode
    $language: LanguageCode
    $productId: ID!
  ) @inContext(country: $country, language: $language) {
    productRecommendations(productId: $productId, intent: RELATED) {
      id
      title
      handle
      featuredImage {
        id
        url
        altText
        width
        height
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
    }
  }
`);
