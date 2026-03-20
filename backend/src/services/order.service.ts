import { HTTPException } from 'hono/http-exception'
import Order, { type OrderDocument } from '../models/Order.js'
import District from '../models/District.js'
import Tariff from '../models/Tariff.js'
import Product from '../models/Product.js'
import User from '../models/User.js'
import path from 'path'
import { writeFile } from 'fs/promises'
import type { OrderSchema } from '../validation/index.js'
import OrderDto from '../dtos/orderDto.js'
import getEnv from '../helpers/getEnv.js'
import { startSession, Types } from 'mongoose'

class OrderService {
  STATUS_FLOW: Record<OrderDocument['status'], string[]> = {
    new: ['confirmed', 'canceled'],
    confirmed: ['waiting-for-payment', 'canceled'],
    'waiting-for-payment': ['paid', 'canceled'],
    paid: ['working', 'canceled'],
    working: ['finished'],
    finished: [],
    canceled: []
  }

  private getStatusBefore = (nextStatus: keyof typeof this.STATUS_FLOW) => {
    return Object.entries(this.STATUS_FLOW)
      .filter((array) => array[1].includes(nextStatus))
      .map(([currentStatus]) => currentStatus)
  }

  getAllByUser = async (userId: string) => {
    const orders = await Order.find({ userId })

    const ordersDto = orders.map(async (o) => {
      const dto = await OrderDto.populate(o)
      return dto
    })

    return ordersDto
  }

  getOneByUser = async (userId: string, orderId: string) => {
    const order = await Order.findOne({ _id: orderId, userId })

    if (!order) {
      throw new HTTPException(404, { message: 'Заказ не найден' })
    }

    const orderDto = await OrderDto.populate(order)

    return orderDto
  }

  getAll = async () => {
    const orders = await Order.find()

    const ordersDto = orders.map(async (o) => {
      const dto = await OrderDto.populate(o)
      return dto
    })

    return ordersDto
  }

  getOne = async (id: string) => {
    const order = await Order.findById(id)

    if (!order) {
      throw new HTTPException(404, { message: 'Заказ не найден' })
    }

    const orderDto = await OrderDto.populate(order)

    return orderDto
  }

  create = async (userId: string, data: OrderSchema.Create) => {
    const {
      address,
      workDate,
      workingTime,
      urgently,
      location,
      products,
      comment
    } = data

    const lon = location[1]
    const lat = location[0]

    const districtId = await District.findOne({
      location: {
        $geoIntersects: {
          $geometry: {
            type: 'Point',
            coordinates: [lon, lat]
          }
        }
      }
    })
      .select('_id')
      .lean()

    if (!districtId) {
      throw new HTTPException(404, {
        message: 'Мы пока что не работаем в этом районе'
      })
    }

    const tariff = await Tariff.findOne({ districtId }).lean()

    if (!tariff) {
      throw new HTTPException(404, {
        message: 'Не удалось найти тариф для этого района'
      })
    }

    const session = await startSession()

    try {
      const result = await session.withTransaction(async () => {
        const productsFromDB = []

        for (const item of products) {
          const product = await Product.findOneAndUpdate(
            {
              _id: new Types.ObjectId(item.id),
              amount: { $gte: item.amount }
            },
            {
              $inc: { amount: -item.amount }
            },
            { session, new: true }
          ).lean()

          if (!product) {
            throw new HTTPException(409, {
              message: 'Некоторой техники сейчас недостаточно'
            })
          }

          productsFromDB.push(product)
        }

        const productsValue = productsFromDB.reduce((acc, item) => {
          const userProduct = products.find((p) => p.id === item._id.toString())

          if (!userProduct) {
            throw new HTTPException(404, { message: 'Товар не найден' })
          }

          return acc + item.value * workingTime * userProduct.amount
        }, 0)
        const urgentValue = urgently ? tariff.urgentValue : 0
        const totalValue = Math.round(
          productsValue * tariff.coefficient +
            urgentValue +
            tariff.deliveryValue
        )

        const productsDto = productsFromDB.map((pDB) => {
          const userProduct = products.find((p) => p.id === pDB._id.toString())

          if (!userProduct) {
            throw new HTTPException(404, { message: 'Техника не найдена' })
          }

          return {
            productId: pDB._id,
            name: pDB.name,
            amount: userProduct.amount,
            specs: pDB.specs,
            valueAtCheckout: pDB.value
          }
        })

        const [order] = await Order.create(
          [
            {
              userId,
              address,
              workDate: new Date(workDate),
              workingTime,
              urgently,
              comment: comment ? comment : null,
              location,
              products: productsDto,
              tariff: {
                tariffId: tariff._id,
                coefficientAtCheckout: tariff.coefficient,
                deliveryValueAtCheckout: tariff.deliveryValue,
                urgentValueAtCheckout: tariff.urgentValue
              },
              value: totalValue
            }
          ],
          { session }
        )

        const orderDto = OrderDto.plain(order)

        return orderDto
      })

      return result
    } catch (e) {
      if (e instanceof HTTPException) {
        throw e
      }

      throw new HTTPException(500, { message: 'Не удалось создать заказ' })
    } finally {
      await session.endSession()
    }
  }

  confirm = async (managerId: string, data: OrderSchema.Confirm) => {
    const { orderId } = data

    const nextStatus = 'confirmed'
    const statusObject = {
      issuerId: new Types.ObjectId(managerId),
      status: nextStatus,
      setAt: new Date()
    }

    const order = await Order.findOneAndUpdate(
      {
        _id: new Types.ObjectId(orderId),
        status: { $in: this.getStatusBefore(nextStatus) }
      },
      {
        $set: { status: nextStatus },
        $push: { statusHistory: statusObject }
      },
      { new: true, runValidators: true }
    )

    if (!order) {
      throw new HTTPException(409, {
        message:
          'Заказ не найден или статус заказа не позволяет подтвердить его'
      })
    }

    const orderDto = OrderDto.plain(order)

    return orderDto
  }

  cancel = async (userId: string, data: OrderSchema.Cancel) => {
    const { orderId } = data

    const user = await User.findById(userId).lean()

    if (!user) {
      throw new HTTPException(404, { message: 'Пользователь не найден' })
    }

    const nextStatus = 'canceled'
    const statusObject = {
      issuerId: new Types.ObjectId(userId),
      status: nextStatus,
      setAt: new Date()
    }

    const accessFilter: Record<string, string | Types.ObjectId> = {
      _id: new Types.ObjectId(orderId)
    }

    if (user.role === 'user') {
      accessFilter.userId = user._id
    } else if (user.role === 'manager') {
      accessFilter.managerId = user._id
    }

    const order = await Order.findOneAndUpdate(
      {
        ...accessFilter,
        status: { $in: this.getStatusBefore(nextStatus) }
      },
      {
        $set: { status: nextStatus },
        $push: { statusHistory: statusObject }
      },
      { new: true, runValidators: true }
    )

    if (!order) {
      throw new HTTPException(409, {
        message: 'Заказ не найден или статус заказа не позволяет отменить его'
      })
    }

    const orderDto = OrderDto.plain(order)

    return orderDto
  }

  change = async (data: OrderSchema.Change) => {
    const { orderId, updates } = data

    const order = await Order.findByIdAndUpdate(orderId, updates)

    if (!order) {
      throw new HTTPException(404, { message: 'Заказ не найден' })
    }

    return order
  }

  changeStatus = async (userId: string, data: OrderSchema.ChangeStatus) => {
    const { orderId, status } = data

    const user = await User.findById(userId)

    if (!user) {
      throw new HTTPException(404, { message: 'Аккаунт менеджера не найден' })
    }

    const accessFilter: Record<string, string | Types.ObjectId> = {
      _id: new Types.ObjectId(orderId)
    }

    if (user.role === 'manager') {
      accessFilter.managerId = user._id
    }

    const statusObject = {
      issuerId: user._id,
      setAt: new Date(),
      status
    }
    const updates: Record<string, string | Date> = {
      status
    }

    if (status === 'working') {
      updates.workStartedAt = new Date()
    } else if (status === 'finished') {
      updates.workEndedAt = new Date()
    }

    const order = await Order.findOneAndUpdate(
      {
        ...accessFilter,
        status: { $in: this.getStatusBefore(status) }
      },
      {
        $set: updates,
        $push: { statusHistory: statusObject }
      },
      { new: true, runValidators: true }
    )

    if (!order) {
      throw new HTTPException(409, {
        message: 'Заказ не найден или неверная последовательность статусов'
      })
    }

    const orderDto = OrderDto.plain(order)

    return orderDto
  }

  changeManager = async (data: OrderSchema.ChangeManager) => {
    const { managerId, orderId } = data

    const manager = await User.findById(managerId)

    if (!manager) {
      throw new HTTPException(404, { message: 'Менеджер не найден' })
    }

    const order = await Order.findById(orderId)

    if (!order) {
      throw new HTTPException(404, { message: 'Заказ не найден' })
    }

    order.managerId = manager._id
    await order.save()

    return order
  }

  setDocument = async (data: OrderSchema.SetDocument) => {
    const { orderId, file } = data

    const order = await Order.findById(orderId)

    if (!order) {
      throw new HTTPException(404, { message: 'Заявка не найдена' })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const filePath = path.join(process.cwd(), 'uploads', 'documents', file.name)
    const fileLink = `${getEnv('API_URL')}/uploads/documents/${file.name}`
    await writeFile(filePath, buffer)

    order.documentLink = fileLink
    await order.save()

    return file.name
  }
}

export default new OrderService()
