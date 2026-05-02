'use client'

import { FormProvider } from 'react-hook-form'
import styles from './Form.module.scss'
import Input from '@/components/Input'
import DateInput from '@/components/DateInput'
import Button from '@/components/Button'
import MaskInput from '@/components/MaskInput'
import NumberInput from '@/components/NumberInput'
import Checkbox from '@/components/Checkbox'
import ProductCard from '@/components/ProductCard'
import Skeleton from '@/components/Skeleton'
import { observer } from 'mobx-react-lite'
import Plus from '@/icons/Plus'
import Modal from '@/components/Modal'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import Catalog from '@/components/Catalog'
import useOrderForm from './useOrderForm'
import cx from 'clsx'
import Textarea from '@/components/Textarea'
import { orderStore } from '@/stores/order.store'
import SelectMap from '@/components/SelectMap'
import PriceCounter from '@/components/PriceCounter'

const Form = observer(() => {
  const {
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
  } = useOrderForm()

  return (
    <FormProvider {...methods}>
      <section className={styles.form}>
        <Modal
          title='Каталог'
          isOpen={isCatalogOpen}
          onClose={() => {
            closeModal(setIsCatalogOpen)
          }}
          fixedHeight
        >
          <Catalog
            client
            inModal
          />
        </Modal>
        <h1 className='h2'>Создание заявки</h1>
        <form
          className={styles.form__form}
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e)
          }}
          noValidate
        >
          <div className={styles.form__section}>
            <Input
              placeholder='г. Екатеринбург, ул. Пушкина, д. 13'
              label='Адрес'
              required
              error={errors.address?.message}
              {...register('address')}
            />
            <div className={styles.form__dateTime}>
              <DateInput
                className={styles.form__dateTimeField}
                name='workDate'
                label='Дата проведения работ'
                error={errors.workDate?.message}
                required
              />
              <MaskInput
                className={styles.form__dateTimeField}
                name='workTime'
                mask='00:00'
                label='Время проведения работ'
                placeholder='чч:мм'
                error={errors.workTime?.message}
                required
              />
            </div>
            <NumberInput
              name='workingTime'
              placeholder='5'
              label='Длительность работ'
              measure='ч.'
              error={errors.workingTime?.message}
              min={1}
              max={100}
              required
            />
            <Checkbox
              label='Срочный вызов'
              error={errors.urgently?.message}
              {...register('urgently')}
            />
          </div>
          <div className={styles.form__section}>
            <h2 className='h3'>Техника</h2>
            <div
              ref={productsRef}
              className={cx(styles.form__products, [
                { [styles.invalid]: errors.products }
              ])}
            >
              {products ? (
                products.map((p, i) => (
                  <div
                    key={i}
                    className={cx(styles.form__productCard, [
                      { [styles.appeared]: orderStore.getProduct(p.id) }
                    ])}
                  >
                    <ProductCard
                      product={p}
                      style='rounded'
                    />
                  </div>
                ))
              ) : (
                <>
                  <Skeleton
                    width='100%'
                    height={400}
                  />
                  <Skeleton
                    width='100%'
                    height={400}
                  />
                  <Skeleton
                    width='100%'
                    height={400}
                  />
                </>
              )}
              <Button
                color='none'
                className={cx(styles.form__addCard, [
                  { [styles.invalid]: errors.products }
                ])}
                onClick={() => {
                  openModal(setIsCatalogOpen)
                }}
              >
                <div className={styles.form__addCardIcon}>
                  <Plus />
                </div>
                <p className={styles.form__addCardTitle}>Добавить технику</p>
              </Button>
            </div>
            {errors.products && (
              <p className={styles.form__productsError}>
                {errors.products.message}
              </p>
            )}
          </div>
          <div className={styles.form__section}>
            <h2 className='h3'>Выберите локацию работ</h2>
            <SelectMap
              name='location'
              error={errors.location?.message}
            />
          </div>
          <div className={styles.form__section}>
            <h2 className='h3'>Комментарий</h2>
            <Textarea
              placeholder='Комментарий менеджеру'
              error={errors.comment?.message}
              {...register('comment')}
            />
          </div>
          <PriceCounter
            urgently={watchingUrgently}
            workingTime={watchingWorkingTime}
          />
          {error && <p className={styles.form__error}>{error.message}</p>}
          <Button
            type='submit'
            color='filled'
            loading={isPending}
          >
            Создать
          </Button>
        </form>
      </section>
    </FormProvider>
  )
})

export default Form
