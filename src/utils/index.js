export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

export function truncateText(text, length) {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}