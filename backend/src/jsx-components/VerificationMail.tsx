import { jsx } from 'hono/jsx'

const VerificationMail = ({ code }: { code: string }) => {
  const theme = {
    dark: '#333333',
    gray: '#A5A5A5',
    gray10: '#E1E1E1',
    accent: '#F5A623',
    blue: '#1A3E5C',
    blue10: '#264864',
    white: '#FFFFFF',
    light: '#FBFBFB',
    light10: '#879AA9',
    fontFamily: 'Arial'
  }

  return (
    <table
      border={0}
      cellPadding={0}
      cellSpacing={0}
      width="100%"
      style={{ backgroundColor: theme.white, margin: 0, padding: 0 }}
    >
      <tr>
        <td align="center" style={{ padding: '60px 0' }}>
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
                  borderBottom: `1px solid ${theme.dark}`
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

export default VerificationMail
