import path from 'path'
import { slugify } from 'transliteration'
import getEnv from './getEnv.js'
import { rm, writeFile } from 'fs/promises'

export const saveFile = async (file: File, name: string, folder: string) => {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const slugName = slugify(name, { lowercase: true, separator: '-' })
  const uniqueName = `${String(Date.now())}_${slugName}`
  const filePath = path.join(process.cwd(), 'uploads', folder, uniqueName)
  const fileLink = `${getEnv('API_URL')}/uploads/${folder}/${uniqueName}`
  await writeFile(filePath, buffer)

  return fileLink
}

export const deleteFile = async (link: string) => {
  const relativeFilePath = link.split('uploads')[1]
  const filePath = path.join(process.cwd(), 'uploads', relativeFilePath)

  await rm(filePath, { force: true })
}
