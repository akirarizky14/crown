import { useEffect, useState } from 'react'
import { FALLBACK_CATEGORIES } from './cars'

const CRM_API_URL = import.meta.env.VITE_CRM_API_URL || 'http://localhost:4000'

// One request per page load, shared by every component that needs the list.
let request: Promise<string[]> | null = null

function fetchCategories(): Promise<string[]> {
  request ??= fetch(`${CRM_API_URL}/api/public/vehicle-categories`)
    .then((res) => {
      if (!res.ok) throw new Error('Gagal memuat kategori')
      return res.json() as Promise<string[]>
    })
    .catch((err) => {
      request = null
      throw err
    })
  return request
}

/** Vehicle categories managed in the CRM, in their display order; null while loading. */
export function useCategories(): string[] | null {
  const [categories, setCategories] = useState<string[] | null>(null)
  useEffect(() => {
    let active = true
    fetchCategories()
      .then((list) => active && setCategories(list))
      .catch(() => active && setCategories(FALLBACK_CATEGORIES))
    return () => {
      active = false
    }
  }, [])
  return categories
}
