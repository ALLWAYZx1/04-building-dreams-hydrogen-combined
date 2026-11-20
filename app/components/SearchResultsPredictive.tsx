import {Link} from 'react-router';
import {
  getPredictiveSearchItemUrl,
  type PredictiveSearchArticleItem,
  type PredictiveSearchCollectionItem,
  type PredictiveSearchDataFromHandlers,
  type PredictiveSearchPageItem,
  type PredictiveSearchProductItem,
  type PredictiveSearchQueryItem,
} from '@shopify/hydrogen';
import {
  usePredictiveSearch,
  usePredictiveSearchActions,
} from '@shopify/hydrogen/react';
import React, {useRef, useEffect} from 'react';
import {Money} from '~/components/Money';
import {ShopifyImage} from '~/components/ShopifyImage';
import type {predictiveSearchHandlers} from '~/lib/predictive-search-handlers';
import {routeTemplates} from '~/lib/route-templates';
import {useAside} from './Aside';

type SearchData = PredictiveSearchDataFromHandlers<
  typeof predictiveSearchHandlers
>;
type PredictiveSearchItems = SearchData['items'];

type SearchResultsPredictiveArgs = {
  term: React.MutableRefObject<string>;
  total: number;
  inputRef: React.MutableRefObject<HTMLInputElement | null>;
  items: PredictiveSearchItems;
  state: 'idle' | 'loading' | 'submitting';
  closeSearch: () => void;
};

type PartialPredictiveSearchResult<
  ItemType extends keyof PredictiveSearchItems,
  ExtraProps extends keyof SearchResultsPredictiveArgs = 'term' | 'closeSearch',
> = Pick<PredictiveSearchItems, ItemType> &
  Pick<SearchResultsPredictiveArgs, ExtraProps>;

type SearchResultsPredictiveProps = {
  children: (args: SearchResultsPredictiveArgs) => React.ReactNode;
};

/**
 * Component that renders predictive search results from the 2026.10
 * predictive search store (fed by the /api/predictive-search handlers).
 */
export function SearchResultsPredictive({
  children,
}: SearchResultsPredictiveProps) {
  const aside = useAside();
  const actions = usePredictiveSearchActions();
  const {status, result} = usePredictiveSearch<SearchData>();
  const term = useRef<string>('');
  term.current = result.term;
  const inputRef = useRef<HTMLInputElement | null>(null);

  // capture the search input element as a ref
  useEffect(() => {
    if (!inputRef.current) {
      inputRef.current = document.querySelector('input[type="search"]');
    }
  }, []);

  /*
   * Utility that resets the search input
   */
  function resetInput() {
    if (inputRef.current) {
      inputRef.current.blur();
      inputRef.current.value = '';
    }
  }

  /**
   * Utility that resets the search input and closes the search aside
   */
  function closeSearch() {
    resetInput();
    actions.clear();
    aside.close();
  }

  return children({
    items: result.items,
    closeSearch,
    inputRef,
    state: status === 'loading' ? 'loading' : 'idle',
    term,
    total: result.total,
  });
}

SearchResultsPredictive.Articles = SearchResultsPredictiveArticles;
SearchResultsPredictive.Collections = SearchResultsPredictiveCollections;
SearchResultsPredictive.Pages = SearchResultsPredictivePages;
SearchResultsPredictive.Products = SearchResultsPredictiveProducts;
SearchResultsPredictive.Queries = SearchResultsPredictiveQueries;
SearchResultsPredictive.Empty = SearchResultsPredictiveEmpty;

function SearchResultsPredictiveArticles({
  term,
  articles,
  closeSearch,
}: PartialPredictiveSearchResult<'articles'>) {
  if (!articles.length) return null;

  return (
    <div className="predictive-search-result" key="articles">
      <h5>Articles</h5>
      <ul>
        {articles.map((article: PredictiveSearchArticleItem) => {
          const articleUrl = getPredictiveSearchItemUrl(article, {
            routes: routeTemplates,
            term: term.current ?? '',
          });

          return (
            <li className="predictive-search-result-item" key={article.id}>
              <Link onClick={closeSearch} to={articleUrl}>
                {article.image?.url && (
                  <ShopifyImage
                    alt={article.image.altText ?? ''}
                    data={article.image}
                    width={50}
                    height={50}
                  />
                )}
                <div>
                  <span>{article.title}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SearchResultsPredictiveCollections({
  term,
  collections,
  closeSearch,
}: PartialPredictiveSearchResult<'collections'>) {
  if (!collections.length) return null;

  return (
    <div className="predictive-search-result" key="collections">
      <h5>Collections</h5>
      <ul>
        {collections.map((collection: PredictiveSearchCollectionItem) => {
          const collectionUrl = getPredictiveSearchItemUrl(collection, {
            routes: routeTemplates,
            term: term.current,
          });

          return (
            <li className="predictive-search-result-item" key={collection.id}>
              <Link onClick={closeSearch} to={collectionUrl}>
                {collection.image?.url && (
                  <ShopifyImage
                    alt={collection.image.altText ?? ''}
                    data={collection.image}
                    width={50}
                    height={50}
                  />
                )}
                <div>
                  <span>{collection.title}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SearchResultsPredictivePages({
  term,
  pages,
  closeSearch,
}: PartialPredictiveSearchResult<'pages'>) {
  if (!pages.length) return null;

  return (
    <div className="predictive-search-result" key="pages">
      <h5>Pages</h5>
      <ul>
        {pages.map((page: PredictiveSearchPageItem) => {
          const pageUrl = getPredictiveSearchItemUrl(page, {
            routes: routeTemplates,
            term: term.current,
          });

          return (
            <li className="predictive-search-result-item" key={page.id}>
              <Link onClick={closeSearch} to={pageUrl}>
                <div>
                  <span>{page.title}</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SearchResultsPredictiveProducts({
  term,
  products,
  closeSearch,
}: PartialPredictiveSearchResult<'products'>) {
  if (!products.length) return null;

  return (
    <div className="predictive-search-result" key="products">
      <h5>Products</h5>
      <ul>
        {products.map((product: PredictiveSearchProductItem) => {
          const productUrl = getPredictiveSearchItemUrl(product, {
            routes: routeTemplates,
            term: term.current,
          });

          const price = product?.selectedOrFirstAvailableVariant?.price;
          const image = product?.selectedOrFirstAvailableVariant?.image;
          return (
            <li className="predictive-search-result-item" key={product.id}>
              <Link to={productUrl} onClick={closeSearch}>
                {image && (
                  <ShopifyImage
                    alt={image.altText ?? ''}
                    data={image}
                    width={50}
                    height={50}
                  />
                )}
                <div>
                  <p>{product.title}</p>
                  <small>{price && <Money data={price} />}</small>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SearchResultsPredictiveQueries({
  queries,
  queriesDatalistId,
}: PartialPredictiveSearchResult<'queries', never> & {
  queriesDatalistId: string;
}) {
  if (!queries.length) return null;

  return (
    <datalist id={queriesDatalistId}>
      {queries.map((suggestion: PredictiveSearchQueryItem) => {
        if (!suggestion) return null;

        return <option key={suggestion.text} value={suggestion.text} />;
      })}
    </datalist>
  );
}

function SearchResultsPredictiveEmpty({
  term,
}: {
  term: React.MutableRefObject<string>;
}) {
  if (!term.current) {
    return null;
  }

  return (
    <p>
      No results found for <q>{term.current}</q>
    </p>
  );
}
