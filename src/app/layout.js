import { Montserrat, Poppins } from 'next/font/google'
import './globals.css'
import Footer from './components/shared/Footer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'], // Required for non-variable fonts like Poppins
  display: 'swap'
})
export const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['400', '600', '700']
})

export const metadata = {
  title: 'Dragon News | Trusted Source for Latest Updates',
  description: 'Stay informed with the latest news, politics, entertainment, and sports from Dragon News.'
}

export default function RootLayout ({ children }) {
  return (
    <html
      data-theme='light'
      lang='en'
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className={`${poppins.className} min-h-full flex flex-col`}>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
