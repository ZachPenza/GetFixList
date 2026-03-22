export const metadata = {
  title: 'Fixlist — Clean Your Salesforce Data',
  description: 'Upload your Salesforce export. Fixlist verifies every email, phone, and contact — flags bad data instantly. $30/month.',
  keywords: 'salesforce data cleaning, crm data quality, email verification, sales data, bad data',
  openGraph: {
    title: 'Fixlist — Clean Your Salesforce Data',
    description: 'Stop calling wrong numbers and hitting bounced emails. Fixlist verifies your CRM data in minutes.',
    url: 'https://getfixlist.com',
    siteName: 'Fixlist',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif', background: '#ffffff', color: '#111111' }}>
        {children}
      </body>
    </html>
  )
}
