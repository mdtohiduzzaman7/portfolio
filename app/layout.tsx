import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Md. Tohiduzzaman | Full Stack Developer',
  description: 'Full Stack Developer specializing in React, Next.js, Node.js, and Golang. Building scalable web applications.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'Golang', 'Web Developer'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white dark:bg-black text-gray-900 dark:text-white">
        {children}
      </body>
    </html>
  )
}
