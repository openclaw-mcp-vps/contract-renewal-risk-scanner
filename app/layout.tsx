import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contract Renewal Risk Scanner — Predict Which Contracts Won\'t Renew',
  description: 'Analyzes contract terms and client behavior to predict renewal risk and suggest retention actions for B2B SaaS customer success teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="da79cc00-b3c4-4d7d-a7d3-efd12515eaa0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
