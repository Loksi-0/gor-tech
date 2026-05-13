'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { OrderSchema } from '@/validation'
import { orderStore } from '@/stores/order.store'
import { useRouter } from 'next/navigation'
import { useCreateOrder } from '@/api/query/order/useCreateOrder'
import { toast } from 'sonner'
import { PAGES } from '@/constants'
import { useForm, useWatch } from 'react-hook-form'
import { useProducts } from '@/api/query/product/useProducts'

const useRepeatOrderModal = () => {
  const router = useRouter()
  const { data: products } = useProducts(
    `select=${orderStore.products.map((p) => p.id).join(',')}`
  )
  const { mutate: create, isPending, error } = useCreateOrder()
  const methods = useForm({
    resolver: zodResolver(OrderSchema.CreateSchema),
    defaultValues: {
      products: orderStore.products
    }
  })
  const {
    register,
    formState: { errors },
    control,
    handleSubmit
  } = methods

  const [watchingUrgently, watchingWorkingTime] = useWatch({
    name: ['urgently', 'workingTime'],
    control
  })

  const filteredProducts = products
    ?.map((p) => {
      const orderProduct = orderStore.products.find((item) => item.id === p.id)

      if (!orderProduct) {
        return
      }

      return {
        name: p.name,
        specs: p.specs,
        value: p.value,
        amount: orderProduct.amount
      }
    })
    .filter((p) => !!p)

  const onSubmit = (data: OrderSchema.Create) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
    const { workTime, ...formattedData } = {
      ...data,
      workDate: data.workDate + data.workTime
    }

    create(formattedData, {
      onSuccess: () => {
        router.push(PAGES.ACCOUNT)
        toast.success(
          'Заявка создана. Сейчас она ожидает подтвеждения от менеджера'
        )
        orderStore.clearProducts()
      }
    })
  }

  return {
    methods,
    handleSubmit,
    onSubmit,
    register,
    errors,
    filteredProducts,
    watchingUrgently,
    watchingWorkingTime,
    error,
    isPending
  }
}

export default useRepeatOrderModal
