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

/** The "show everything" filter; not a real category. */
export const ALL_CATEGORY = 'Semua'

/** Used only if the CRM's category list can't be loaded. */
export const FALLBACK_CATEGORIES = ['City Car', 'Wedding', 'Corporate', 'Electric Car']
