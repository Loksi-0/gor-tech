import path from 'path'
import { rm, writeFile } from 'fs/promises'
import { slugy } from './slugy.js'

export const saveFile = async (file: File, name: string, folder: string) => {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const slugName = slugy(name)
  const uniqueName = `${String(Date.now())}_${slugName}`
  const filePath = path.join(process.cwd(), 'uploads', folder, uniqueName)
  const fileLink = `/uploads/${folder}/${uniqueName}`
  await writeFile(filePath, buffer)

  return fileLink
}

export const deleteFile = async (link: string) => {
  const relativeFilePath = link.split('uploads')[1]
  const filePath = path.join(process.cwd(), 'uploads', relativeFilePath)

  await rm(filePath, { force: true })
}
