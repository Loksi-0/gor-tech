import { HTTPException } from 'hono/http-exception'
import Order from '../models/Order.js'
import District from '../models/District.js'
import Tariff from '../models/Tariff.js'
import Product from '../models/Product.js'
import User from '../models/User.js'
import path from 'path'
import { writeFile } from 'fs/promises'
import type { OrderSchema } from '../validation/index.js'
import OrderDto from '../dtos/orderDto.js'
import getEnv from '../helpers/getEnv.js'
import { Types } from 'mongoose'

class OrderService {
  STATUS_FLOW = {
    new: ['confirmed', 'canceled'],
    confirmed: ['waiting-for-payment', 'canceled'],
    'waiting-for-payment': ['paid', 'canceled'],
    paid: ['working', 'canceled'],
    working: ['finished'],
    finished: [],
    canceled: []
  }

  canChangeStatus = (
    currentStatus: keyof typeof this.STATUS_FLOW,
    nextStatus: keyof typeof this.STATUS_FLOW
  ) => {
    const allowedNext = this.STATUS_FLOW[currentStatus] as string[] | undefined
    const canChange = allowedNext ? allowedNext.includes(nextStatus) : false
    return canChange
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

    const productIds = products.map((p) => p.id)
    const productsFromDB = await Product.find({
      _id: { $in: productIds }
    }).lean()
    const productsDto = productsFromDB.map((p, index) => ({
      name: p.name,
      amount: products[index].amount,
      specs: p.specs,
      valueAtCheckout: p.value
    }))

    productsFromDB.forEach((productFromDB) => {
      const productFromDBAmount = productFromDB.amount
      const requestedProduct = products.find(
        (p) => p.id === productFromDB._id.toString()
      )

      if (!requestedProduct) {
        throw new HTTPException(404, { message: 'Товар не найден' })
      }

      const requestedProductAmount = requestedProduct.amount

      if (productFromDBAmount - requestedProductAmount < 0) {
        throw new HTTPException(409, {
          message: `Данное количество техники сейчас недоступно. Доступное количество у ${productFromDB.name}: ${String(productFromDBAmount)}`
        })
      }
    })

    const productsValue = productsFromDB.reduce((acc, product) => {
      const userProduct = products.find((p) => p.id === product._id.toString())

      if (!userProduct) {
        throw new HTTPException(404, { message: 'Товар не найден' })
      }

      return acc + product.value * workingTime * userProduct.amount
    }, 0)
    const urgentCost = urgently ? tariff.urgentValue : 0
    const totalValue = Math.round(
      productsValue * tariff.coefficient + tariff.deliveryValue + urgentCost
    )

    const order = await Order.create({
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
    })

    const orderDto = OrderDto.populate(order)

    return orderDto
  }

  confirm = async (managerId: string, data: OrderSchema.Confirm) => {
    const { orderId } = data

    const order = await Order.findById(orderId)

    if (!order) {
      throw new HTTPException(404, { message: 'Заказ не найден' })
    }

    const nextStatus = 'confirmed'
    if (!this.canChangeStatus(order.status, nextStatus)) {
      throw new HTTPException(409, {
        message: 'Можно подтвердить только новый заказ'
      })
    }

    const statusObject = {
      issuerId: new Types.ObjectId(managerId),
      status: nextStatus,
      setAt: new Date()
    }
    const updatedOrder = await Order.findByIdAndUpdate(
      { _id: orderId, status: order.status },
      {
        $set: { status: nextStatus },
        $push: { statusHistory: statusObject }
      },
      { new: true, runValidators: true }
    )

    if (!updatedOrder) {
      throw new HTTPException(500, { message: 'Не удалось обновить статус' })
    }

    const orderDto = OrderDto.plain(updatedOrder)

    return orderDto
  }

  cancel = async (userId: string, data: OrderSchema.Cancel) => {
    const { orderId } = data

    const order = await Order.findById(orderId)

    if (!order) {
      throw new HTTPException(404, { message: 'Заявка не найдена' })
    }

    const nextStatus = 'canceled'
    if (!this.canChangeStatus(order.status, nextStatus)) {
      throw new HTTPException(409, {
        message: 'Эту заявку уже нельзя отменить'
      })
    }

    const user = await User.findById(userId)

    if (!user) {
      throw new HTTPException(404, { message: 'Пользователь не найден' })
    }

    if (user.role === 'user' && user._id !== order.userId) {
      throw new HTTPException(403, {
        message: 'Пользователь может отменить только свою заявку'
      })
    }

    if (user.role === 'manager' && user._id !== order.managerId) {
      throw new HTTPException(403, {
        message: 'Менеджер может управлять только своими заявками'
      })
    }

    const statusObject = {
      issuerId: new Types.ObjectId(userId),
      status: nextStatus,
      setAt: new Date()
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      { _id: orderId, status: order.status },
      {
        $set: { status: nextStatus },
        $push: { statusHistory: statusObject }
      },
      { new: true, runValidators: true }
    )

    if (!updatedOrder) {
      throw new HTTPException(500, { message: 'Не удалось обновить статус' })
    }

    const orderDto = OrderDto.plain(updatedOrder)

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

    const order = await Order.findById(orderId)

    if (!order) {
      throw new HTTPException(404, { message: 'Заявка не найдена' })
    }
    if (!this.canChangeStatus(order.status, status)) {
      throw new HTTPException(409, {
        message:
          'Данной заявке нельзя поставить этот статус, т.к. он не соответствует последовательности изменения статусов'
      })
    }

    if (user.role === 'manager' && user._id !== order.managerId) {
      throw new HTTPException(403, {
        message: 'Менеджер может управлять только своими заказами'
      })
    }

    const statusObject = {
      issuerId: user._id,
      setAt: new Date(),
      status
    }
    const updates = {
      status
    } as {
      status: string
      workStartedAt: Date | null
      workEndedAt: Date | null
    }

    if (status === 'working') {
      updates.workStartedAt = new Date()
    } else if (status === 'finished') {
      updates.workEndedAt = new Date()
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      { _id: orderId, status: order.status },
      {
        $set: updates,
        $push: { statusHistory: statusObject }
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!updatedOrder) {
      throw new HTTPException(500, { message: 'Не удалось обновить статус' })
    }

    const orderDto = OrderDto.plain(updatedOrder)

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
