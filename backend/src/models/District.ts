import {
  Schema,
  model,
  type HydratedDocument,
  type InferSchemaType
} from 'mongoose'

const Location = new Schema(
  {
    type: {
      type: String,
      enum: ['Polygon', 'MultiPolygon'],
      required: true
    },
    coordinates: {
      type: Schema.Types.Mixed,
      required: true
    }
  },
  { _id: false }
)

const District = new Schema({
  name: { type: String, required: true },
  osmId: { type: String, required: true },

  location: {
    type: Location,
    required: true
  },

  region: { type: String, default: 'Свердловская область', required: true },
  fiasCode: { type: String, required: true }
})

District.index({ location: '2dsphere' })

type Position = [number, number]
type Polygon = Position[][]
type MultiPolygon = Position[][][]

type IDistrictBase = InferSchemaType<typeof District>
type IDistrict = Omit<IDistrictBase, 'location'> & {
  location:
    | {
        type: 'Polygon'
        coordinates: Polygon
      }
    | {
        type: 'MultiPolygon'
        coordinates: MultiPolygon
      }
}

export type DistrictDocument = HydratedDocument<IDistrict>

export default model('District', District)
