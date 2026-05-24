import path from 'path'
import { slugy } from './slugy.js'
import sharp from 'sharp'

const compressImage = async (
  inputPath: string | Buffer<ArrayBuffer>,
  outputPath: string
) => {
  await sharp(inputPath)
    .rotate()
    .resize({
      width: 700,
      withoutEnlargement: true,
      fit: 'inside'
    })
    .jpeg({
      quality: 80,
      progressive: true,
      mozjpeg: true
    })
    .toFile(outputPath)
}

export const compressAndSaveImage = async (
  image: File,
  name: string,
  folder: string
) => {
  const bytes = await image.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const slugName = slugy(name)
  const uniqueName = `${String(Date.now())}_${slugName}`

  const filePath = path.join(process.cwd(), 'uploads', folder, uniqueName)
  const fileLink = `/uploads/${folder}/${uniqueName}`

  await compressImage(buffer, filePath)

  return fileLink
}
