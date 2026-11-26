import * as React from 'react';
import {Link, useNavigation, useSearchParams} from 'react-router';

export type PaginatedConnection<NodesType> = {
  nodes: NodesType[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
};

/**
 * <PaginatedResourceSection> encapsulates the previous and next pagination
 * behaviors throughout your application.
 *
 * 2026.10 port: Hydrogen's <Pagination> component was removed. This keeps
 * the same render-prop contract, but the previous/next links are plain
 * navigations carrying the `cursor`/`direction` search params that the
 * loaders already read via getPaginationVariables() — each page of results
 * is server-rendered instead of accumulated client-side.
 */
export function PaginatedResourceSection<NodesType>({
  connection,
  children,
  ariaLabel,
  resourcesClassName,
}: {
  connection: PaginatedConnection<NodesType>;
  children: (props: {node: NodesType; index: number}) => React.ReactNode;
  ariaLabel?: string;
  resourcesClassName?: string;
}) {
  const [searchParams] = useSearchParams();
  const navigation = useNavigation();
  const isLoading = navigation.state !== 'idle';
  const {pageInfo} = connection;

  const previousParams = new URLSearchParams(searchParams);
  previousParams.set('direction', 'previous');
  if (pageInfo.startCursor) previousParams.set('cursor', pageInfo.startCursor);

  const nextParams = new URLSearchParams(searchParams);
  nextParams.set('direction', 'next');
  if (pageInfo.endCursor) nextParams.set('cursor', pageInfo.endCursor);

  function PreviousLink({children: linkChildren}: {children: React.ReactNode}) {
    if (!pageInfo.hasPreviousPage) return null;
    return <Link to={`?${previousParams.toString()}`}>{linkChildren}</Link>;
  }

  function NextLink({children: linkChildren}: {children: React.ReactNode}) {
    if (!pageInfo.hasNextPage) return null;
    return <Link to={`?${nextParams.toString()}`}>{linkChildren}</Link>;
  }

  const resourcesMarkup = connection.nodes.map((node, index) =>
    children({node, index}),
  );

  return (
    <div>
      <PreviousLink>
        {isLoading ? (
          'Loading...'
        ) : (
          <span>
            <span aria-hidden="true">↑</span> Load previous
          </span>
        )}
      </PreviousLink>
      {resourcesClassName ? (
        <div
          aria-label={ariaLabel}
          className={resourcesClassName}
          role={ariaLabel ? 'region' : undefined}
        >
          {resourcesMarkup}
        </div>
      ) : (
        resourcesMarkup
      )}
      <NextLink>
        {isLoading ? (
          'Loading...'
        ) : (
          <span>
            Load more <span aria-hidden="true">↓</span>
          </span>
        )}
      </NextLink>
    </div>
  );
}
