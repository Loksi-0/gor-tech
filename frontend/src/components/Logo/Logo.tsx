import { PAGES } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'

const Logo = ({ color }: { color: 'light' | 'dark' }) => {
  return (
    <Link href={PAGES.HOME}>
      <Image
        src={color === 'light' ? '/logo/logo-light.svg' : '/logo/logo-dark.svg'}
        alt=''
        width={83}
        height={29}
      />
    </Link>
  )
}

export default Logo
