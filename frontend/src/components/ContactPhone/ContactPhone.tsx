import Link from 'next/link'

const ContactPhone = ({ phone }: { phone: string }) => {
  const clearedPhone = phone ? phone.replace(/\D/g, '') : phone

  return <Link href={`tel:${clearedPhone}`}>{phone}</Link>
}

export default ContactPhone
