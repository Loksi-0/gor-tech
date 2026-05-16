import type { OrderDocument } from '../models/Order.js'
import type { ProductDocument } from '../models/Product.js'
import type { UserDocument } from '../models/User.js'
import ProductDto from './productDto.js'
import UserDto from './userDto.js'

class OrderDto {
  private getBaseFields = (model: OrderDocument) => {
    const baseFields = {
      number: model.number,
      id: model._id.toString(),
      userId: model.userId.toString(),
      address: model.address,
      workDate: model.workDate.getTime(),
      workingTime: model.workingTime,
      workStartedAt: model.workStartedAt?.getTime() ?? null,
      workEndedAt: model.workEndedAt?.getTime() ?? null,
      urgently: model.urgently,
      comment: model.comment,
      value: model.value,
      location: model.location,
      tariff: {
        tariffId: model.tariff.tariffId.toString(),
        coefficientAtCheckout: model.tariff.coefficientAtCheckout,
        deliveryValueAtCheckout: model.tariff.deliveryValueAtCheckout,
        urgentValueAtCheckout: model.tariff.urgentValueAtCheckout
      },
      products: model.products,
      documentLink: model.documentLink,
      status: model.status,
      createdAt: model.createdAt.getTime(),
      updatedAt: model.updatedAt.getTime()
    }

    return baseFields
  }

  plain = (model: OrderDocument) => {
    const base = this.getBaseFields(model)

    const dto = {
      ...base,
      managerId: model.managerId?.toString() ?? null,
      statusHistory: model.statusHistory.map((s) => ({
        managerId: s.issuerId.toString(),
        setAt: s.setAt.getTime(),
        status: s.status
      }))
    }

    return dto
  }

  populate = async (model: OrderDocument) => {
    const base = this.getBaseFields(model)

    const populatedModel = await model.populate([
      { path: 'managerId' },
      { path: 'statusHistory.issuerId' },
      { path: 'products.productId' },
      { path: 'userId' }
    ])

    const managerData =
      populatedModel.managerId as unknown as UserDocument | null
    const userData = populatedModel.userId as unknown as UserDocument | null

    return {
      ...base,
      manager: managerData ? new UserDto(managerData) : null,
      user: userData ? new UserDto(userData) : null,
      statusHistory: populatedModel.statusHistory.map((s) => {
        const statusManagerData = s.issuerId as unknown as UserDocument | null

        return {
          issuer: statusManagerData ? new UserDto(statusManagerData) : null,
          setAt: s.setAt.getTime(),
          status: s.status
        }
      }),
      products: populatedModel.products.map((p) => {
        const productData = p.productId as unknown as ProductDocument

        return {
          ...new ProductDto(productData),
          value: undefined,
          valueAtCheckout: p.valueAtCheckout,
          amount: p.amount
        }
      })
    }
  }
}

export default new OrderDto()
