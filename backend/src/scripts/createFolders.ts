import fs from 'fs/promises'
import fsSync from 'fs'
import path from 'path'

const requiredFolders = [
  'uploads/cms',
  'uploads/categories',
  'uploads/documents',
  'uploads/products'
]

export const createFolders = async () => {
  for (const folder of requiredFolders) {
    const folderPath = path.join(process.cwd(), folder)
    const doesFolderExist = fsSync.existsSync(folderPath)

    if (!doesFolderExist) {
      await fs.mkdir(folder, { recursive: true })
    }
  }
}
