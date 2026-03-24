import getEnv from '../helpers/getEnv.js'
import type { OrderDocument } from '../models/Order.js'
import MailLayout from './MailLayout.js'
import { statusData } from './status.data.js'
import { theme } from './theme.styles.js'

type NewStatusMailProps = {
  status: OrderDocument['status']
  number: string
}

const NewStatusMail = (props: NewStatusMailProps) => {
  const { status, number } = props

  const statusInfo = statusData[status]

  return (
    <MailLayout>
      <tr>
        <td
          style={{
            padding: '60px 30px 0px 30px',
            textAlign: 'center',
            fontFamily: theme.fontFamily
          }}
        >
          <h2>Заказ №{number} сменил статус на:</h2>
          <table
            width="100%"
            height="100%"
            cellpadding="0"
            cellspacing="0"
            border={0}
            style={{ padding: '10px' }}
          >
            <tr>
              <td
                align="center"
                valign="middle"
              >
                <table
                  cellpadding="0"
                  cellspacing="0"
                  border={0}
                >
                  <tr>
                    <td
                      style={{
                        borderRadius: '30px',
                        backgroundColor: theme.white,
                        border: `1px solid ${theme.gray10}`,
                        padding: '15px 30px'
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-block',
                          height: '15px',
                          aspectRatio: '1',
                          borderRadius: '30px',
                          backgroundColor: statusInfo.color,
                          marginRight: '10px'
                        }}
                      ></span>
                      <span style={{ fontSize: '20px' }}>
                        {statusInfo.title}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td
          align="center"
          style={{ padding: '40px 0 60px 0', fontFamily: theme.fontFamily }}
        >
          <p style={{ fontSize: '18px', margin: '0 0 40px 0' }}>
            Подробная информация о заказе на сайте:
          </p>
          <a
            href={`${getEnv('CLIENT_URL')}/account`}
            target="_blank"
            style={{
              backgroundColor: theme.accent,
              padding: '20px 30px',
              margin: '20px 30px',
              border: 'none',
              fontSize: '16px',
              color: theme.dark,
              textDecoration: 'none'
            }}
          >
            Перейти в личный кабинет
          </a>
        </td>
      </tr>
    </MailLayout>
  )
}

export default NewStatusMail
