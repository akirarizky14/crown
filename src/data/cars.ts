export interface Car {
  slug: string
  name: string
  category: string
  year: number
  price?: number
  rating?: number
  fuel: string
  transmission: string
  seats: number
  topSpeed: number
  image: string
  /** false while the unit is rented out or in maintenance (from the CRM fleet). */
  available?: boolean
}

export const CATEGORIES = ['Semua', 'City Car', 'Wedding', 'Corporate', 'Electric Car']
