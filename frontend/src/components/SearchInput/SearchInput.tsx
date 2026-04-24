import Search from '@/icons/Search'
import styles from './SearchInput.module.scss'
import Button from '../Button'
import Cross from '@/icons/Cross'

type SearchInputProps = {
  placeholder: string
  value: string
  // eslint-disable-next-line no-unused-vars
  onChange: (value: string) => void
}

const SearchInput = (props: SearchInputProps) => {
  const { value, onChange, placeholder } = props

  return (
    <div className={styles.input}>
      <input
        placeholder={placeholder}
        inputMode='search'
        className={styles.input__input}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
        }}
      />
      <div className={styles.input__icon}>
        {value ? (
          <Button
            color='icon'
            onClick={() => {
              onChange('')
            }}
          >
            <Cross />
          </Button>
        ) : (
          <Search />
        )}
      </div>
    </div>
  )
}

export default SearchInput
