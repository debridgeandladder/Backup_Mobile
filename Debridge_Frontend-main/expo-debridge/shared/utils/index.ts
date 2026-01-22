export * from '../libs/cloudinary'
export * from './extractAxiosError'
export * from './extractZodError'
export * from './generalFormatters'
export * from './goBackOrGoHome'
export * from './handleFormSubmit'
export * from './isInDev'
export * from './phone-utils'

/**
 * Format price with compact notation (K for thousands, M for millions)
 * Examples: 500 -> "₦500", 15000 -> "₦15K", 5000000 -> "₦5M"
 */
export const formatPriceCompact = (price: number): string => {
  if (price >= 1000000) {
    const millions = (price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1);
    return `₦${millions}M`;
  }

  if (price >= 1000) {
    const thousands = (price / 1000).toFixed(price % 1000 === 0 ? 0 : 1);
    return `₦${thousands}K`;
  }

  return `₦${price}`;
};

/**
 * Format price range with compact notation
 * Examples: {lowest: 500, highest: 15000} -> "₦500 - ₦15K"
 */
export const formatPriceRangeCompact = (lowest: number, highest: number): string => {
  return `${formatPriceCompact(lowest)} - ${formatPriceCompact(highest)}`;
};
