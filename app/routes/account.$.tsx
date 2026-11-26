import {redirect} from 'react-router';
import type {Route} from './+types/account.$';
import {requireCustomerAccount} from '~/lib/customer-account';

// fallback wild card for all unauthenticated routes in account section
export async function loader({context, request}: Route.LoaderArgs) {
  const url = new URL(request.url);
  await requireCustomerAccount(context, url.pathname + url.search);

  return redirect('/account');
}
