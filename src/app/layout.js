export const metadata = {
  title: 'AI-spejlet · minna.dk',
  description: 'Hvad fortæller AI om din virksomhed?',
}

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
