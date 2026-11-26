import {shopifyImageUrl, srcSetFor} from '~/lib/image';

export type ShopifyImageData = {
  url: string;
  altText?: string | null;
  width?: number | null;
  height?: number | null;
};

/**
 * Local replacement for the removed Hydrogen <Image> component. Renders a
 * plain <img> with CDN sizing params applied to the source URL.
 */
export function ShopifyImage({
  data,
  alt,
  width,
  height,
  aspectRatio,
  crop,
  sizes,
  loading = 'lazy',
  className,
}: {
  data: ShopifyImageData;
  alt?: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  crop?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  sizes?: string;
  loading?: 'lazy' | 'eager';
  className?: string;
}) {
  if (!data?.url) return null;
  const resolvedWidth = width ?? data.width ?? undefined;
  const resolvedHeight = height ?? data.height ?? undefined;
  const sizing = {
    width: resolvedWidth,
    height: aspectRatio ? undefined : resolvedHeight,
    crop,
  };

  return (
    <img
      src={shopifyImageUrl(data.url, sizing)}
      srcSet={resolvedWidth ? srcSetFor(data.url, sizing) : undefined}
      sizes={sizes}
      width={resolvedWidth}
      height={aspectRatio ? undefined : resolvedHeight}
      style={aspectRatio ? {aspectRatio} : undefined}
      alt={alt ?? data.altText ?? ''}
      loading={loading}
      className={className}
    />
  );
}
