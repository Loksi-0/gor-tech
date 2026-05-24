'use client'

import Checkbox from '@/components/Checkbox'
import styles from './RepeatOrderModal.module.scss'
import NumberInput from '@/components/NumberInput'
import Input from '@/components/Input'
import DateInput from '@/components/DateInput'
import MaskInput from '@/components/MaskInput'
import Textarea from '@/components/Textarea'
import PriceCounter from '@/components/PriceCounter'
import { FormProvider } from 'react-hook-form'
import ProductsWidget from '@/components/ProductsWidget'
import Button from '@/components/Button'
import useRepeatOrderModal from './useRepeatOrderModal'
import SelectMap from '@/components/SelectMap'

const RepeatOrderModal = ({ onClose }: { onClose: () => void }) => {
  const {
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
  } = useRepeatOrderModal(onClose)

  return (
    <FormProvider {...methods}>
      <form
        className={styles.form}
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e)
        }}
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
        {filteredProducts && <ProductsWidget products={filteredProducts} />}
        <PriceCounter
          urgently={watchingUrgently}
          workingTime={watchingWorkingTime}
        />
        {error && <p className={styles.form__error}>{error.message}</p>}
        <Button
          color='filled'
          type='submit'
          loading={isPending}
        >
          Повторить заявку
        </Button>
      </form>
    </FormProvider>
  )
}

export default RepeatOrderModal
