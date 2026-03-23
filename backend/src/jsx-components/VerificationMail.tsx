import { theme } from './theme.styles.js'
import MailLayout from './MailLayout.js'

const VerificationMail = ({ code }: { code: string }) => {
  return (
    <MailLayout>
      <tr>
        <td
          style={{
            padding: '60px 30px',
            textAlign: 'center',
            fontFamily: theme.fontFamily
          }}
        >
          <h2
            style={{
              color: theme.dark,
              fontSize: '24px',
              margin: '0 0 10px 0'
            }}
          >
            Подтвердите почту
          </h2>
          <p
            style={{
              color: theme.dark,
              fontSize: '16px',
              margin: '0'
            }}
          >
            Чтобы подтвердить почту, введите этот код на сайте
          </p>
          <div
            style={{
              margin: '40px 0 15px 0',
              backgroundColor: theme.white,
              border: `1px solid ${theme.gray10}`,
              borderRadius: '15px',
              padding: '15px',
              display: 'inline-block'
            }}
          >
            <span
              style={{
                fontSize: '50px',
                fontWeight: 'bold',
                color: theme.accent,
                letterSpacing: '8px'
              }}
            >
              {code}
            </span>
          </div>
          <p
            style={{
              color: theme.gray,
              fontSize: '14px',
              margin: '0'
            }}
          >
            Код действует в течение 5 минут
          </p>
        </td>
      </tr>
    </MailLayout>
  )
}

export default VerificationMail
