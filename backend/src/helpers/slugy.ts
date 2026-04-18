import { slugify } from 'transliteration'

export const slugy = (name: string) => {
  return slugify(name, { lowercase: true, separator: '-' })
}
