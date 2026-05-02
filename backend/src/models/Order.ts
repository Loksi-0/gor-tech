import {
  Schema,
  type HydratedDocument,
  model,
  type InferSchemaType
} from 'mongoose'

const Tariff = new Schema(
  {
    tariffId: { type: Schema.Types.ObjectId, ref: 'Tariff', required: true },
    coefficientAtCheckout: { type: Number, required: true },
    deliveryValueAtCheckout: { type: Number, required: true },
    urgentValueAtCheckout: { type: Number, required: true }
  },
  { _id: false }
)

const Spec = new Schema(
  {
    name: { type: String, required: true },
    value: { type: String, required: true }
  },
  { _id: false }
)

const Product = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    specs: [Spec],
    valueAtCheckout: { type: Number, required: true }
  },
  { _id: false }
)

const StatusHistory = new Schema(
  {
    issuerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    setAt: { type: Date, required: true },
    status: {
      type: String,
      enum: [
        'new',
        'confirmed',
        'waiting-for-payment',
        'paid',
        'working',
        'finished',
        'canceled'
      ],
      required: true
    }
  },
  { _id: false }
)

const Location = new Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  { _id: false }
)

const Order = new Schema(
  {
    number: { type: String, required: true, unique: true, index: true },
    managerId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    address: { type: String, required: true },
    workDate: { type: Date, required: true },
    workingTime: { type: Number, required: true },
    workStartedAt: { type: Date, default: null },
    workEndedAt: { type: Date, default: null },
    urgently: { type: Boolean, default: false },
    comment: { type: String, default: null },
    value: { type: Number, required: true },
    location: { type: Location, required: true },
    tariff: { type: Tariff, required: true },
    products: {
      type: [Product],
      required: true
    },
    documentLink: { type: String, default: null },
    status: {
      type: String,
      enum: [
        'new',
        'confirmed',
        'waiting-for-payment',
        'paid',
        'working',
        'finished',
        'canceled'
      ],
      default: 'new'
    },
    statusHistory: { type: [StatusHistory], default: [] }
  },
  {
    timestamps: true
  }
)

type IOrder = InferSchemaType<typeof Order>
export type OrderDocument = HydratedDocument<IOrder>

export default model('Order', Order)
