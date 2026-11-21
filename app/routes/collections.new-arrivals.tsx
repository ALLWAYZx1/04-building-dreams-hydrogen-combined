import {useLoaderData} from 'react-router';
import type {Route} from './+types/collections.new-arrivals';
import {gql, type StorefrontApi} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {ProductItem} from '~/components/ProductItem';
import {CollectionViewedTracker} from '~/components/AnalyticsTrackers';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {getPaginationVariables} from '~/lib/pagination';
import {storefrontClientContext} from '~/lib/storefront';

const NEW_ARRIVALS_HANDLE = 'new-arrivals';

export const meta: Route.MetaFunction = ({loaderData: data}) => [
  {title: 'New Arrivals | We Rise Above'},
  {
    name: 'description',
    content:
      data?.collection.description ||
      'Fresh additions to We Rise Above. Discover the latest pieces and choose your armor.',
  },
];

export async function loader({context, request}: Route.LoaderArgs) {
  const paginationVariables = getPaginationVariables(request, {pageBy: 8});
  const storefrontClient = context.get(storefrontClientContext);
  const {data} = await storefrontClient.graphql(NEW_ARRIVALS_QUERY, {
    variables: {
      handle: NEW_ARRIVALS_HANDLE,
      ...paginationVariables,
    },
  });
  const collection = data?.collection;

  if (!collection) {
    throw new Response('New Arrivals collection not found', {status: 404});
  }

  redirectIfHandleIsLocalized(request, {
    handle: NEW_ARRIVALS_HANDLE,
    data: collection,
  });

  return {collection};
}

export default function NewArrivals() {
  const {collection} = useLoaderData<typeof loader>();

  return (
    <div className="collection">
      <p className="eyebrow">We Rise Above · Just landed</p>
      <h1>New Arrivals</h1>
      <p className="collection-intro">
        Fresh additions. Same code. No final form.
      </p>
      {collection.description ? (
        <p className="collection-description">{collection.description}</p>
      ) : null}
      <PaginatedResourceSection<NewArrivalsItemFragment>
        connection={collection.products}
        resourcesClassName="products-grid"
      >
        {({node: product, index}) => (
          <ProductItem
            key={product.id}
            product={product}
            loading={index < 8 ? 'eager' : undefined}
          />
        )}
      </PaginatedResourceSection>
      <CollectionViewedTracker
        collection={{id: collection.id, handle: collection.handle}}
      />
    </div>
  );
}

const NEW_ARRIVALS_QUERY = gql(`
  query NewArrivals(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      products(
        first: $first
        last: $last
        before: $startCursor
        after: $endCursor
      ) {
        nodes {
          id
          handle
          title
          featuredImage {
            id
            altText
            url
            width
            height
          }
          images(first: 12) {
            nodes {
              id
              altText
              url
              width
              height
            }
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
      }
    }
  }
`);

export type NewArrivalsItemFragment = NonNullable<
  StorefrontApi.ResultOf<typeof NEW_ARRIVALS_QUERY>['collection']
>['products']['nodes'][number];
