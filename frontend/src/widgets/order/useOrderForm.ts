import { useCreateOrder } from '@/api/query/order/useCreateOrder'
import { useProducts } from '@/api/query/product/useProducts'
import { PAGES } from '@/constants'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import { orderStore } from '@/stores/order.store'
import { OrderSchema } from '@/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import { reaction } from 'mobx'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'

const useOrderForm = () => {
  const methods = useForm({
    resolver: zodResolver(OrderSchema.CreateSchema),
    defaultValues: {
      products: orderStore.products
    }
  })
  const {
    formState: { errors },
    handleSubmit,
    register,
    setValue,
    control
  } = methods

  const router = useRouter()
  const [isCatalogOpen, setIsCatalogOpen] = useState(false)
  const { data: products } = useProducts()
  const { mutate: create, isPending, error } = useCreateOrder()
  const productsRef = useAutoAnimate(
    [errors, orderStore.products.length, products],
    {
      width: false
    }
  )
  const [watchingUrgently, watchingWorkingTime] = useWatch({
    name: ['urgently', 'workingTime'],
    control
  })

  reaction(
    () =>
      orderStore.products.map((o) => ({
        id: o.id,
        amount: o.amount
      })),
    (newArr) => {
      setValue('products', newArr, { shouldValidate: true })
    }
  )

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
    isCatalogOpen,
    setIsCatalogOpen,
    products,
    onSubmit,
    handleSubmit,
    register,
    errors,
    productsRef,
    isPending,
    error,
    watchingUrgently,
    watchingWorkingTime
  }
}

export default useOrderForm
