import mongoose from 'mongoose'
import getEnv from '../helpers/getEnv.js'

export const connectToDB = async () => {
  try {
    await mongoose.connect(getEnv('DB_URL'))

    console.log('Successfully connected to DB')
  } catch (e) {
    console.log(e)
  }
}
