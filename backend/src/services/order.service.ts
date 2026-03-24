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
import type { Variables } from '../lib/hono.js'
import { slugify } from 'transliteration'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'
import { HTTPException } from 'hono/http-exception'
import MailService from './mail.service.js'
import { getNextOrderNumber } from '../helpers/orderCounter.js'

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

    const ordersDto = await Promise.all(orders.map((o) => OrderDto.populate(o)))

    return ordersDto
  }

  getOneByUser = async (userId: string, orderId: string) => {
    const order = await Order.findOne({ _id: orderId, userId })

    if (!order) {
      return apiError(ERROR_CODES.ORDER.NOT_FOUND, 'Заявка не найдена')
    }

    const orderDto = await OrderDto.populate(order)

    return orderDto
  }

  getAll = async () => {
    const orders = await Order.find()

    const ordersDto = await Promise.all(orders.map((o) => OrderDto.populate(o)))

    return ordersDto
  }

  getOne = async (id: string) => {
    const order = await Order.findById(id)

    if (!order) {
      return apiError(ERROR_CODES.ORDER.NOT_FOUND, 'Заявка не найдена')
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
      return apiError(
        ERROR_CODES.ORDER.UNSUPPORTED_AREA,
        'Мы пока что не работаем в этом регионе'
      )
    }

    const tariff = await Tariff.findOne({ districtId }).lean()

    if (!tariff) {
      return apiError(
        ERROR_CODES.ORDER.TARIFF_NOT_FOUND,
        'Не удалось найти тариф для этого района'
      )
    }

    const session = await startSession()

    try {
      const result = await session.withTransaction(async () => {
        const productsFromDB = []

        for (const item of products) {
          const product = await Product.findOneAndUpdate(
            {
              _id: item.id,
              amount: { $gte: item.amount }
            },
            {
              $inc: { amount: -item.amount }
            },
            { session, new: true }
          ).lean()

          if (!product) {
            return apiError(
              ERROR_CODES.PRODUCT.UNAVAILABLE,
              'Некоторой техники сейчас недостаточно'
            )
          }

          productsFromDB.push(product)
        }

        const productsValue = productsFromDB.reduce((acc, item) => {
          const userProduct = products.find((p) => p.id === item._id.toString())

          if (!userProduct) {
            return apiError(ERROR_CODES.PRODUCT.NOT_FOUND, 'Техника не найдена')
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
            return apiError(ERROR_CODES.PRODUCT.NOT_FOUND, 'Техника не найдена')
          }

          return {
            productId: pDB._id,
            name: pDB.name,
            amount: userProduct.amount,
            specs: pDB.specs,
            valueAtCheckout: pDB.value
          }
        })

        const orderNumber = await getNextOrderNumber()
        const [order] = await Order.create(
          [
            {
              number: orderNumber,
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

      return apiError(
        ERROR_CODES.ORDER.INTERNAL_ERROR,
        'Не удалось создать заказ'
      )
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
        _id: orderId,
        status: { $in: this.getStatusBefore(nextStatus) }
      },
      {
        $set: { status: nextStatus, managerId },
        $push: { statusHistory: statusObject }
      },
      { new: true, runValidators: true }
    )

    if (!order) {
      return apiError(
        ERROR_CODES.ORDER.WRONG_STATUS_SEQUENCE,
        'Заказ не найден или статус заказа не позволяет подтвердить его'
      )
    }

    await MailService.newStatus(order.userId, nextStatus, order.number)
    const orderDto = OrderDto.plain(order)

    return orderDto
  }

  cancel = async (
    payload: Variables['jwtPayload'],
    data: OrderSchema.Cancel
  ) => {
    const { userId, role } = payload
    const { orderId } = data

    const session = await startSession()

    try {
      const result = await session.withTransaction(async () => {
        const nextStatus = 'canceled'

        const accessFilter: Record<string, string> = {
          _id: orderId
        }

        if (role === 'user') {
          accessFilter.userId = userId
        } else if (role === 'manager') {
          accessFilter.managerId = userId
        }

        const statusObject = {
          issuerId: new Types.ObjectId(userId),
          status: nextStatus,
          setAt: new Date()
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
          { session, new: true, runValidators: true }
        )

        if (!order) {
          return apiError(
            ERROR_CODES.ORDER.WRONG_STATUS_SEQUENCE,
            'Заявка не найдена или ее нельзя отменить'
          )
        }

        for (const item of order.products) {
          const product = await Product.findByIdAndUpdate(
            item.productId,
            {
              $inc: {
                amount: item.amount
              }
            },
            { session, new: true, runValidators: true }
          ).lean()

          if (!product) {
            return apiError(
              ERROR_CODES.ORDER.RETURNING_PRODUCT_DOES_NOT_EXIST,
              `Техники ${item.name} не существует в базе данных, невозможно выполнить возврат товаров`
            )
          }
        }
        return order
      })

      const resultDto = OrderDto.plain(result)

      return resultDto
    } catch (e) {
      if (e instanceof HTTPException) {
        throw e
      }

      return apiError(
        ERROR_CODES.ORDER.INTERNAL_ERROR,
        'Не удалось отменить заявку'
      )
    } finally {
      await session.endSession()
    }
  }

  finish = async (
    payload: Variables['jwtPayload'],
    data: OrderSchema.Cancel
  ) => {
    const { userId, role } = payload
    const { orderId } = data

    const session = await startSession()

    try {
      const result = await session.withTransaction(async () => {
        const nextStatus = 'finished'

        const accessFilter: Record<string, string> = {
          _id: orderId
        }

        if (role === 'manager') {
          accessFilter.managerId = userId
        }

        const statusObject = {
          issuerId: new Types.ObjectId(userId),
          status: nextStatus,
          setAt: new Date()
        }

        const order = await Order.findOneAndUpdate(
          {
            ...accessFilter,
            status: { $in: this.getStatusBefore(nextStatus) }
          },
          {
            $set: { status: nextStatus, workEndedAt: new Date() },
            $push: { statusHistory: statusObject }
          },
          { session, new: true, runValidators: true }
        )

        if (!order) {
          return apiError(
            ERROR_CODES.ORDER.WRONG_STATUS_SEQUENCE,
            'Заявка не найдена или ее нельзя отменить'
          )
        }

        for (const item of order.products) {
          const product = await Product.findByIdAndUpdate(
            item.productId,
            {
              $inc: {
                amount: item.amount
              }
            },
            { session, new: true, runValidators: true }
          ).lean()

          if (!product) {
            return apiError(
              ERROR_CODES.ORDER.RETURNING_PRODUCT_DOES_NOT_EXIST,
              `Техники ${item.name} не существует в базе данных, невозможно выполнить возврат товаров`
            )
          }
        }
        return order
      })

      const resultDto = OrderDto.plain(result)

      return resultDto
    } catch (e) {
      if (e instanceof HTTPException) {
        throw e
      }

      return apiError(
        ERROR_CODES.ORDER.INTERNAL_ERROR,
        'Не удалось завершить заявку'
      )
    } finally {
      await session.endSession()
    }
  }

  change = async (data: OrderSchema.Change) => {
    const { orderId, updates } = data

    const order = await Order.findByIdAndUpdate(orderId, updates)

    if (!order) {
      return apiError(ERROR_CODES.ORDER.NOT_FOUND, 'Заявка не найдена')
    }

    const orderDto = OrderDto.plain(order)

    return orderDto
  }

  changeStatus = async (
    payload: Variables['jwtPayload'],
    data: OrderSchema.ChangeStatus
  ) => {
    const { userId, role } = payload
    const { orderId, status } = data

    if (
      status === 'canceled' ||
      status === 'confirmed' ||
      status === 'finished'
    ) {
      return apiError(
        ERROR_CODES.ORDER.STATUS_FORBIDDEN,
        'Данные статусы обновляются через другие методы'
      )
    }

    const accessFilter: Record<string, string | Types.ObjectId> = {
      _id: orderId
    }

    if (role === 'manager') {
      accessFilter.managerId = userId
    }

    const statusObject = {
      issuerId: userId,
      setAt: new Date(),
      status
    }
    const updates: Record<string, string | Date> = {
      status
    }

    if (status === 'working') {
      updates.workStartedAt = new Date()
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
      return apiError(
        ERROR_CODES.ORDER.WRONG_STATUS_SEQUENCE,
        'Заказ не найден или неверная последовательность статусов'
      )
    }

    const orderDto = OrderDto.plain(order)

    return orderDto
  }

  changeManager = async (data: OrderSchema.ChangeManager) => {
    const { managerId, orderId } = data

    const manager = await User.findById(managerId)

    if (!manager) {
      return apiError(ERROR_CODES.USER.MANAGER_NOT_FOUND, 'Менеджер не найден')
    }

    const order = await Order.findById(orderId)

    if (!order) {
      return apiError(ERROR_CODES.ORDER.NOT_FOUND, 'Заявка не найдена')
    }

    order.managerId = manager._id
    await order.save()

    const orderDto = OrderDto.plain(order)

    return orderDto
  }

  setDocument = async (data: OrderSchema.SetDocument) => {
    const { orderId, file } = data

    const order = await Order.findById(orderId)

    if (!order) {
      return apiError(ERROR_CODES.ORDER.NOT_FOUND, 'Заявка не найдена')
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const uniqueName = `${slugify(file.name, { lowercase: true, separator: '-' })}_${String(Date.now())}`
    const filePath = path.join(
      process.cwd(),
      'uploads',
      'documents',
      uniqueName
    )
    const fileLink = `${getEnv('API_URL')}/uploads/documents/${uniqueName}`
    await writeFile(filePath, buffer)

    order.documentLink = fileLink
    await order.save()

    return file.name
  }
}

export default new OrderService()
