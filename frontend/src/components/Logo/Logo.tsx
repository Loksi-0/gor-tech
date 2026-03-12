import { PAGES } from '@/constants/pages'
import logoDark from '@/shared/assets/logo-dark.svg'
import logoLight from '@/shared/assets/logo-light.svg'
import Image from 'next/image'
import Link from 'next/link'

const Logo = ({ color }: { color: 'light' | 'dark' }) => {
  return (
    <Link href={PAGES.HOME}>
      <Image
        src={color === 'light' ? logoLight : logoDark}
        alt=''
        width={83}
        height={29}
      />
    </Link>
  )
}

export default Logo
