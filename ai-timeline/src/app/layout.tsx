import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IA vs Programadores - La Línea del Tiempo de las Predicciones Fallidas',
  description:
    'Línea de tiempo desde la aparición de ChatGPT hasta la actualidad. Predicciones de CEOs y figuras de la tecnología sobre el fin de la programación y cómo se equivocaron.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
