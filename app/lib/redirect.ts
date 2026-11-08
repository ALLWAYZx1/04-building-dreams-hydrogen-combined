import {redirect} from 'react-router';

export function getLocalRedirect(redirectTo: string): string {
  // Only root-relative paths are allowed. Backslashes and control characters
  // can be interpreted as URL separators or stripped by browsers.
  if (
    !redirectTo.startsWith('/') ||
    redirectTo.startsWith('//') ||
    /[\\\u0000-\u0020\u007f]/.test(redirectTo)
  ) {
    return '/cart';
  }

  try {
    // A fixed base avoids trusting the request host or adding configuration.
    const url = new URL(redirectTo, 'https://storefront.invalid');
    // Dot-segment normalization can turn a local path into a network-path URL
    // when its pathname is returned as a Location (e.g. /a/..//example.com).
    if (url.pathname.startsWith('//')) return '/cart';
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return '/cart';
  }
}

export function redirectIfHandleIsLocalized(
  request: Request,
  ...localizedResources: Array<{
    handle: string;
    data: {handle: string} & unknown;
  }>
) {
  const url = new URL(request.url);
  let shouldRedirect = false;

  localizedResources.forEach(({handle, data}) => {
    if (handle !== data.handle) {
      url.pathname = url.pathname.replace(handle, data.handle);
      shouldRedirect = true;
    }
  });

  if (shouldRedirect) {
    throw redirect(url.toString());
  }
}
