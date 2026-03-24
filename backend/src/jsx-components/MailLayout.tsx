import type { PropsWithChildren } from 'hono/jsx'
import { theme } from './theme.styles.js'

const MailLayout = ({ children }: PropsWithChildren) => {
  return (
    <table
      border={0}
      cellPadding={0}
      cellSpacing={0}
      width="100%"
      style={{ backgroundColor: theme.white, margin: 0, padding: 0 }}
    >
      <tr>
        <td
          align="center"
          style={{ padding: '60px 0' }}
        >
          <table
            border={0}
            cellPadding={0}
            cellSpacing={0}
            width="600"
            style={{
              backgroundColor: theme.light,
              borderRadius: '15px',
              overflow: 'hidden'
            }}
          >
            <tr>
              <td
                align="center"
                style={{
                  padding: '20px',
                  borderBottom: `1px solid ${theme.gray}`
                }}
              >
                <h1
                  style={{
                    color: theme.dark,
                    margin: 0,
                    fontFamily: theme.fontFamily,
                    fontSize: '20px'
                  }}
                >
                  ГорТех
                </h1>
              </td>
            </tr>
            {children}
            <tr>
              <td
                style={{
                  backgroundColor: theme.blue10,
                  padding: '30px',
                  textAlign: 'center',
                  color: theme.light10,
                  fontSize: '14px',
                  fontFamily: theme.fontFamily
                }}
              >
                © {new Date().getFullYear()}, ГорТехАренда
                <br />
                Это автоматическое письмо, на него не нужно отвечать
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  )
}

export default MailLayout
