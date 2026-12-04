import assert from 'node:assert/strict'
import { cartSubtotal, deliveryFee, grandTotal, lineTotal, unitPrice, formatNaira } from './pricing.js'

const netPant = { id: 'net-pant', price: 1500 }
const giftSet = { id: 'gift-set', price: 15000 }
const bodySpray = { id: 'body-spray', price: 3500, variants: [{ label: 'Fresh', price: 3500 }, { label: 'Orange', price: 4000 }, { label: 'Gold', price: 4500 }, { label: 'Black', price: 5000 }] }
const nightGown = { id: 'night-gown', price: 2500 }

const twoPants = [{ product: netPant, quantity: 2, selections: {} }]
assert.equal(unitPrice(netPant, {}) * 2, 3000)
assert.equal(cartSubtotal(twoPants), 3000)

const giftLine = [{ product: giftSet, quantity: 1, selections: { addOns: [{ label: 'Gift wrap', price: 1000 }] } }]
assert.equal(lineTotal(giftLine[0]), 16000)

const mixedLines = [
  { product: bodySpray, quantity: 1, selections: { variant: 'Black' } },
  { product: nightGown, quantity: 2, selections: {} },
]
assert.equal(cartSubtotal(mixedLines), 10000)
assert.equal(grandTotal(mixedLines, 'within-osogbo'), 11500)
assert.equal(deliveryFee('other-states'), 0)
assert.equal(formatNaira(3000), '₦3,000')

console.log('Pricing worked examples passed')
