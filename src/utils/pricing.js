export function formatNaira(value) {
  return `₦${Number(value || 0).toLocaleString('en-NG')}`
}

export function unitPrice(product, selections = {}) {
  if (!product) return 0
  if (selections.variant) {
    const variant = product.variants?.find((item) => item.label === selections.variant)
    if (variant) return variant.price
  }
  return product.price
}

export function lineTotal(line) {
  if (!line?.product) return 0
  const quantity = Math.max(1, Number(line.quantity) || 1)
  const base = unitPrice(line.product, line.selections)
  const addOns = line.selections?.addOns?.reduce((sum, addOn) => sum + Number(addOn.price || 0), 0) || 0
  return (base + addOns) * quantity
}

export function cartSubtotal(lines = []) {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0)
}

export function deliveryFee(option) {
  if (option === 'within-osogbo') return 1500
  return 0
}

export function grandTotal(lines = [], deliveryOption = 'pickup') {
  return cartSubtotal(lines) + deliveryFee(deliveryOption)
}
