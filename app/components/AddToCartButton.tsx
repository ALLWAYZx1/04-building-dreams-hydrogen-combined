import {useCartForm} from '~/lib/cart';

export type AddToCartLine = {
  merchandiseId: string;
  quantity?: number;
  sellingPlanId?: string;
  attributes?: Array<{key: string; value: string}>;
};

/**
 * Add-to-cart form built on the 2026.10 cart form contract (the `add`
 * intent). Submits the first line in `lines` — every call site in this
 * template adds a single variant. Cart analytics are automatic in 2026.10
 * (useCartAnalytics in the root), so the classic hidden `analytics` input
 * is gone.
 */
export function AddToCartButton({
  children,
  disabled,
  lines,
  onClick,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  lines: AddToCartLine[];
  onClick?: () => void;
}) {
  const {formProps, register} = useCartForm();
  const line = lines[0];

  if (!line) {
    return (
      <button type="button" disabled={disabled ?? true} onClick={onClick}>
        {children}
      </button>
    );
  }

  return (
    <form {...formProps()}>
      <input
        type="hidden"
        {...register('merchandiseId', {value: line.merchandiseId})}
      />
      <input
        type="hidden"
        {...register('quantity', {value: line.quantity ?? 1})}
      />
      {line.sellingPlanId ? (
        <input
          type="hidden"
          {...register('sellingPlanId', {value: line.sellingPlanId})}
        />
      ) : null}
      {line.attributes?.map((attribute) => (
        <input
          key={attribute.key}
          type="hidden"
          {...register('attributeValue', {
            key: attribute.key,
            value: attribute.value,
          })}
        />
      ))}
      <button
        type="submit"
        {...register('add')}
        onClick={onClick}
        disabled={disabled}
      >
        {children}
      </button>
    </form>
  );
}
