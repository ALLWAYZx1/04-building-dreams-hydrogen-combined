import {formatMoney, type MoneyV2} from '@shopify/hydrogen';

/**
 * Local replacement for the removed Hydrogen <Money> component. Formats a
 * server-provided MoneyV2 value with Hydrogen's formatMoney().
 */
export function Money({data}: {data: MoneyV2}) {
  if (!data?.amount || !data?.currencyCode) return null;
  return <span>{formatMoney(data, {locale: 'en-US'}).toString()}</span>;
}
