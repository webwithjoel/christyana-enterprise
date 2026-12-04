import { business } from '../data/business'
import { cartSubtotal, deliveryFee, formatNaira, grandTotal, lineTotal } from './pricing'

export function openWhatsApp(message) {
  const url = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

export function buildCartMessage({ lines, delivery, name, city, notes, discreet }) {
  const itemLines = lines.map((line, index) => {
    const selections = line.selections || {}
    const options = [
      selections.variant,
      selections.colour,
      selections.scent,
      selections.size,
      selections.note,
      ...(selections.addOns || []).map((item) => item.label),
    ].filter(Boolean).join(', ')
    return `${index + 1}. ${line.product.title}${options ? ` (${options})` : ''} × ${line.quantity}: ${formatNaira(lineTotal(line))}`
  })
  const feeLabel = delivery === 'other-states'
    ? '(fee to be confirmed)'
    : formatNaira(deliveryFee(delivery))
  const deliveryLabel = delivery === 'pickup'
    ? 'Pick up in Osogbo'
    : delivery === 'within-osogbo'
      ? 'Delivery within Osogbo'
      : 'Delivery to other states'

  return [
    "Hello Christyanah Enterprise, I'd like to order:",
    '',
    ...itemLines,
    '',
    `Subtotal: ${formatNaira(cartSubtotal(lines))}`,
    `Delivery: ${deliveryLabel} ${feeLabel}`,
    `Estimated total: ${formatNaira(grandTotal(lines, delivery))}`,
    `Discreet packaging: ${discreet ? 'Yes' : 'No'}`,
    '',
    `Name: ${name}`,
    `City / State: ${city}`,
    `Notes: ${notes || 'None'}`,
  ].join('\n')
}
