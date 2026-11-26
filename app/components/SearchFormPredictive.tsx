import {useNavigate, type FormProps} from 'react-router';
import React, {useRef, useEffect} from 'react';
import {
  usePredictiveSearchActions,
  usePredictiveSearchForm,
} from '@shopify/hydrogen/react';
import {useAside} from './Aside';

type SearchFormPredictiveChildren = (args: {
  fetchResults: (event: React.ChangeEvent<HTMLInputElement>) => void;
  goToSearch: () => void;
  inputRef: React.MutableRefObject<HTMLInputElement | null>;
}) => React.ReactNode;

type SearchFormPredictiveProps = Omit<FormProps, 'children'> & {
  children: SearchFormPredictiveChildren | null;
};

export const SEARCH_ENDPOINT = '/search';

/**
 *  Search form component backed by the 2026.10 predictive search store.
 *  Keystrokes go to the store (which debounces and queries
 *  /api/predictive-search); the form itself is a native GET form to
 *  /search, so search still works with JavaScript disabled. Must render
 *  inside <PredictiveSearchProvider> (see PageLayout's SearchAside).
 **/
export function SearchFormPredictive({
  children,
  className = 'predictive-search-form',
}: SearchFormPredictiveProps) {
  const {formProps} = usePredictiveSearchForm();
  const actions = usePredictiveSearchActions();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();
  const aside = useAside();

  /** Navigate to the search page with the current input value */
  function goToSearch() {
    const term = inputRef?.current?.value;
    void navigate(SEARCH_ENDPOINT + (term ? `?q=${term}` : ''));
    aside.close();
  }

  /** Fetch search results based on the input value */
  function fetchResults(event: React.ChangeEvent<HTMLInputElement>) {
    void actions.search(event.target.value || '');
  }

  // ensure the passed input has a type of search, because SearchResults
  // will select the element based on the input
  useEffect(() => {
    inputRef?.current?.setAttribute('type', 'search');
  }, []);

  if (typeof children !== 'function') {
    return null;
  }

  return (
    <form {...formProps()} className={className}>
      {children({inputRef, fetchResults, goToSearch})}
    </form>
  );
}
