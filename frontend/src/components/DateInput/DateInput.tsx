'use client'

import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import { useEffect, useId, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import cx from 'clsx'
import styles from './DateInput.module.scss'
import { IMaskInput } from 'react-imask'
import Button from '../Button'
import Calendar from '@/icons/Calendar'
import * as Popover from '@radix-ui/react-popover'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'

type DateInputProps = {
  name: string
  label: string
  error?: string
  required?: boolean
  className?: string
}

const DateInput = (props: DateInputProps) => {
  const { name, label, error, required = false, className } = props

  const id = useId()
  const inputRef = useAutoAnimate([error], { width: false })
  const { control } = useFormContext()
  const [isOpen, setIsOpen] = useState(false)
  const [yesterday, setYesterday] = useState(new Date())

  useEffect(() => {
    const onMount = () => {
      setYesterday(new Date(Date.now() - 86_400_000))
    }

    onMount()
  }, [])

  return (
    <Controller<Record<string, string>, string>
      name={name}
      control={control}
      render={({ field: { onChange, value, ref: controllerRef } }) => (
        <Popover.Root
          open={isOpen}
          onOpenChange={setIsOpen}
        >
          <div
            className={cx(styles.dateInput, className)}
            ref={inputRef}
          >
            <label
              className={cx(styles.dateInput__label, [
                { [styles.required]: required }
              ])}
              htmlFor={id}
            >
              {label}
            </label>
            <div className={styles.dateInput__body}>
              <IMaskInput
                ref={controllerRef}
                mask='00.00.0000'
                className={cx(styles.dateInput__input, [
                  { [styles.invalid]: error }
                ])}
                id={id}
                value={value}
                placeholder='дд.мм.гггг'
                inputMode='numeric'
                onAccept={(val) => {
                  onChange(val)
                }}
              />
              <Popover.Trigger asChild>
                <Button
                  color='icon'
                  className={styles.dateInput__button}
                >
                  <Calendar />
                </Button>
              </Popover.Trigger>
            </div>
            {error && <p className={styles.dateInput__error}>{error}</p>}
          </div>

          <Popover.Portal>
            <Popover.Content
              sideOffset={5}
              collisionPadding={20}
              className={styles.calendar__wrapper}
            >
              <DayPicker
                disabled={{
                  from: new Date(0),
                  to: yesterday
                }}
                className={styles.calendar}
                animate
                mode='single'
                selected={value}
                onSelect={(date) => {
                  onChange(date?.toLocaleDateString('ru-RU'))
                  setIsOpen(false)
                }}
              />
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      )}
    />
  )
}

export default DateInput
