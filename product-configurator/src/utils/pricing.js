export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getInitialSelections(product) {
  const selections = {}
  const categories = Object.keys(product?.options ?? {})
  for (const category of categories) {
    const first = product.options?.[category]?.[0]
    selections[category] = first?.id ?? null
  }
  return selections
}

export function buildSelectedOptions(product, selections) {
  const selected = {}
  const categories = Object.keys(product?.options ?? {})
  for (const category of categories) {
    const optionId = selections?.[category]
    const option = (product.options?.[category] ?? []).find((o) => o.id === optionId) ?? null
    selected[category] = option
  }
  return selected
}

export function calcOptionsTotal(selectedOptionsByCategory) {
  return Object.values(selectedOptionsByCategory ?? {}).reduce(
    (sum, opt) => sum + (opt?.price ?? 0),
    0,
  )
}

