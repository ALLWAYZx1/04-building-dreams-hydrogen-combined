import {useLoaderData, Link} from 'react-router';
import type {Route} from './+types/collections._index';
import {gql, type StorefrontApi} from '@shopify/hydrogen';
import {getPaginationVariables} from '~/lib/pagination';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {ShopifyImage} from '~/components/ShopifyImage';
import {storefrontClientContext} from '~/lib/storefront';

export const meta: Route.MetaFunction = () => {
  return [
    {title: 'Collections | We Rise Above'},
    {
      name: 'description',
      content:
        'Browse We Rise Above by collection — hoodies, tees, crewnecks, headwear, bags and more. Choose your armor.',
    },
  ];
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context, request}: Route.LoaderArgs) {
  const storefrontClient = context.get(storefrontClientContext);
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 24,
  });

  const [result] = await Promise.all([
    storefrontClient.graphql(COLLECTIONS_QUERY, {
      variables: paginationVariables,
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  return {collections: result.data?.collections};
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}

export default function Collections() {
  const {collections} = useLoaderData<typeof loader>();

  if (!collections) return null;

  return (
    <div className="collections">
      <h1>Collections</h1>
      <PaginatedResourceSection<CollectionFragment>
        connection={collections}
        resourcesClassName="collections-grid"
      >
        {({node: collection, index}) => (
          <CollectionItem
            key={collection.id}
            collection={collection}
            index={index}
          />
        )}
      </PaginatedResourceSection>
    </div>
  );
}

function CollectionItem({
  collection,
  index,
}: {
  collection: CollectionFragment;
  index: number;
}) {
  if (collection.handle === 'frontpage') return null;

  // Most collections have no dedicated collection image set in admin, which
  // used to leave the tile as an empty placeholder box. Fall back to the
  // first product's photo so every tile navigates with real imagery.
  const tileImage =
    collection.image ??
    collection.products?.nodes?.[0]?.featuredImage ??
    null;

  return (
    <Link
      className="collection-item"
      key={collection.id}
      to={`/collections/${collection.handle}`}
      prefetch="intent"
    >
      {tileImage ? (
        <ShopifyImage
          alt={tileImage.altText || collection.title}
          aspectRatio="4/5"
          data={tileImage}
          loading={index < 3 ? 'eager' : undefined}
          sizes="(min-width: 45em) 400px, 100vw"
        />
      ) : (
        <span className="collection-item-placeholder" aria-hidden="true">
          {collection.title}
        </span>
      )}
      <h2>{collection.title}</h2>
    </Link>
  );
}

const COLLECTIONS_QUERY = gql(`
  query StoreCollections(
    $country: CountryCode
    $endCursor: String
    $first: Int
    $language: LanguageCode
    $last: Int
    $startCursor: String
  ) @inContext(country: $country, language: $language) {
    collections(
      first: $first
      last: $last
      before: $startCursor
      after: $endCursor
    ) {
      nodes {
        id
        title
        handle
        image {
          id
          url
          altText
          width
          height
        }
        products(first: 1) {
          nodes {
            featuredImage {
              id
              url
              altText
              width
              height
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`);

export type CollectionFragment =
  StorefrontApi.ResultOf<typeof COLLECTIONS_QUERY>['collections']['nodes'][number];
