import {
  Schema,
  type HydratedDocument,
  model,
  type InferSchemaType
} from 'mongoose'

const Tariff = new Schema(
  {
    districtId: {
      type: Schema.Types.ObjectId,
      ref: 'District',
      required: true
    },
    coefficient: { type: Number, default: 1.0 },
    deliveryValue: { type: Number, required: true },
    urgentValue: { type: Number, required: true }
  },
  {
    timestamps: true
  }
)

export type ITariff = InferSchemaType<typeof Tariff>
export type TariffDocument = HydratedDocument<ITariff>

export default model('Tariff', Tariff)
